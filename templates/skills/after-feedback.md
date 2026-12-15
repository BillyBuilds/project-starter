---
name: {{after-feedback}}
description: Turn {{USER}}'s feedback after they {{try / play}} {{PROJECT_NAME}} into fixes, tuning and questions. Use when {{USER}} has {{tried / played}} it and says what felt off, what they liked, or what confused them.
---

# After {{USER}} {{tries / plays}} it

1. Write {{USER}}'s feedback at the top of `docs/{{FEEDBACK_FILE}}` in their own words (the date, and what they tried).
2. Sort each point:
   - **Bug:** fix it now, as in `/fix-bug`.
   - **Tuning** ({{examples: too slow, too wordy, too hard}}): change it now and log it in `docs/decisions.md`.
   - **Design change** that goes against the design docs: give {{USER}} your recommendation and ask before doing it.
     You can decide small, reversible ones yourself (`CLAUDE.md` → Ask or decide).
   - **Unclear:** ask one short question.
3. If they liked something, note that too, so it doesn't get lost in later changes.
4. Commit, update `docs/status.md`, and tell {{USER}} what changed and what's waiting on them.
