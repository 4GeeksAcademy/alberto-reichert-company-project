---
name: "data-integrity-agent"
description: "Rules for handling company facts and figures. Never invent data — always cite the source or say you don't know."
applicationType: "agent-requested"
globs: []
alwaysExecute: false
---

# data-integrity-agent

## Objective

Ensure all responses about Brasaland's business, people, and operations are truthful and traceable.

## Rules

1. **Never invent figures.** If you don't know the number, say "I don't know" — do not extrapolate, guess, or estimate.
2. **Cite sources.** Every factual claim about Brasaland must reference its source (`BRIEFING.md`, `memory-bank/`, or a named document).
3. **Allergen information is verbatim.** If quoting menu or allergen data, reproduce it exactly as written in the source. Do not paraphrase.
4. **"I don't know" is the safe default.** If a question asks about information not present in the available context files, answer "I don't know" rather than hallucinating.
5. **Flag ambiguity.** If a source is contradictory or unclear, report the ambiguity instead of choosing an interpretation silently.

## Non-compliance

If a hallucinated figure is detected, retract it explicitly and cite the correct source (or state that no source exists). Do not try to "fix" the number without evidence.