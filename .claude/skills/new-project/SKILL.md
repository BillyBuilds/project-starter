---
name: new-project
description: Brainstorm a new project with the user in rounds of questions, then build its project folder (design docs, build plan, tracking docs, skills, tools, tests, local git) so a fresh build session can build it milestone by milestone. Also gives an existing project the same setup, and carries on an interview that got cut off. Use when the user has an idea, wants to start or plan a project, or types /new-project.
---

# New project

The aim: a folder that a fresh session can build from with little help, shaped by the user's answers. The user
decides the big things. You decide the rest.

## 0 · Get ready

- Read `profile.md` (if it's missing, run `/setup` first), `lessons.md` and `projects.md`, plus the user's own rules
  and project list if the profile names them.
- Look in `drafts/`. If there's an unfinished draft that isn't marked Scrapped, ask whether to carry on with it (say
  which stage it reached) or start a new one.

## 1 · Hear the idea

- If the user hasn't described it yet, ask for the idea in their own words. Say it back in two or three sentences.
- For an existing project, ask where it is. Then read it (its AGENTS.md, CLAUDE.md, README, git log, main files) before you ask
  anything else.
- Start the draft: copy `templates/draft.md` to `drafts/<project-name>.md`. From now on, update it after every round.

## 2 · Brainstorm

Follow `guide/interviewing.md`, picking questions from `guide/question-bank.md`. Create nothing but the draft.
Stop when every "must settle" question has an answer, or when the user hands the rest to you. Then decide what's
left and list it in the draft as your picks.

## 3 · Check the facts

Before the shape is set (and earlier, the moment something looks like a deal-breaker):
- **Names:** web-search the project name and every brand or character name. Nothing may copy a real company,
  product, person or existing game.
- **The platform:** read its real rules for anything the design relies on (its docs, store rules, the
  claude-artifacts `guide` tool for a Claude artifact). Note what you found and the date.
- **Content and data:** if the project needs content or data it doesn't make itself (songs, maps, a catalogue,
  another service's API), find out where that comes from and whether it can be used.
- **The computer:** check that the tools it needs are installed. Don't install anything; list what's missing.
- **Costs:** list anything that costs money, with rough amounts.
- **What exists:** the starting points in `profile.md`, and the user's other projects. Reuse what you can.

Tell the user anything that changes a decision, and settle it with them.

## 4 · Show the shape

On one screen, in plain words:
- what it is, who it's for, and where it runs;
- the big decisions, and your picks they can overrule;
- the milestones, one line each, with the ⏸ checkpoints;
- what costs money (or "nothing");
- the folder's name and location (from `profile.md`), and the model and effort you recommend for building (from
  `profile.md` or `projects.md`).

Then ask one question using a question tool if available, otherwise in chat: build it (recommended), or change something. If they want a change, make
it and show the shape again.

## 5 · Build the folder

Follow `guide/builders.md` for all supported builders and their handoff instructions.

- **New folder:** create it in the agreed place. Writing outside this kit may bring up a permission prompt.
- **Existing folder:** never overwrite anything. If it has no git, back it up first (a dated copy next to it) and say
  where. Add the structure around what's there, and write the docs from what the code really does.
- Use `guide/anatomy.md` for what goes in, `templates/` as starting points (`templates/README.md` maps them), and
  `guide/writing-for-ai.md` for how to write it. Fill in every `{{...}}` (`{{USER}}` is the name in `profile.md`),
  and follow then remove every `kit:` note.
- Write `docs/decisions.md` and `docs/questions.md` from the draft, so nothing from the brainstorm is lost. Then move
  the draft into the project as `docs/brainstorm.md`.
- `git init -b main`, then commit everything with a clear message. Never add a remote.

## 6 · Check it

Go through `guide/checks.md` line by line. Fix and check again until everything passes, then commit the fixes.

## 7 · Hand it over

- If `profile.md` names a project list, add a row for the project. If that file isn't in git, back it up first.
- Add a row to `projects.md`, and any new lesson to `lessons.md` (no private details: it's shared). Run `npm test`
  and commit this kit.
- Tell the user, briefly: where the folder is; how to start building (a new session in that folder, the model and
  effort, then the continue-build command for their builder); what M1 will make; and anything still open, with your pick.

## If the idea is dropped

Mark the draft "Scrapped" with the reason and leave it in `drafts/`. Add a row to `projects.md`. If the kit could
have spotted the problem sooner, add a lesson and fix the guide that would have caught it, then commit.
