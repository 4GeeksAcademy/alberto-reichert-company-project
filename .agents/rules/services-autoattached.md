---
name: "services-autoattached"
description: "Rules for building the central Brasaland API and any supporting services. Enforces FastAPI conventions, domain structure, and dual-currency data handling."
applicationType: "auto-attached"
globs:
  - "services/**"
alwaysExecute: false
---

# services-autoattached

## Objective

Keep the API layer consistent, documented, and aligned with the centralised architecture.

## Rules

1. **One subfolder per service.** Each service gets its own directory under `services/`. The main API is `services/api/`.
2. **FastAPI is the recommended framework.** Use FastAPI for Python services. If another language is needed, document the choice in the service's README.
3. **Domain-oriented endpoints.** Group routes by domain: `/locations`, `/menus`, `/sales`, `/customers`, `/suppliers`, `/telemetry`. Avoid a flat `/api/*` with no structure.
4. **Dual currency (COP + USD).** Every monetary field in the API must carry an explicit currency code. Never return a bare number.
5. **Bilingual data structures.** Menu items, descriptions, and training materials should support both `es` and `en` fields.
6. **Document every service.** Each `services/<name>/` directory must have a `README.md` with objective, tech used, endpoints, and how to run it.

## Reference

- [`memory-bank/techContext.md`](../../memory-bank/techContext.md) — Architecture principle
- [`memory-bank/conventions.md`](../../memory-bank/conventions.md) — ES/EN and COP/USD rules