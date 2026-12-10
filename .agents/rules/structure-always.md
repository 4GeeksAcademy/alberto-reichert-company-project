---
name: "structure-always"
description: "Code may only live in the three designated application folders: uis/, services/, agents/. Never create parallel folder trees."
applicationType: "always"
globs: []
alwaysExecute: true
---

# structure-always

## Objective

Keep the monorepo navigable by enforcing the folder-per-layer layout.

## Rules

1. **Code goes in exactly three places:** `uis/` for UI apps, `services/` for APIs, `agents/` for AI logic. No exceptions.
2. **Never create parallel trees.** If you need a new app or service, create it inside the existing folder, not at the root.
3. **Never write application code in root folders.** Root is for configuration, documentation (`BRIEFING.md`, `AGENTS.md`, `README.md`), and `memory-bank/`.
4. **Respect the READMEs.** Each top-level folder has a `README.md` that describes its purpose. Read it before creating files inside it.
5. **Data goes in `data/`.** Raw data, exports, and datasets live in `data/`, not in app folders.

## Reference

See [`memory-bank/techContext.md`](../../memory-bank/techContext.md) for the full table of where code goes.