# Tech Context — Brasaland

Stack, architecture, constraints, and where code lives.

**Last updated:** 2026-12-10

---

## Current stack

| Layer | Tooling |
|---|---|
| Monorepo | Plain folder structure (no workspace runner yet) |
| Shared types | `packages/shared/` — `@repo/shared-types` (npm, v0.0.1) |
| Frontend | Not started — no framework chosen |
| Backend | Not started — no framework chosen (FastAPI recommended for central API) |
| Databases | None configured |
| AI/agents | None built yet — `agents/` + `skills/` + `mcps/` directories exist as skeletons |
| CI/CD | None |
| Infrastructure | None (no `docker-compose.yml`, no deploy configs) |

## Architecture principle

One **centralised FastAPI backend** in `services/` that serves all frontends and agents. Avoid splitting into microservices early; add endpoints and extract workers only when necessary.

## Where code goes

| Application | Path | Purpose |
|---|---|---|
| Public website | `uis/website/` | Corporate site, home route `/`, customer-facing content |
| Internal backoffice | `uis/backoffice/` | Admin app, own layout, entry route `/`, dashboards and management |
| Central API | `services/` | FastAPI backend — locations, menus, sales, customers, suppliers, telemetry |

> **Note:** The three folders above do **not exist on disk yet**. They are documented locations from the root README that must be created when development starts. Do not create parallel folder trees.

## Constraints

- **Two countries** (Colombia, USA) → dual currency (COP, USD) and dual language (ES, EN) everywhere
- **14 physical locations** with incompatible POS terminals → telemetry must be normalised per location
- **~115 employees** across two labour markets → HR and training systems must segment by country
- **No internet at every kitchen station** → offline-capable or resilient designs for operations tools
- **Small tech team** → keep the stack simple; prefer monolith over microservices

## Source

Architecture conventions from [`../README.md`](../README.md) and [`../services/README.md`](../services/README.md).
Business facts from [`../BRIEFING.md`](../BRIEFING.md).