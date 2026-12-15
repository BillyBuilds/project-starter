# Templates

Starting points for a new project's files. Copy one, fill in every `{{...}}`, and follow then delete every `kit:` note.
`{{USER}}` is the name in `profile.md`. Cut sections the project doesn't need, and add what it does.
A plain `<!-- ... -->` comment without `kit:` is meant for the builder, so it stays.

The templates have different names here so this kit's own sessions don't load them as rules, skills or tests.

| Template | Becomes, in the new project |
|---|---|
| `draft.md` | `drafts/<project-name>.md` in this kit (the brainstorm notes), then the project's `docs/brainstorm.md` |
| `claude-md.md` | `CLAUDE.md` |
| `start-here.md` | `START-HERE.md` |
| `status.md` | `docs/status.md` |
| `decisions.md` | `docs/decisions.md` |
| `questions.md` | `docs/questions.md` |
| `feedback.md` | `docs/feedback.md` (`docs/playtest-notes.md` for a game) |
| `pitch.md` | `docs/design/pitch.md` |
| `plan.md` | `docs/build/plan.md` |
| `tech.md` | `docs/build/tech.md` |
| `testing.md` | `docs/build/testing.md` |
| `skills/<name>.md` | `.claude/skills/<name>/SKILL.md` (rename `after-feedback` and `try-it` to suit the project) |
| `tools/serve.mjs`, `tools/serve.ps1`, `tools/shots.ps1` | `tools/` (web pages, games and artifacts) |
| `tests/smoke.tpl.js` | `tests/smoke.test.js` |
| `package.tpl.json` | `package.json` (projects that use Node for tests or tools) |
| `gitignore.txt` | `.gitignore` |
| `projects.md` | `projects.md` in this kit, made by `/setup` (not part of a project) |
