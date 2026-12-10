# Progress — Brasaland

Current milestone state, what has been delivered, and what comes next.

**Last updated:** 2026-12-10

---

## Current milestone: Agent infrastructure (Parts 0–5)

**Goal:** Give AI agents persistent context and rules BEFORE any features are built.

### Delivered so far

| Part | What was done |
|---|---|
| Part 0 | BRIEFING.md read and validated; repo structure inspected; root READMEs updated from `CONTEXT.md` → `BRIEFING.md` references |
| Part 1 | `memory-bank/` created with 6 files (this index, project brief, tech context, decisions log, conventions, progress tracker) |

### What has NOT been built (and should not be)

- No user-facing applications (`uis/website/`, `uis/backoffice/`)
- No backend services (`services/`)
- No agents, skills, MCP servers
- No data pipelines, datasets, or evaluations
- No workflows or automations
- No CI/CD, Docker, or deployment config

### Next steps (Parts 2–5)

- Part 2 — Agent rules and templates
- Part 3 — Shared tools and MCP servers
- Part 4 — Skill definitions
- Part 5 — Final wiring and README consolidation

### Known gaps

- `.gitignore` exists but is empty (0 bytes) — should be populated.
- No root `package.json` or `pyproject.toml` — no workspace runner configured.
- No `docker-compose.yml` for local orchestration.
- `uis/website/`, `uis/backoffice/`, and any `services/*/` subdirectories do not exist yet — only their READMEs and the root README guidance.