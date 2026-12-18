# Profile

Who you are and how you work. Every kit session reads this first, and it shapes every project folder the kit makes.
`/setup` fills it in by checking your computer and asking you a few questions. Your filled-in copy is `profile.md`,
which is in `.gitignore`, so it never leaves your computer.

## About me

- **Name:** {{what the assistant should call you}}
- **Experience:** {{e.g. "beginner, learning as I build" or "experienced developer"}}
- **How I like answers:** {{e.g. "short and practical, plain words, a recommendation rather than a menu"}}

## My computer

- **System and shell:** {{e.g. "Windows 11, PowerShell" or "macOS, zsh"}}
- **Installed:** {{e.g. "Git, Node.js, Python, Edge"}} (`/setup` checks this for you)
- **Can't do here:** {{e.g. "no Mac, so no iPhone builds on this computer", or "nothing"}}

## Where things go

- **New projects:** {{the folder new project folders go in}}
- **My project list:** {{a file listing my projects that the kit should add a row to, or "none"}}
- **My own assistant rules:** {{files such as ~/.codex/AGENTS.md or ~/.claude/CLAUDE.md, or "none"}} (the kit doesn't copy these into
  projects; it says when a project overrides one)
- **Starting points I already have:** {{templates or idea notes the kit should reuse, or "none"}}

## How I build

- **Usual tech:** {{e.g. "TypeScript, React + Vite, Node + Express, Postgres", or "none, pick per project"}}
- **Hosting and publishing:** {{e.g. "web apps on a hosting service; ask before every deploy", or "nothing yet"}}
- **Git:** {{e.g. "local only; never push unless I say a project is open source"}}
- **Models:** {{which model and effort for /new-project, and for building}}
- **Always:** {{rules for every project, e.g. "dark mode with one accent colour", "no tracking", "tell me before
  anything costs money"}}

## Never in shared files

Words that must never appear in a file this kit shares. `npm test` checks every file git would publish for them, so
list your username, email, home folder, private project names and server addresses.

- {{word}}
