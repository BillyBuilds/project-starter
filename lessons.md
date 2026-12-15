# Lessons

What past projects taught. Read this before every new project. `/look-back` adds to it, and so can any session when
something goes well or badly. One line each, saying what to do about it. Change or remove an old lesson rather than
piling up new ones.

**This file is shared** with everyone who uses the kit, so describe projects generally ("a game", "a tab-player
idea"), never by name, path or private detail.

## The brainstorm

- Brainstorm before anything is created. People enjoy shaping an idea by answering questions with Claude's pick on
  each one, and the folder is better for it. Don't skip ahead to building.
- When the user rejects your framing, build on their words, not yours. On a game, "the AI writes, the code keeps
  score" lost to "AI everything, with constraints".
- Not everyone wants to settle everything. When the user says "you figure out the rest", decide, log the choices as
  picks they can overrule, and build.
- Ask about **every input method** up front. A game was built keyboard-only and the mouse was asked for the same day,
  which meant a pass over every screen.
- Ask **phone or computer** early. If the answer goes against the user's own rules, write it as an explicit override.
- A long brainstorm can outlast one session: a game's session ran out of room and had to be summarised. Keep the
  draft notes current after every round.
- **Deal-breakers first.** A tab-player idea modelled on a big tab site was dropped in round 6, when it became clear
  "every song" meant that site's licensed tabs, which can't be copied. The fact check had found the licensing early,
  but it wasn't raised until late. For any "like app X" idea, ask in round 1 whether X's value is its features (which
  can be copied) or its content (which can't), and say what you find the moment you find it.
- When someone answers "everything", ask or listen for **why**. On a tool that looks after other projects, the reason was
  "so it can delete old stuff", a whole new job that needed its own round (what it covers, undo, what only exists there).

## Checking facts

- Search every name. A game's first pick for its fictional company turned out to be a real AI company.
- Read the platform's real rules before deciding the tech, and record the date you read them. For a game built as a
  Claude artifact, the rules on what a page may load and how it reaches the AI shaped the whole design.
- Check the platform's **changelog or revision history**, not just memory, reference pages or blogs, before calling
  something a deal-breaker. A video-upload limit raised in round 1 had been lifted by the platform a month earlier;
  only its revision history said so plainly. If you raised a deal-breaker too early, correct it to the user at once.
- "Connect it to Claude" has two shapes: a **custom connector** on the user's own Claude plan (the app is a remote MCP
  server with OAuth; no extra cost, but Claude acts only when they chat, and it needs public HTTPS), or the **API**
  (costs money, but runs by itself). Offer both, with rough costs, as soon as Claude comes up.
- For an idea about managing Claude chats or projects, look at what **the Claude app's own tools** already do before
  designing an app. An "overseer AI" needed only a folder of skills, because the app could already open and read chats.
  Try the read-only tools during the brainstorm, and make the untried ones M1.

## The folder

- On Windows, `python -m http.server` can serve `.js` with the wrong type, which breaks ES modules. Use
  `templates/tools/serve.mjs`.
- Headless Edge catches animations half-way and barely runs timers. Give web projects debug URL options from M1 that
  jump straight to any screen and turn animations off (`?scene=`, `?still=1`, `?fresh=1`, `?seed=`).
- A pretend mode for anything costly or slow (the AI) let most of a game be built and tested for free.
- Anything only the user may do (approve an AI permission prompt, sign in, pay, say yes to the first publish) must be
  their step at a ⏸. The builder can't do it and mustn't try.
- `node --test` runs any file named `test-*` or `*-test.js`, so helper scripts need other names (`tester.mjs`).
- Move the draft into the new folder by writing the copy first and deleting the draft only after the copy is
  confirmed, in one `&&` chain. A copy failed on a path and a delete on the next line still ran, losing the draft.
  (On Windows, Python can't open Git Bash `/c/...` paths.)
- Things the builder can't sense (sound, how something feels) need a measurable check plus a ⏸ for the user's
  judgement. A game's sound was checked by numbers, but only the user could say whether it sounded good.
- Claude's built-in browser isn't signed in to the user's Claude account, so the first real look at a published
  Claude artifact is the user's. Plan it as their step.

## Existing projects

- Read the repo, not just the files. In a desktop app's repo, three versions of work sat on a feature branch while
  `main` was far behind, and the project's virtual environment was empty (the real Python was elsewhere). Find both
  before writing any commands into the docs.
- An old `.gitignore` line `build/` hid the new `docs/build/` folder. Check `git status` shows every new file.
- If the app updates itself, settle in the brainstorm who gets the new version. A private beta must not ride the
  public update feed, and must not "update" itself back to the public version.
- "Make it look like app X": copy the layout people know, never X's colours, logo, icons or wording. Say so when
  the user asks, and offer the project's own look.

## How builds went

- A game's folder took the build from nothing to a privately published fourth milestone in one day (23 commits),
  with the builder asking only at checkpoints. The structure works, so keep it. (Strongest model, extra-high effort.)
- No multi-agent mode or helper agents were needed. The folder is made for one builder working step by step.
