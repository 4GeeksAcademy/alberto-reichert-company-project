# Conventions — Brasaland

File naming, Markdown format, commit style, and multi-market rules.

**Last updated:** 2026-12-10

---

## File naming

- Lowercase with hyphens: `projectbrief.md`, `tech-context.md`.
- Code files follow language conventions (snake_case for Python, camelCase for TS/JS).
- README files inside each app/service/agent subfolder.
- Bilingual READMEs: `README.md` (English) + `README.es.md` (Spanish) at root and in each top-level folder.

## Markdown format

- Every file starts with a `# Title` heading, then a 2–3 line summary, then a `**Last updated:** YYYY-MM-DD` line.
- Use `---` horizontal rules to separate sections.
- Use `###` for subheadings, `####` for deeper nesting.
- Bullet lists for options, enumerations, or itemised facts.
- Tables for structured data (decisions, department needs, stack components).
- Link to source files instead of duplicating content.

## Commit style

No commit style is enforced yet. Suggested pattern once work begins:
- `scope: short description` — e.g. `memory-bank: add project brief`
- Imperative mood, present tense, no trailing period

## ES/EN rules

- Staff-facing systems default to each location's country language.
- Customer-facing content (website, app) in the customer's language.
- Technical documentation in English (`memory-bank/`, READMEs).
- Root directory has both `README.md` (EN) and `README.es.md` (ES).
- Training/recipe content maintained in one source language and translated.

## COP/USD rules

- All monetary amounts store both the value and the currency code.
- Dashboards show COP for Colombia locations, USD for Florida locations, and a converted total.
- Conversion rate stored at query time (no hard-coded rate in application logic).
- Reports must label every figure with its currency.