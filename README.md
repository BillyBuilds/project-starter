# Project Starter

A kit for [Claude Code](https://claude.com/claude-code) that turns an idea into a ready-to-build project folder.

You describe an idea. Claude brainstorms it with you in short rounds of questions. Each question comes with Claude's
own pick, so "go with your pick" is always a fine answer. Then Claude checks names and facts, shows you the plan on
one screen, and builds a project folder with:

- design docs
- a build plan with milestones and checkpoints
- a status file
- logs of decisions and open questions
- skills (written instructions Claude follows when you type a `/command`)
- tools, tests, and local git

A new Claude session in that folder then builds the project step by step, and only asks you when it matters.

It works for any kind of project: games, desktop tools, websites, web apps, scripts, bots, Claude artifacts. It can
also set up an existing project the same way, without overwriting anything.

## What you need

- **Claude Code:** the Code tab in the Claude desktop app, the command line, or an editor extension.
- **Git.**
- **Node.js**, for the kit's own check (`npm test`) and for the local web server it sets up for web projects.
- **Windows, for screenshots:** the screenshot tool it sets up for web projects uses PowerShell and Microsoft Edge.
  On a Mac or Linux, ask Claude to write an equivalent.

## How to use it

1. Download this folder (**Code → Download ZIP** on GitHub, then unzip it), or clone it.
2. Start a Claude Code session in the folder. Use the strongest model you have for the brainstorm.
3. Type `/setup`. Claude checks your computer and asks a few questions about you and how you work. The answers go in
   `profile.md`, which stays on your computer.
4. Type `/new-project`, then your idea in a sentence or two.
5. Answer the questions. When you've decided all you want to, say "you figure out the rest".
6. Say yes to the plan. Claude builds the folder and checks it. Then it tells you how to start building: open a new
   session in that folder and type `/continue-build`.

If a session ends part-way through, start a new one and type `/new-project` again. Your answers so far are saved in
`drafts/`.

## Commands

| Command | What it does |
|---|---|
| `/setup` | Tells the kit about you. Run it once, or again to change something |
| `/new-project` | Brainstorms an idea and builds its project folder, or carries on with one that got cut off |
| `/look-back` | Reads how a project went and improves the kit (its lessons, guides and templates) |

## What's inside

| Path | What |
|---|---|
| `.claude/skills/` | The three commands above |
| `guide/` | How to run the brainstorm, questions to pick from, what goes in a project folder, how to write for the builder, and the final checklist |
| `templates/` | A starting point for every file a project folder gets, plus a local web server and a screenshot tool |
| `lessons.md` | What past projects taught. Claude reads it before every new project |
| `profile.example.md` | The shape of your `profile.md` |
| `tests/` | `npm test`: checks the kit hangs together and that nothing private is in a shared file |

## Private by design

- **Nothing private gets shared.** Your profile, your list of projects and your brainstorm drafts are in
  `.gitignore`, so they stay on your computer even if you share your copy of the kit.
- **`npm test` double-checks.** It scans every file git would share for the private words you list in your profile
  (your username, email, folders).
- **No pushing.** The kit never adds a git remote or pushes anything unless you ask.
- **No surprise costs.** Nothing in the kit costs money; it runs on your Claude plan. If a project would cost money
  (hosting, an API key, a developer account), Claude tells you and asks first.

## License

MIT (see `LICENSE`). Made by BillyBuilds.

Not made by or affiliated with Anthropic. Claude and Claude Code are Anthropic's products.
