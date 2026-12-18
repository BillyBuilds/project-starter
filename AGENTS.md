# Project Starter in Codex

For project planning, read CLAUDE.md as the shared architect instructions. Apply these Codex conventions
throughout the guides, workflows and templates. For maintenance of the kit itself, skip profile setup,
keep personal information out of shared files, regenerate the upload with npm run chatgpt and run npm test.

| Request | Skill |
|---|---|
| Set up or change preferences | `$setup` |
| Start, retrofit or resume a project | `$new-project` |
| Review outcomes and improve the kit | `$look-back` |

Use the matching file in `.agents/skills/<name>/SKILL.md`. Treat slash commands in the shared workflow
as the equivalent dollar-prefixed skill. Use the available question tool or ask in chat and wait.
Use the current assistant's name for its recommendations. Claude-specific platform examples apply only
when targeting that product. Check the actual target's documentation. Mark unavailable checks as pending.

Follow `guide/builders.md` for project output. In existing repositories preserve instructions, remotes,
history and unrelated changes. Only commit changes belonging to the requested work.
