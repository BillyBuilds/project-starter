# Start here (for {{USER}})

This folder holds everything Claude needs to build **{{PROJECT_NAME}}**: the design, the build plan, and a set of
skills, which are written instructions Claude follows when you type a `/command`.

## Start a build session

1. Open the Claude desktop app and go to the **Code** tab.
2. Start a new session in this folder: `{{FOLDER}}`.
3. Pick the model **{{MODEL}}** and set effort to **{{EFFORT}}**.
4. Type `/continue-build` and press Enter.

Claude reads `docs/status.md`, works on the next step of the plan, checks its own work, and makes a git save point
after each step. It stops at a ⏸ checkpoint, or when it needs your call.

You can close a session whenever you like. Next time, start a new one and type `/continue-build` again.
`docs/status.md` remembers where things are.

## Commands you'll use

| Type this | When |
|---|---|
| `/continue-build` | To keep building |
| `/{{after-feedback}}` | After you've tried it. Then say what felt off, in your own words. |
| `/fix-bug` | When something's broken. Describe what you did and what went wrong. |
| `/{{try-it}}` | To have Claude try it itself and report problems |
<!-- kit: add /publish (or /deploy) if it ships, and any specialist skill {{USER}} might call themselves. -->

## See it running

<!-- kit: the one command that shows the project running, in the user's shell with the full quoted path, what it
does in plain words, how to stop it, and what to open. For a web page on Windows: & "{{FOLDER}}\tools\serve.ps1",
then http://localhost:8000. Say what's pretend when it runs locally, if anything. -->

## Good to know

- **Questions for you** collect in `docs/questions.md`, each with Claude's pick. Answer in chat or in that file.
- **Cost:** {{what costs money, if anything, and whose plan or account pays}}
- **Where the code lives:** {{e.g. "on this computer only (local git, never pushed)", from profile.md}}. {{where it's
  published or deployed, and who can see it}}
