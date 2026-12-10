# `.agents/` — Agent Rules and Skills

This directory holds agent-facing configuration: scoped rules and reusable skills.

**Last updated:** 2026-12-10

---

## Application scope types

| Type | Meaning | When the rule activates |
|---|---|---|
| `always` | Always active | Every session, regardless of the task |
| `auto-attached` | Automatically attached when editing matching files | When file globs match the open files |
| `agent-requested` | Agent must explicitly request it | When the task fits a known category (data integrity, research, etc.) |
| `manual` | Developer must manually attach | Specialised tasks (accessibility, performance, etc.) |

---

## Rules index

| Rule | `applicationType` | `globs` |
|---|---|---|
| [`rules/security-always.md`](./rules/security-always.md) | `always` | — |
| [`rules/structure-always.md`](./rules/structure-always.md) | `always` | — |
| [`rules/website-autoattached.md`](./rules/website-autoattached.md) | `auto-attached` | `uis/website/**` |
| [`rules/backoffice-autoattached.md`](./rules/backoffice-autoattached.md) | `auto-attached` | `uis/backoffice/**` |
| [`rules/services-autoattached.md`](./rules/services-autoattached.md) | `auto-attached` | `services/**` |
| [`rules/data-integrity-agent.md`](./rules/data-integrity-agent.md) | `agent-requested` | — |
| [`rules/accessibility-manual.md`](./rules/accessibility-manual.md) | `manual` | — |

---

## Skills index

| Skill | Trigger | Description |
|---|---|---|
| [`skills/update-memory-bank/SKILL.md`](./skills/update-memory-bank/SKILL.md) | Pre-commit step 4, or milestone end | Sync `memory-bank/` files after a change |
| [`skills/scaffold-service/SKILL.md`](./skills/scaffold-service/SKILL.md) | Developer request | Create a new `services/` subfolder with skeleton |
| [`skills/bilingual-content-check/SKILL.md`](./skills/bilingual-content-check/SKILL.md) | Pre-commit step 5, or on-demand | Scan UI files for missing ES/EN and unlabeled COP/USD |