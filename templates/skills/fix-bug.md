---
name: fix-bug
description: Fix a bug {{USER}} describes or an error they paste. Reproduces it, finds the cause, fixes it, proves the fix and commits. Use when {{USER}} says something is broken, wrong or stuck, or pastes an error.
---

# Fix a bug

1. If the description is too vague to reproduce, ask {{USER}} one short question (what they did and what they saw).
2. Reproduce it: with a failing test where the logic can be tested, or by running the app {{with the debug options}}
   if it's on screen.
3. Find the real cause, not just the symptom.
4. Fix it. Keep the failing test, which now passes. Run the tests, and check on screen again if it's visual.
5. Commit.
6. Tell {{USER}} in one or two plain sentences what caused it, what changed, and how they can check it themselves.
7. If it came from their feedback, note the fix in `docs/{{FEEDBACK_FILE}}`.
