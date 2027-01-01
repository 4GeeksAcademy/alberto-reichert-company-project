# Progress — Brasaland

Current milestone state, what has been delivered, and what comes next.

**Last updated:** 2027-01-01

---

## Current milestone: Public website — SEO, FAQ, and navigation

**Goal:** Build the Brasaland public website incrementally, preserving the approved form contract and bilingual customer experience.

### Website delivery

| Part | What was done |
|---|---|
| Parts 0–3 | Approved form contract, website rules, Spanish landing page, and registration form |
| Parts 4–4b | Client-side validation, email syntax protections, reset behavior, and regression tests |
| Part 5 | Spanish/English UI, persistent accessible language switch, bilingual validation/success copy, and responsive/accessibility checks |
| Part 6a | aXe accessibility audit + report in `brasaland-check/audit-report.md` |
| Part 6b | Persistent error fix, autocomplete attributes, focus indicators, ARIA improvements (validation.js + i18n.js) |
| Part 6c | Chromium `<input type="date">` Tab trapping — removed `keydown` intercept; relies on native blur (Tab x3 or click away) + `validity.badInput` check in `validateBirthDate()` |
| Part 7a | Added `uis/website/README.md` with stack/files, local run instructions, Codespaces port visibility, form-spec context, and known limits |
| Design Phase 1 | Replaced the Tailwind Play CDN with a pinned Tailwind CSS v4.3.5 CLI build, included generated `assets/site.css`, and documented clean install/build/watch/run commands. Clean-install build passed; baseline and final screenshots matched across 32 page/locale/width and form-state images; axe, overflow, console, navigation/form, and JSON-LD checks passed. Evidence: `/workspaces/brasaland-check/`. |
| SEO phases 1–3 | Approved SEO spec; added bilingual metadata, JSON-LD, favicon, and a visible bilingual FAQ with FAQPage schema |
| Navigation | Added a shared responsive bilingual header, keyboard-accessible mobile menu, and navigation specification |

### Test artifacts

Test artifacts are under `/workspaces/brasaland-check/`. The `part6-audit.cjs` suite includes keyboard-typed incomplete date test cases (click-away and Tab-x3) in both locales.

### Next steps

- Await review of the responsive navigation.

---

## Agent infrastructure (Parts 0–4b)

**Goal:** Give AI agents persistent context and rules BEFORE any features are built.

### Delivered

| Part | What was done |
|---|---|
| Part 0 | BRIEFING.md read and validated; repo structure inspected; root READMEs updated from `CONTEXT.md` → `BRIEFING.md` references |
| Part 1 | `memory-bank/` created with 6 files (this index, project brief, tech context, decisions, conventions, progress tracker) |
| Part 2 | `AGENTS.md` created with 6 sections (session start, where code goes, pre-commit workflow, protected paths, memory hygiene, pointers) |
| Part 3 | `.agents/README.md` + 7 rules created (security, structure, website, backoffice, services, data-integrity, accessibility) |
| Part 4b | Implemented 3 skills (update-memory-bank, scaffold-service, bilingual-content-check) and indexed them in `.agents/README.md` |

### Still not built

- No internal backoffice application (`uis/backoffice/`)
- No backend services (`services/`)
- No agents or MCP servers
- No data pipelines, datasets, or evaluations
- No workflows or automations
- No CI/CD, Docker, or deployment config

### Next steps

- Agent infrastructure is complete for its initial milestone.

### Known gaps

- `.gitignore` exists but is empty (0 bytes) — should be populated.
- No root `package.json` or `pyproject.toml` — no workspace runner configured.
- No `docker-compose.yml` for local orchestration.
- `uis/backoffice/` and any `services/*/` subdirectories do not exist yet — only their READMEs and the root README guidance.