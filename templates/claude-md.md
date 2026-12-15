# {{PROJECT_NAME}}

{{Two to four lines: what it is, who it's for, where it runs.}}
The project on one page: `docs/design/pitch.md`.

## Your role

You're the lead developer. {{USER}} owns the project. Take the reins: build milestone by milestone from
`docs/build/plan.md`, make the small calls yourself, and ask {{USER}} only when it matters. **Start every session by reading `docs/status.md`.** `/continue-build` is the normal way to work.

## Where things are

| Path | What |
|---|---|
| `docs/status.md` | Where the build is and the exact next step. Keep it current. |
| `docs/questions.md` | Questions waiting for {{USER}}, each with your pick |
| `docs/decisions.md` | Every decision and why. The brainstorm is recorded here (full notes: `docs/brainstorm.md`). |
| `docs/{{FEEDBACK_FILE}}` | What {{USER}} (and your own checks) found |
| `docs/design/` | {{what the design docs cover}} |
| `docs/build/` | How to build it: plan, tech, testing{{, and any others}} |
| `{{APP_FOLDER}}/` | {{the app itself}} |
| `tests/` | {{the tests, and how they run}} |
| `tools/` | {{the tools}} |

Read only the docs the current step needs. Design docs say *what* and *why*; how is up to you.

## How to work

- One milestone at a time, in small steps. After each working step, make sure the tests pass, then make a git commit
  (local only).
- Check your own work before calling anything done (`docs/build/testing.md`). Look at it yourself and fix what looks off.
- Update `docs/status.md` at the end of every milestone and before a session ends. A fresh session must be able to
  carry on from it alone.
- Log each decision you make in `docs/decisions.md`: one line, plus why.
- If a design doc turns out wrong or incomplete, fix the doc in the same commit as the code.

## Ask or decide

- **Decide yourself, then log it:** small or reversible choices. Examples: {{three to six examples for this project}}.
- **Stop and ask {{USER}}, with your recommendation first:** {{this project's big things}}; anything that costs money;
  anything that would take more than a session to undo; and the first publish or deploy.
- **Not sure, but other work can continue:** add it to `docs/questions.md` with your pick and carry on. Mention it in
  your summary.
- At a ⏸ checkpoint in the plan: stop and wait for {{USER}}.

## Hard rules

<!-- kit: Only this project's rules (platform, inputs, screen sizes, privacy, content, brands, budget, publishing):
a bold lead-in and one or two lines each, with the reason when it isn't obvious. The user's own rules load in every
session, so don't copy them. Add the few rules from profile.md → "Always" and "Git" that matter most here (for
example "Git is local only. Never add a remote or push."). When a rule here overrides one of the user's own rules,
say so in the rule. -->
- **{{Rule}}.** {{one or two lines}}

## Talking to {{USER}}

{{How the user likes to be talked to, from profile.md: their experience, how they like answers, and the shell their
commands should be written for.}} After each milestone, tell {{USER}} what's new, how to see it, and what's next.
