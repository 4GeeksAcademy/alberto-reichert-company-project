---
name: "update-memory-bank"
description: "Sync memory-bank files after a change is delivered. Run during pre-commit step 4 or at the end of any milestone part."
---

# update-memory-bank

## Objective

After a change is delivered, sync the relevant `memory-bank/` files so the project state is always current.

## Project Context

Before running, read:
- [`memory-bank/progress.md`](../../../memory-bank/progress.md) — to know the current state and what to update
- [`memory-bank/decisions.md`](../../../memory-bank/decisions.md) — to check if a new decision needs logging
- [`AGENTS.md`](../../../AGENTS.md) pre-commit workflow step 4 for the trigger context

## Inputs

| Name | Type | Required | Example |
|---|---|---|---|
| `part_id` | string | yes | `"Part 2"` |
| `summary` | string | yes | `"Created AGENTS.md with session start, where code goes, pre-commit workflow, and protected paths"` |
| `updated_files` | array of strings | yes | `["AGENTS.md"]` |
| `new_decisions` | array of objects | no | `[{ "decision": "Memory bank at memory-bank/", "rationale": "Persistent agent context outside application code" }]` |

## Steps

1. Read `memory-bank/progress.md`. Find the "Delivered so far" table.
2. Append a new row to the table with `part_id` and `summary`.
3. If the part had a "Next steps" entry that is now done, remove it or mark it complete.
4. If `new_decisions` is provided, append each entry as a new row in `memory-bank/decisions.md` with today's date.
5. Bump the `Last updated:` line in every touched file to today's date.
6. Verify no stale information remains (e.g. "to-do" items that are now done).

## Output Context / Acceptance criteria

- [ ] `memory-bank/progress.md` has a new row in the "Delivered so far" table with the part and summary
- [ ] If the delivered part was listed in "Next steps", that entry is removed or marked complete
- [ ] If `new_decisions` was supplied, `memory-bank/decisions.md` has new rows with today's date
- [ ] The `Last updated:` line in every touched memory-bank file is today's date
- [ ] No stale references to the old state remain

## Example run

**Input:**
- `part_id`: `"Part 2"`
- `summary`: `"Created AGENTS.md with session start, where code goes, pre-commit workflow, and protected paths"`
- `updated_files`: `["AGENTS.md"]`
- `new_decisions`: `[]`

**Result:** `progress.md` gains a row `| Part 2 | Created AGENTS.md with session start, where code goes, pre-commit workflow, and protected paths |`. The "Next steps" section is updated to reflect Part 2 is done. `Last updated:` bumped to `2026-12-10`.