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
6. **Allowed stack only.** Use semantic HTML5, Tailwind CSS v4, and plain JavaScript. No frameworks and no build step.
7. **Tailwind CDN.** Load Tailwind from `https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4`. Do not use `cdn.tailwindcss.com` or `tailwind.config.js`.
8. **Default utilities only.** Use Tailwind's default palette utility classes. Do not add `styles.css`, inline styles, or custom classes. If one appears necessary, stop and ask.
9. **Responsive breakpoints.** Build mobile-first and use only `sm:`, `md:`, and `lg:` responsive variants.

## Reference

- [`BRIEFING.md`](../../BRIEFING.md) — Marketing needs (Camila Ospina)
- [`memory-bank/conventions.md`](../../memory-bank/conventions.md) — ES/EN rules