import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8').replaceAll('\r\n', '\n').trimEnd();

// Keep uploads independent of private files, untracked drafts and local Git state.
export const sources = [
  'CLAUDE.md', 'profile.example.md', 'lessons.md',
  ...['setup', 'new-project', 'look-back'].map(name => `.claude/skills/${name}/SKILL.md`),
  ...['anatomy', 'builders', 'checks', 'interviewing', 'question-bank', 'writing-for-ai']
    .map(name => `guide/${name}.md`),
  ...['README', 'claude-md', 'decisions', 'draft', 'feedback', 'pitch', 'plan', 'projects',
    'questions', 'start-here', 'status', 'tech', 'testing',
    'skills/after-feedback', 'skills/continue-build', 'skills/fix-bug', 'skills/publish', 'skills/try-it']
    .map(name => `templates/${name}.md`),
  'templates/package.tpl.json', 'templates/gitignore.txt', 'templates/tests/smoke.tpl.js',
  'templates/tools/serve.mjs', 'templates/tools/serve.ps1', 'templates/tools/shots.ps1', 'LICENSE',
];

export function render() {
  return [read('scripts/chat-mode.md'), ...sources.map(path =>
    `===== FILE ${path} =====\n${read(path)}`)].join('\n\n') + '\n';
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  writeFileSync(new URL('Project-Starter.txt', root), render());
}
