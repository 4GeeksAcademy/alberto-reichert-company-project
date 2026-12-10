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
| Part 2 | `AGENTS.md` created with 6 sections (session start, where code goes, pre-commit workflow, protected paths, memory hygiene, pointers) |
| Part 3 | `.agents/README.md` + 7 rules created (security, structure, website, backoffice, services, data-integrity, accessibility) |
| Part 4b | Implemented 3 skills (update-memory-bank, scaffold-service, bilingual-content-check) and indexed them in `.agents/README.md` |

### What has NOT been built (and should not be)

- No user-facing applications (`uis/website/`, `uis/backoffice/`)
- No backend services (`services/`)
- No agents or MCP servers
- No data pipelines, datasets, or evaluations
- No workflows or automations
- No CI/CD, Docker, or deployment config

### Next steps (Part 5 remaining)

- Part 5 — Final wiring, commit, push, and PR

### Known gaps

- `.gitignore` exists but is empty (0 bytes) — should be populated.
- No root `package.json` or `pyproject.toml` — no workspace runner configured.
- No `docker-compose.yml` for local orchestration.
- `uis/website/`, `uis/backoffice/`, and any `services/*/` subdirectories do not exist yet — only their READMEs and the root README guidance.