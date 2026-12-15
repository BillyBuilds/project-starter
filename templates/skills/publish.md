---
name: publish
description: {{Publish / deploy}} {{PROJECT_NAME}} to {{where}}. Use when the plan reaches publishing or {{USER}} asks to publish, deploy or update it.
---

# Publish

<!-- kit: write the real steps for where this project goes (a private Claude artifact, a hosting service, an
installer on the user's website). Keep the rules below. If profile.md says some deploys need a yes every time (for
example a script that puts a website live straight away), write that in. -->

1. **First time only:** ask {{USER}} first, in one line, and wait for a yes. Later updates to the same place don't need a
   new yes, unless they cost money or change who can see it. Just tell them.
2. Run the full check in `docs/build/testing.md` first. Don't publish a broken build.
3. {{the steps}}
4. Record where it went (link, ids, version, date) in `docs/status.md`, then commit.
5. Give {{USER}} the link and one line on what changed. If something on their side needs doing (a permission prompt, a
   sign-in), tell them it's theirs to do.
