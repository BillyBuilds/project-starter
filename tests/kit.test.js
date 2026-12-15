// Checks that the kit hangs together: skills are well formed, every path the docs mention exists,
// and templates/README.md lists exactly the templates there are. Run with `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (path) => readFileSync(join(root, path), 'utf8');

function walk(dir) {
  return readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(`${dir}/${entry.name}`) : [`${dir}/${entry.name}`],
  );
}

function frontmatter(text) {
  const block = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!block) return null;
  const fields = {};
  for (const line of block[1].split(/\r?\n/)) {
    const colon = line.indexOf(':');
    if (colon > 0) fields[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  return fields;
}

const skills = readdirSync(join(root, '.claude/skills'));

test('every kit skill has a name matching its folder, and a description', () => {
  assert.ok(skills.length >= 2, 'expected at least two skills');
  for (const skill of skills) {
    const fields = frontmatter(read(`.claude/skills/${skill}/SKILL.md`));
    assert.ok(fields, `${skill}: no frontmatter`);
    assert.equal(fields.name, skill);
    assert.ok(fields.description?.length > 60, `${skill}: the description is missing or too short`);
  }
});

test('every skill template has a name and a description', () => {
  for (const file of walk('templates/skills')) {
    const fields = frontmatter(read(file));
    assert.ok(fields, `${file}: no frontmatter`);
    assert.ok(fields.name, `${file}: no name`);
    assert.ok(fields.description, `${file}: no description`);
  }
});

// Paths into the kit's own guide/, templates/ and drafts/ folders. (Paths like docs/status.md or .claude/skills/
// in the guides are about the new project's folder, so they aren't checked here. profile.md and projects.md are
// private and only exist after /setup. templates/README.md is checked by the next test, because its paths are
// inside templates/.)
test('every kit path the docs mention exists', () => {
  const docs = [
    'CLAUDE.md', 'README.md', 'lessons.md', 'drafts/README.md',
    ...walk('guide'), ...skills.map((skill) => `.claude/skills/${skill}/SKILL.md`),
  ];
  const kitPath = /`((?:guide|templates|drafts)\/[^`\s]*|lessons\.md|profile\.example\.md)`/g;
  for (const doc of docs) {
    for (const [, path] of read(doc).matchAll(kitPath)) {
      if (/[<{*]/.test(path)) continue; // a pattern like drafts/<project-name>.md, not a real path
      assert.ok(existsSync(join(root, path)), `${doc} mentions ${path}, which doesn't exist`);
    }
  }
});

test('templates/README.md lists every template, and every listed template exists', () => {
  const rows = read('templates/README.md').split(/\r?\n/).filter((line) => line.startsWith('| `'));
  const listed = rows.flatMap((row) => [...row.split('|')[1].matchAll(/`([^`]+)`/g)].map((m) => m[1]));
  const files = walk('templates').map((file) => file.slice('templates/'.length)).filter((f) => f !== 'README.md');
  for (const name of listed.filter((n) => !n.includes('<'))) {
    assert.ok(files.includes(name), `templates/README.md lists ${name}, which doesn't exist`);
  }
  for (const file of files) {
    const covered = listed.includes(file) || (file.startsWith('skills/') && listed.includes('skills/<name>.md'));
    assert.ok(covered, `templates/${file} isn't listed in templates/README.md`);
  }
});

// The kit is meant to be shareable. The words listed in profile.md under "Never in shared files" (a username, an
// email, private folders and project names) must not appear in any file git would share.
test('no private word from profile.md is in a shared file', (t) => {
  if (!existsSync(join(root, 'profile.md'))) return t.skip('no profile.md yet (run /setup)');
  let shared;
  try {
    shared = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z'], { cwd: root, encoding: 'utf8' });
  } catch {
    return t.skip('not a git folder, so git would share nothing');
  }
  const section = (read('profile.md').split(/^## Never in shared files[^\n]*$/m)[1] ?? '').split(/^## /m)[0];
  const words = [...section.matchAll(/^- (.+)$/gm)].map((m) => m[1].trim()).filter((w) => w && !w.includes('{{'));
  assert.ok(words.length > 0, 'profile.md lists no words under "Never in shared files"');
  const checks = words.map((word) => {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const edge = (end) => (/\w/.test(end) ? '\\b' : '');
    return { word, pattern: new RegExp(edge(word[0]) + escaped + edge(word.at(-1)), 'i') };
  });
  const files = shared.split('\0').filter((file) => file && existsSync(join(root, file)));
  assert.ok(files.length > 10, 'git lists too few files; something is wrong with the check');
  for (const file of files) {
    const text = readFileSync(join(root, file), 'utf8');
    for (const { word, pattern } of checks) {
      assert.ok(!pattern.test(text), `${file} contains "${word}", which profile.md says must never be shared`);
    }
  }
});

test('the template scripts are valid JavaScript', () => {
  for (const file of walk('templates').filter((f) => /\.m?js$/.test(f))) {
    execFileSync(process.execPath, ['--check', join(root, file)]);
  }
});
