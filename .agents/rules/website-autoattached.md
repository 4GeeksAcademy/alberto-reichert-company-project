---
name: "website-autoattached"
description: "Rules for building the public Brasaland website. Enforces brand alignment, bilingual content, and separation from backoffice."
applicationType: "auto-attached"
globs:
  - "uis/website/**"
alwaysExecute: false
---

# website-autoattached

## Objective

Ensure the public website is brand-aligned, bilingual, and independent from the backoffice.

## Rules

1. **Public-facing only.** This is the corporate site and customer portal. No admin features, no dashboards, no internal tools.
2. **Home route is `/`.** The website mounts at the root path. Backoffice must have its own subdomain or path prefix.
3. **Brand-aligned.** Use Brasaland colours, fonts, and tone. The brand promise is consistent food, warm service, and fast kitchens.
4. **Bilingual (ES + EN).** Detect or allow switching between Spanish and English. All customer-facing text must be available in both.
5. **Separate from backoffice.** Do not share layouts, components, or routes with `uis/backoffice/`. The two UIs are independent deployments.

## Reference

- [`BRIEFING.md`](../../BRIEFING.md) — Marketing needs (Camila Ospina)
- [`memory-bank/conventions.md`](../../memory-bank/conventions.md) — ES/EN rules