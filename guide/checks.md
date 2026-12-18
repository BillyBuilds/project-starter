# Checks before handing over

Go through every line. Fix what fails, then check again.

## It works

- [ ] `npm test` (or the project's own test command) passes.
- [ ] The placeholder app runs. For a web page, `tools/shots.ps1` makes screenshots and you've **looked at them**.
      For a desktop app, it opens. For a script, it runs.
- [ ] Every command in `START-HERE.md` was run once and works as written.

## It's complete

- [ ] Verify every builder entry point and skill pair in `guide/builders.md`. Check that each points to the same next step.

- [ ] Every path in the `CLAUDE.md` table exists.
- [ ] No template leftovers: search the new folder for `{{` and `kit:`. There must be none.
- [ ] Every skill is at `.claude/skills/<name>/SKILL.md`, with a `name` and a `description` that says when to use it.
- [ ] `docs/status.md` names M1 and its exact first step.
- [ ] `docs/decisions.md` has every decision from the draft: the user's, then Claude's picks.
- [ ] `docs/questions.md` has every open question, each with your pick and when it's needed.
- [ ] Undecided design areas say so, and say when they'll be decided.

## It's right

- [ ] **Read it as the builder would.** Open `CLAUDE.md`, then `status.md`, then M1 in the plan, as if you knew
      nothing else. Could you start M1 without asking the user anything? If not, add what's missing.
- [ ] Nothing contradicts anything else (platform, inputs, screen sizes, names, money).
- [ ] Every rule that overrides one of the user's own rules says so.
- [ ] Every name was checked against real companies, products, people and games.
- [ ] Anything that costs money is either approved by the user or marked as needing their yes.
- [ ] Things only the user can do are their steps at a ⏸, not the builder's.

## It's safe

- [ ] No secrets, keys or passwords anywhere. `.gitignore` covers `.env` and local settings.
- [ ] `git remote -v` prints nothing.
- [ ] `git status` lists every new file. In an existing project, an old `.gitignore` line like `build/` silently hides
      `docs/build/`; anchor it (`/build/`).
- [ ] Nothing outside the new folder was changed, except the user's project list if `profile.md` names one (backed
      up first if it isn't in git).
