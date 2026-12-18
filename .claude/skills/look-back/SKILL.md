---
name: look-back
description: Look at how a project started with this kit is going (or why an idea was dropped), find what its folder or brainstorm got right and what had to be added, fixed or asked later, and improve the kit (lessons, guides, templates). Use when the user says a project went well or badly, reached a milestone, was dropped, or asks to improve the kit.
---

# Look back

Read the project, but change only this kit.

1. **Pick the project:** the one the user names. If they don't name one, ask, using `projects.md`.
2. **Read how it went.** This is read-only: never change the project from here.
   - A dropped idea: its draft in `drafts/`.
   - A project folder: `docs/status.md`, the "During the build" part of `docs/decisions.md`, `docs/questions.md`,
     and the feedback notes. The history: `git -C "<folder>" log --reverse --format="%h %ad %s" --date=short`. How
     the docs changed since the first commit: `git -C "<folder>" diff <first-commit> HEAD --stat -- AGENTS.md CLAUDE.md docs .agents .claude`,
     then the diffs that look telling.
3. **Look for:**
   - things the builder had to add to the docs, or ask about, that the brainstorm could have settled;
   - deal-breakers that surfaced late;
   - rules that got in the way or were broken, and rules that were missing;
   - things the user changed their mind about, and why;
   - what went smoothly, so the kit keeps doing it.
4. **Improve the kit:** add one line per lesson to `lessons.md`, and fix the template, guide or question that would
   have prevented the problem. `lessons.md` is shared, so describe projects generally ("a game", "a tab-player
   idea"), never by name or path. Keep the kit short: change or remove before you add.
5. Update the project's row in `projects.md` ("How it's going").
6. Run `npm test`, commit, and tell the user in three to five short points what you learned and changed.
