import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { render, sources } from '../scripts/chatgpt.mjs';

const read = path => readFileSync(path, 'utf8').replaceAll('\r\n', '\n');

test('Codex routes every command to its shared workflow', () => {
  const names = readdirSync('.claude/skills').sort();
  assert.deepEqual(readdirSync('.agents/skills').sort(), names);
  for (const name of names) {
    const skill = read(`.agents/skills/${name}/SKILL.md`);
    assert.ok(skill.startsWith(`---\nname: ${name}\ndescription: `));
    assert.ok(skill.includes(`.claude/skills/${name}/SKILL.md`));
    assert.ok(read('AGENTS.md').includes('$' + name));
  }
});

test('ChatGPT upload includes all workflows, guides and templates and stays current', () => {
  function files(dir) {
    return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
      const path = dir + '/' + entry.name;
      return entry.isDirectory() ? files(path) : [path];
    });
  }
  const expected = ['CLAUDE.md', 'profile.example.md', 'lessons.md', 'LICENSE',
    ...files('.claude/skills'), ...files('guide'), ...files('templates')];
  assert.deepEqual([...sources].sort(), expected.sort());
  assert.equal(read('Project-Starter.txt'), render(), 'Run npm run chatgpt to refresh the upload');
});

test('handoff covers each builder and the shared status file', () => {
  const start = read('templates/start-here.md');
  for (const term of ['$continue-build', '/continue-build', 'Read AGENTS.md and run continue-build', 'docs/status.md']) {
    assert.ok(start.includes(term), term);
  }
});
