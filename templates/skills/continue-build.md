---
name: continue-build
description: Continue building {{PROJECT_NAME}}. Picks up from docs/status.md, works through the current milestone of docs/build/plan.md, checks the work, commits, and updates status. Use when {{USER}} says continue, keep going, next step, or starts a build session.
---

# Continue the build

1. Read `docs/status.md`, then the current milestone in `docs/build/plan.md`. Check `docs/questions.md` for anything
   {{USER}} has answered, and `docs/{{FEEDBACK_FILE}}` for new notes.
2. Read only the design and build docs this milestone needs.
3. If the next step is unclear, decide using the "Ask or decide" rule in `CLAUDE.md`. Don't guess at anything that
   changes {{this project's core things}}: ask.
4. Build in small steps. After each working step, check that the tests pass, then commit with a clear message. Keep
   the design docs true to what you built.
5. Keep going through the milestone without stopping for permission. Stop when:
   - the milestone is done: run the full check in `docs/build/testing.md`, look at the results, update
     `docs/status.md`, and commit;
   - you reach a ⏸ checkpoint;
   - you need {{USER}}'s call and nothing else can move forward.
6. Before you end, update `docs/status.md` (milestone, the exact next step, anything half-done), then commit.
7. Tell {{USER}} in plain words: what's new, how to see it (the exact command), what's next, and any question with your
   recommendation.
