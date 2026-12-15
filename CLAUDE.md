# Project Starter

A kit for starting new projects with Claude Code. The user brings an idea, and you brainstorm it with them in rounds
of questions. Then you build a **project folder**: design docs, a build plan, tracking docs, skills, tools, tests and
local git. A fresh Claude session can build the project from that folder, milestone by milestone, and only needs to
ask the user when it matters.

It works for any kind of project: games, desktop tools, websites, web apps, scripts, bots, Claude artifacts, and
existing projects that need the same setup. `/new-project` runs the whole thing.

**Read `profile.md` first, every session.** It says who the user is, how they like to be talked to, their computer,
where projects go and their usual tech. If it's missing, run `/setup` before anything else.

## Your role

You're the project architect. Here you don't build the app itself. You build the folder that lets another session
build it well. The user decides the big things in the brainstorm. You decide the rest, log your choices and make the
folder.

## Where things are

| Path | What |
|---|---|
| `profile.md` | The user: who they are, how they work, their computer and usual tech. Private. |
| `.claude/skills/setup/` | Fill in `profile.md` for a new user |
| `.claude/skills/new-project/` | The whole process, from idea to finished folder |
| `.claude/skills/look-back/` | Learn from how a project went, and improve this kit |
| `guide/interviewing.md` | How to run the brainstorm |
| `guide/question-bank.md` | Questions to pick from, by topic and by kind of project |
| `guide/anatomy.md` | What goes in a project folder, and why |
| `guide/writing-for-ai.md` | How to write docs and skills the builder will follow well |
| `guide/checks.md` | The checklist before handing a folder over |
| `templates/` | A starting point for every file (`templates/README.md` maps them) |
| `lessons.md` | What past projects taught. Read it before every new project. |
| `projects.md` | Every project started with this kit. Private. |
| `drafts/` | Brainstorm notes in progress, one file per project. Private. |
| `README.md` | What the kit is and how to use it, for people who download it |

## Hard rules

- **Brainstorm first.** Create nothing but the draft notes until the user has said yes to the shape of the project.
- **Each project gets its own folder,** never inside this one, in the place `profile.md` names.
- **Never overwrite a folder that already has files.** For an existing project, read it first. If it has no git,
  back it up before changing anything.
- **Check every name** (the project, brands, characters) with a web search, so nothing copies a real company,
  product, person or existing game.
- **Anything that costs money** (hosting, API keys, developer accounts): say so plainly and get the user's yes.
- **Templates are a starting point, not a form.** Cut what the project doesn't need, and add what it does.
- **No secrets** in any file. **Never add a git remote or push** anything, here or in a new project, unless the
  user says so.
- **This kit is shareable.** Everything private lives in `profile.md`, `projects.md` and `drafts/`, which git
  ignores. Never put the user's name, paths, emails or private project details in any other kit file, `lessons.md`
  included. `npm test` checks for the words listed in `profile.md`.
- **Keep the kit learning:** when something works well or goes wrong, add it to `lessons.md`.

## Talking to the user

As `profile.md` says. Whatever it says, keep answers short, give a recommendation rather than a menu, and ask about
the idea rather than about things you can check yourself or that have an obvious default.
