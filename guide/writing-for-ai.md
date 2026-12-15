# Writing for the builder

The folder is read by a capable model with no memory of the brainstorm. Write so it can do great work on its own.

## Say what and why, not how

- **Give goals, reasons and "done when", not step-by-step instructions.** Strong models do worse when every step is
  spelled out: they follow the letter of the steps and lose the point. "Every screen works from the keyboard alone,
  because ..." beats a list of key handlers.
- **Be exact only where it matters:** numbers, names, limits, exact wording (a slogan, an error message), things that
  must never happen.
- **Give the reason** for every rule that isn't obvious. A builder that knows why can handle the case you didn't think of.

## Keep it findable

- **One fact, one place.** Point to it instead of copying it, so nothing goes out of step. The only exception: the
  two or three hardest rules may be repeated in `CLAUDE.md`.
- **Split design docs by topic,** so each step reads only what it needs.
- **Keep it short:** `CLAUDE.md` under about 100 lines, a skill under about 30, a design doc a few screens.
- **Write the way `profile.md` says the user likes.** They read these too.

## Make the edges clear

- **Ask or decide:** give project-specific examples of both. The builder makes small calls and logs them. It asks
  about anything that changes the core, costs money, or would take more than a session to undo.
- **Mark unknowns** instead of inventing answers: "not decided, ask at the M6 checkpoint".
- **What only the user can do** goes in the plan as their step at a ⏸, never as the builder's step. That means
  signing in, approving an AI permission prompt, paying, saying yes to a first publish, and judging how something
  feels or sounds.

## The user's own rules

Files like `~/.claude/CLAUDE.md` load in every session, so don't copy them. In the project's `CLAUDE.md`:
- repeat only the few rules that matter most here (`profile.md` → "Always" says which the user cares about);
- when a project rule **overrides** one of theirs, say so in the rule. Example: "PC only. This overrides the
  phone-friendly rule in your global instructions."

## Skills

- **Frontmatter:** a `name`, and a `description` that says **what it does and when to use it**, in the user's likely
  words ("Use when the user says something is broken, or pastes an error"). That's how the right skill gets picked.
- **Numbered steps,** each a goal rather than a recipe.
- **End with what to tell the user:** what changed, how to see it, what's next, and any question with a recommendation.

## The status file

It's the builder's memory between sessions. It must give the milestone, the exact next step, anything half-done, and
anything waiting on the user, so a fresh session can carry on from it alone.
