---
name: {{try-it}}
description: Use {{PROJECT_NAME}} the way {{USER}} would, to find problems before they do. Runs the tests, {{the automatic checks}}, screenshots and a hands-on run, then reports and fixes what broke. Use when {{USER}} asks the builder to try it, test it, {{playtest it}}, or check that everything still works.
---

# Try it

1. Run the tests.
2. {{Project-specific automatic checks, e.g. auto-play with a few seeds, and what to watch for.}}
3. Look at it: {{screenshots with tools/shots.ps1 at the real sizes, or the built app's window}}. Check the layout,
   text that doesn't fit, contrast, and whether it feels finished.
4. Use it by hand {{in the built-in browser pane, or the built app}}, with {{every input it supports, one at a time}}.
   Try odd things: spamming keys, very long text, going back everywhere, quitting half-way. Read the console or logs.
5. Write the findings at the top of `docs/{{FEEDBACK_FILE}}`, headed "Assistant · {{try-it}}".
6. Fix the clear bugs straight away (test, then commit). List tuning and design ideas for {{USER}}, with your recommendation.
