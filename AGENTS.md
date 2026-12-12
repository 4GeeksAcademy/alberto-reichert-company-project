# AGENTS.md — Brasaland Agent Operating Manual

An agent's first read on entering this repo. Follow this every session.

**Last updated:** 2026-12-10

---

## 1. Session start — read these first (in order)

Before touching any file or writing any code, read:

1. [`memory-bank/projectbrief.md`](./memory-bank/projectbrief.md) — the business: what Brasaland is and who needs what.
2. [`memory-bank/techContext.md`](./memory-bank/techContext.md) — where code goes and what the stack looks like.
3. [`memory-bank/conventions.md`](./memory-bank/conventions.md) — how to write files, name things, and handle ES/EN + COP/USD.
4. [`memory-bank/decisions.md`](./memory-bank/decisions.md) — why past choices were made.
5. [`memory-bank/progress.md`](./memory-bank/progress.md) — where the project is right now.

If any rule in `.agents/rules/` applies to the task, read those too.

---

## 2. Where code goes

| Application | Path | Purpose |
|---|---|---|
| Public website | `uis/website/` | Corporate site, home route `/` |
| Internal backoffice | `uis/backoffice/` | Admin app, own layout, entry `/` |
| Central API | `services/` | FastAPI backend — locations, menus, sales, customers, suppliers, telemetry |

**Never create parallel folder trees.** If it has a UI → `uis/`. If it exposes an API → `services/`. If AI does the work → `agents/`. If it moves data → `data/`.

Full details in [`memory-bank/techContext.md`](./memory-bank/techContext.md).

---

## 3. Mandatory pre-commit workflow

**No agent writes or commits code without following this workflow.** Every step must be completed before the commit goes out.

1. **Re-read context.** Scan the relevant memory-bank files and any `.agents/rules/` file that applies to the task at hand. Make sure the goal is still correct.
2. **Scope check.** Confirm every changed file is in its correct folder (`uis/`, `services/`, `agents/`, etc.) and that every change is within the task's scope. If a change touches out-of-scope files or paths, stop and flag it.
3. **Run checks.** Run lint / tests / build for the affected app or service. If none exist yet, state that explicitly and note it as a gap in `progress.md`. (See skill `.agents/skills/bilingual-content-check/` if the change touches UI files.)
4. **Update memory files.** Update `memory-bank/progress.md` with what was delivered. If a decision changed, update `memory-bank/decisions.md`. Remove any stale information. Do not skip this step. (Use skill `.agents/skills/update-memory-bank/` to automate this.)
5. **Review the diff.** Scan for: secrets or credentials, placeholder text that should be real content, files or changes outside the task scope, and broken links. Fix before committing.
6. **Commit.** Write a conventional commit message: `scope: short description` (e.g. `memory-bank: add project brief`). Use imperative mood, present tense.

---

## 4. Protected paths — do not modify without developer confirmation

| Path | Reason |
|---|---|
| `BRIEFING.md` | Single source of truth for the company — never edited by agents |
| `AGENTS.md` | This file — the agent's own operating manual |
| `.agents/` | Rules and skills directory — agent-facing configuration |
| `memory-bank/` | (Except `progress.md` and `decisions.md` updates from step 4) |
| `.github/` | CI/CD and GitHub configuration |
| `.devcontainer/` | Development container setup |
| `.env*`, `*.secret.*`, credentials | Never commit secrets |
| Template READMEs (e.g. `agents/_template/`, `skills/_template/`) | Upstream templates — do not edit in-place |

If you believe a protected path needs changing, report it to the developer and wait for explicit confirmation.

---

## 5. Memory hygiene

- Record **decisions and outcomes**, never chat histories or conversation transcripts.
- Keep every file concise — about one page or less. Link to `BRIEFING.md` instead of copying it.
- When updating `memory-bank/`, update the `Last updated:` line and remove any content that is no longer true.

---

## 6. Pointers

- Agent-specific rules live in **`.agents/rules/`** (one `.md` file per agent or concern).
- Reusable capabilities live in **`.agents/skills/`** (indexed in `.agents/README.md`).
- Agent implementations live in **`agents/`** (one subfolder per agent, start from [`agents/_template/`](./agents/_template/README.md)).
- To scaffold a new API service, use skill **`.agents/skills/scaffold-service/`**.