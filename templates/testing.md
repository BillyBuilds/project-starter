# Testing: how you check your own work

Before calling a step done, check it yourself. {{USER}} should never be the first to find something obviously broken.

## Every step

- `{{test command}}`. {{What the tests cover: the core logic, and the parts that are easy to break.}}
- Commit when it passes.

## End of a milestone (the full check)

1. **Tests** pass.
2. **Look at it:** {{how: `tools/shots.ps1` at {{sizes}}, the built app's window, the script's output}}. Open and look
   at every screenshot. Fix overlaps, cut-off text, poor contrast and empty areas.
3. **Use it like {{USER}} would:** {{how: the built-in browser pane or the installed app, with every input it supports,
   one at a time, at the sizes it's used at}}. Read the console or logs for errors.
4. {{Project-specific checks: auto-play, a tester, measured sound, a deploy check.}}
5. Update `docs/status.md`, then commit.

## Commands

```powershell
{{every command the checks use, one per line, with a short comment}}
```

## Only {{USER}} can check

<!-- kit: the things the builder can't do or judge: anything that needs their sign-in or approval, payments, and
whether it feels, looks or sounds right. Each one is their step at a ⏸ in the plan. -->
