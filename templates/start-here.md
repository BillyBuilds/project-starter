# Start here (for {{USER}})

Choose a builder for **{{PROJECT_NAME}}**. Each uses the same plan and progress notes.

- **Codex** — Open this folder and type `$continue-build`. Use `# Start here (for {{USER}})

 in place of the slash for the other skills below.
- **Claude Code** — Open this folder and type `/continue-build`.
- **ChatGPT** — Attach the latest project files without secrets and say "Read AGENTS.md and run continue-build".
  Save the updated files after each session. Attach the latest copy when starting a new chat.

Local folder after setup or extraction is `{{FOLDER}}`. Suggested model and effort, if available, are {{MODEL}} and {{EFFORT}}.

The builder reads `docs/status.md`, works on the next step of the plan, checks its own work, and makes a local git save point when available
after each step. It stops at a ⏸ checkpoint, or when it needs your call.

You can close a session whenever you like. Next time, start a new one and use your builder’s command again.
`docs/status.md` remembers where things are.

## Commands you'll use

| Type this | When |
|---|---|
| `/continue-build` | To keep building |
| `/{{after-feedback}}` | After you've tried it. Then say what felt off, in your own words. |
| `/fix-bug` | When something's broken. Describe what you did and what went wrong. |
| `/{{try-it}}` | To have the builder try it itself and report problems |
<!-- kit: add /publish (or /deploy) if it ships, and any specialist skill {{USER}} might call themselves. -->

## See it running

<!-- kit: the one command that shows the project running, in the user's shell with the full quoted path, what it
does in plain words, how to stop it, and what to open. For a web page on Windows: & "{{FOLDER}}\tools\serve.ps1",
then http://localhost:8000. Say what's pretend when it runs locally, if anything. -->

## Good to know

- **Questions for you** collect in `docs/questions.md`, each with the builder's pick. Answer in chat or in that file.
- **Cost:** {{what costs money, if anything, and whose plan or account pays}}
- **Where the code lives:** {{e.g. "on this computer only (local git, never pushed)", from profile.md}}. {{where it's
  published or deployed, and who can see it}}
