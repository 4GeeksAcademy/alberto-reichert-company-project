---
name: "backoffice-autoattached"
description: "Rules for building the internal Brasaland backoffice. Enforces admin scope, multi-solution design, and bilingual + dual-currency display."
applicationType: "auto-attached"
globs:
  - "uis/backoffice/**"
alwaysExecute: false
---

# backoffice-autoattached

## Objective

Ensure the backoffice is a standalone admin application that serves all departments without leaking into the public website.

## Rules

1. **Admin-only.** This is the internal management app for all Brasaland departments. Never accessible to customers.
2. **Own layout and entry route.** Backoffice has its own layout (sidebar nav, admin theme) and mounts at its own subdomain or path prefix — independent from `uis/website/`.
3. **Multi-solution.** Serve every department: operations dashboard, procurement panel, HR portal, training catalogue, and executive dashboard. Each is a section within this app.
4. **Bilingual (ES + EN).** Staff may speak Spanish or English. Every UI string must be available in both.
5. **Dual currency (COP + USD).** Every monetary figure must display an explicit currency label. Colombia locations show COP; Florida locations show USD.
6. **Not a monolith-by-accident.** Keep sections modular. Each department's feature set is a separate module with its own routes and components.

## Reference

- [`BRIEFING.md`](../../BRIEFING.md) — All department needs
- [`memory-bank/conventions.md`](../../memory-bank/conventions.md) — ES/EN and COP/USD rules