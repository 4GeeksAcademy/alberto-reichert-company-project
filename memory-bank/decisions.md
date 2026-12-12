# Decisions — Brasaland

Log of architectural decisions. Each entry: date, decision, and rationale.

**Last updated:** 2026-12-10

---

| Date | Decision | Rationale |
|---|---|---|
| 2026-12-10 | **Central Brasaland API in `services/`** | Single FastAPI backend serving all apps and agents; avoids premature microservice complexity |
| 2026-12-10 | **Monorepo with folder-per-layer layout** | Template convention: `uis/`, `services/`, `agents/`, `data/`, etc. — keeps concerns separate without a workspace tool |
| 2026-12-10 | **Dual currency (COP + USD) everywhere** | The chain operates in Colombia and the USA; every monetary field must store or display both |
| 2026-12-10 | **Dual language (ES + EN) everywhere** | Staff and customers in both markets; training, menus, and dashboards bilingual |
| 2026-12-10 | **Memory bank at `memory-bank/`** | Persistent agent context lives at repo root, outside application code, so all agents share the same source of truth |

## Open questions

- Offline resilience strategy for kitchen operations (no internet at every station)
- POS integration approach (incompatible terminals per country)
- Frontend framework choice for `uis/website` and `uis/backoffice`