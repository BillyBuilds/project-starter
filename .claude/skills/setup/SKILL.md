---
name: setup
description: Tell the kit about its user. Checks the computer, asks who they are and how they work, and writes profile.md (and an empty projects.md). Use the first time the kit is used, whenever profile.md is missing, or when the user wants to change their profile.
---

# Set up

`profile.md` is the kit's memory of its user. Every other skill reads it first. It stays on this computer.

1. If `profile.md` exists, sum it up in a few lines and ask what to change. Otherwise copy `profile.example.md` to
   `profile.md`.
2. **Check before you ask.** Find out the system and shell, and which of Git, Node.js, Python and a browser are
   installed (with versions). Don't install anything. If the user has their own assistant rules (such as
   `~/.codex/AGENTS.md or ~/.claude/CLAUDE.md`) or a list of their projects, read them and take what they already say.
3. **Ask the rest** in one or two rounds using a question tool if available, otherwise in chat, your pick first, in plain words: what to call them,
   their experience and how they like answers, where new projects should go, their usual tech and hosting (if any),
   how they use git, and anything they want in every project.
4. Fill in `profile.md`. Under "Never in shared files", list their username, email, home folder and any private names
   you've seen, so `npm test` catches them if they ever slip into a shared file.
5. If `projects.md` is missing, create it from `templates/projects.md`.
6. Run `npm test`. Tell the user what's set, and that `/new-project` is next.
