---
name: "bilingual-content-check"
description: "Scan UI files for missing ES/EN translations and unlabeled COP/USD amounts. Run during pre-commit step 3 or on demand."
---

# bilingual-content-check

## Objective

Scan a set of UI files in `uis/website/` or `uis/backoffice/` for missing or mismatched ES/EN translations and unlabeled COP/USD amounts, returning a pass/fail report without modifying any files.

## Project Context

Before running, read:
- [`memory-bank/conventions.md`](../../../memory-bank/conventions.md) — for the ES/EN and COP/USD formatting rules
- [`AGENTS.md`](../../../AGENTS.md) pre-commit workflow step 3 for the trigger context

## Inputs

| Name | Type | Required | Example |
|---|---|---|---|
| `scan_path` | string | yes | `"uis/website/pages/menu"` |
| `primary_language` | string | no | `"es"` |

## Steps

1. Recursively list all `.md`, `.html`, `.tsx`, `.jsx`, `.vue`, `.py`, `.json` (i18n) files under `scan_path`.
2. For each file, scan for display strings (text inside HTML elements, i18n keys, template literals).
3. Check that every detected display string has a counterpart in the other language (ES ↔ EN). Flag orphaned strings.
4. Scan for monetary values (numbers preceded by `$`, or strings containing "COP", "USD", "precio", "price"). Verify each has an explicit currency code.
5. Flag any literal/incorrect translations that use a generic word instead of a restaurant-context word (e.g. "turno" for "shift" in a scheduling context).
6. Return a pass/fail summary with the list of all flagged items.

## Output Context / Acceptance criteria

- [ ] Every detected display string has an ES and EN counterpart — no orphaned strings
- [ ] Every monetary value has an explicit `COP` or `USD` label
- [ ] No literal translation flags (restaurant-context words checked)
- [ ] The skill returns a clear pass/fail summary with all flagged items listed
- [ ] No files were modified by the skill (read-only)

## Example run

**Input:**
- `scan_path`: `"uis/website/pages/menu"`
- `primary_language`: `"es"`

**Result:** The skill finds a "Bandeja Paisa" description in Spanish but no English equivalent — flagged. It finds `$12.50` without a currency code — flagged. Translation check finds "turno" used where "shift" is intended in a scheduling context — flagged. Summary: **FAIL** (3 items flagged).