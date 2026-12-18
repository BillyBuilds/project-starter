See `guide/builders.md` for the equivalent Codex and ChatGPT files to include alongside Claude Code.

# What goes in a project folder

The folder's job: a fresh Claude session with no memory of the brainstorm can open it, read `CLAUDE.md` and
`docs/status.md`, and build the next step well. It should only need to ask the user what only they can answer.

Keep the folder as small as it can be while still doing that. A weekend script might need five files; a game, thirty.

## Always

| File | What it's for |
|---|---|
| `CLAUDE.md` | The builder's rules: what the project is, the builder's role, where things are, how to work, ask or decide, hard rules, talking to the user. Under about 100 lines. |
| `START-HERE.md` | The user's page: how to start a session (folder, model, effort, command), the commands, how to see it running, cost and privacy. |
| `docs/status.md` | Where the build is and the **exact** next step. The only "where are we" file. |
| `docs/decisions.md` | The user's brainstorm decisions, then Claude's picks (which they can overrule), then decisions made during the build. One line each, with why. |
| `docs/questions.md` | Open questions, each with Claude's pick and when it's needed, then the answered ones. |
| `docs/<feedback>.md` | What the user found when they tried it, and the builder's own checks. Name it to suit the project (`playtest-notes.md`, `feedback.md`). |
| `docs/brainstorm.md` | The draft notes from this kit, kept as the full record. |
| `docs/design/pitch.md` | The project on one page: what it is, who it's for, the hook, and what's in and out. |
| `docs/build/plan.md` | Milestones, each with "Done when" checks, plus ⏸ checkpoints. |
| `docs/build/tech.md` | The stack and why, the folder layout, platform rules, data and saving, debug options. |
| `docs/build/testing.md` | How the builder checks its own work, and which checks only the user can do. |
| `.claude/skills/` | `continue-build`, `fix-bug`, `after-feedback`, `try-it`, and `publish` if it ships anywhere. |
| `tests/` | A smoke test that passes from the first commit. |
| `.gitignore` | Screenshots, build output, secrets, local settings. |
| The app's own folder | A placeholder that runs (a page, a window, a script), so the first check and screenshot work on day one. |
| Local git | `git init -b main` and a first commit. No remote. |

## Design docs: one per topic the builder needs on its own

`docs/design/` says *what* and *why*. Split it into topics the builder will need one at a time, so each step reads
only what it needs. Examples:
- **Game:** pitch, story, characters, levels, controls, look and sound, endings.
- **Desktop tool:** pitch, the job (inputs, outputs, steps, errors), screens, settings, look.
- **Web app:** pitch, users and accounts, screens, data, privacy.
- **Script or bot:** often just the pitch, plus a section in `tech.md`.

Leave undecided things visibly undecided ("Endings: proposed at the M6 checkpoint") rather than inventing them.

## Build docs, by kind of project

- **Uses AI:** add `docs/build/ai-rules.md`. It covers how calls are made, a call budget, what's checked in code,
  plain-English errors, a pretend-AI mode for free local testing, and a small capped tester if prompts need tuning.
- **Ships somewhere:** the publish or deploy steps go in the `publish` skill. The first time always asks the user.
- **Has a look:** add a look doc in `design/`, and screenshots in `testing.md` at the real sizes it will be used at.

## Tools, by kind of project

- **Web page, game or artifact:** `tools/serve.mjs` + `serve.ps1` (a local server) and `tools/shots.ps1` (headless
  Edge screenshots), from `templates/tools/`. Add debug URL options from the first milestone, so any screen can be
  reached directly for a screenshot. The `.ps1` scripts are for Windows; on a Mac or Linux, write the same thing as a
  shell script.
- **Web app on the user's usual stack:** its own dev server, an `.env.example`, and whatever the user's own rules
  say every app needs.
- **Desktop tool:** a build script that makes the app and its installer. Start from the user's own template if
  `profile.md` names one.
- **Game:** an auto-play bot that plays at high speed, from the first playable milestone.
- **Anything costly or slow** (AI, payments, outside services): a pretend mode or stand-in, so most building and
  testing is free and offline.

## Skills

Every project gets these four (from `templates/skills/`):
- `continue-build`: pick up from status, build the current milestone, check it, commit, update status.
- `fix-bug`: reproduce the bug, find the cause, fix it, prove the fix, commit.
- `after-feedback`: turn what the user found into fixes, tuning and questions. (For a game: `after-playtest`.)
- `try-it`: the builder uses the project the way a user would, and reports. (For a game: `playtest`.)

Add `publish` if it ships. Add **at most two or three** specialist skills for jobs that repeat and need care, such as
writing a game character's AI prompts, or checking story content against the story's rules.

## The plan

- **M1 shows something real quickly:** the main screen or the main job, working end to end, however rough.
- **Put the biggest unknown early** (the real AI, a platform limit, a hard algorithm), with a ⏸ so the user tries it.
- **Add ⏸ checkpoints** wherever only the user can judge or act: does it feel right, does it work on their account,
  is the cost OK, big story choices.
- **Every milestone has "Done when" checks** the builder can see for itself.
- **The last milestone is extras,** done only when the user says.
- Usually 4 to 9 milestones.
