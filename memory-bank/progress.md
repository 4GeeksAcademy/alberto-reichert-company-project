# Progress — Brasaland

Current milestone state, what has been delivered, and what comes next.

**Last updated:** 2027-01-02

---

## Current milestone: Public website — Phase 3 second half

**Goal:** Build the Brasaland public website incrementally, preserving the approved form contract and bilingual customer experience.

### Website delivery

| Part | What was done |
|---|---|
| Parts 0–3 | Approved form contract, website rules, Spanish landing page, and registration form |
| Parts 4–4b | Client-side validation, email syntax protections, reset behavior, and regression tests |
| Part 5 | Spanish/English UI, persistent accessible language switch, bilingual validation/success copy, and responsive/accessibility checks |
| Part 6a | aXe accessibility audit + report in `brasaland-check/audit-report.md` |
| Part 6b | Persistent error fix, autocomplete attributes, focus indicators, ARIA improvements (validation.js + i18n.js) |
| Part 6c | Chromium `<input type="date">` Tab trapping — removed `keydown` intercept; relies on native blur (Tab x3 or click away) + `validity.badInput` check in `validateBirthDate()` |
| Part 7a | Added `uis/website/README.md` with stack/files, local run instructions, Codespaces port visibility, form-spec context, and known limits |
| Design Phase 1 | Replaced the Tailwind Play CDN with a pinned Tailwind CSS v4.3.5 CLI build, included generated `assets/site.css`, and documented clean install/build/watch/run commands. Clean-install build passed; baseline and final screenshots matched across 32 page/locale/width and form-state images; axe, overflow, console, navigation/form, and JSON-LD checks passed. Evidence: `/workspaces/brasaland-check/`. |
| Design Phase 2 (in progress) | Implemented local licensed Big Shoulders Display 800 and Figtree 400/600/700, palette tokens, shared charcoal header, and responsive charcoal hero with local reference artwork. Focus styling was corrected on both pages and documented in the design spec. The detailed real-browser matrix covered both pages/locales at 375 and 1280 px: 8 scenarios, 116 distinct focus stops (including skip link and open mobile menu), and 144 text/control contrast measures; zero failures in the final run. Measured examples at desktop: nav cream 16.42:1 resting and gold 10.27:1 hovered; homepage hero title 12.82:1, hero body 12.03:1, CTA text 5.88:1 and CTA boundary 5.88:1; application copy 5.00–16.74:1. Focus rings sampled against adjacent rendered surfaces; all observed minima ≥3:1. The CTA hover is verified using computed CSS fill/filter (no non-none filter is active), not independent rendered-pixel sampling. CSS rebuilt after the final nav class change. The older 16-case suite remains separate evidence for axe, overflow, remote fonts, browser errors, assets, and interactions; do not treat it as covering the detailed focus/hover matrix. Parsed JSON-LD on both pages matches commit `37737c0`; this does not establish byte-for-byte identity. Evidence is outside the repository at `/workspaces/brasaland-check/phase2/`; detailed test script `/workspaces/brasaland-check/verify-focus-and-contrast.cjs`; prior suite `/workspaces/brasaland-check/verify-phase2.cjs`. |
| SEO phases 1–3 | Approved SEO spec; added bilingual metadata, JSON-LD, favicon, and a visible bilingual FAQ with FAQPage schema |
| Navigation | Added a shared responsive bilingual header, keyboard-accessible mobile menu, and navigation specification |

### Phase 3 first half and mobile hero

Implemented the first half of Phase 3: the Nuestra historia band with 2008/14/2 metrics, three illustrated Por qué Brasaland columns, and full-bleed Medellín/Miami location panels. Preserved existing copy and section IDs; the burger drawing remains inline SVG and the other new illustrations are local assets. Added bilingual metric labels and artwork accessible names, wired to the existing language-change event. Below 768px, the hero artwork is a full-width 300px cover crop; the CTA-to-first-visible-spark distance is measured from rendered artwork pixels.

Final rebuilt CSS passed `/workspaces/brasaland-check/verify-phase2.cjs` (34 cases, zero failures; includes axe, responsiveness, overflow, occlusion, and JSON-LD checks) and `/workspaces/brasaland-check/verify-focus-and-contrast.cjs` (28 scenarios, 342 focus stops, 862 rendered contrast measures, zero failures). Evidence and screenshots are under `/workspaces/brasaland-check/phase2/`. Screenshot images could not be visually opened in this environment. Test scripts remain outside the repository. No commit made.

### Wide-screen hero correction

The earlier Phase 2 matrix did not check occlusion and missed invisible hero copy; its visibility claims are superseded here. Before the fix, the expanded suite failed: at 1815 px in Spanish, eyebrow, h1, paragraph and CTA were covered by `IMG.hero-art`, each with zero visible rendered pixels. The positioned drawing's opaque background painted above unpositioned copy within the same stacking context. Its max-width parent also caused vertical artwork edges. Header translation replaced the anchor contents and removed its decorative SVG.

Copy now has its own explicit foreground layer; artwork is a section-level sibling anchored to the viewport's right edge, contained without vertical cropping, with a blended left edge and a repeating coal-only strip extending to the left. Both headers retain the reference flame via a separate translated name span (`aria-hidden="true"` on the SVG). No Phase 3 sections or form redesign were added.

Final rebuilt CSS passed `verify-phase2.cjs`: 28 page/locale/width cases at 375/768/1024/1280/1440/1815/1920, including `elementFromPoint` and rendered-pixel differences for all four hero controls/text targets, with zero failures. Expanded `verify-focus-and-contrast.cjs`: 20 scenarios, 278 focus stops, 432 measurements, zero failures. All six before/final hero crops and all six new full homepage screenshots were opened for visual review. Evidence: `/workspaces/brasaland-check/phase2/results-before.json`, `results.json`, `focus-contrast.json`, `hero-before-{es,en}-{1440,1815,1920}.png`, `hero-after-{es,en}-{1440,1815,1920}.png`, and `index-{es,en}-{1440,1815,1920}.png`. Test scripts remain outside the repository. No commit made.

### Test artifacts

Test artifacts are under `/workspaces/brasaland-check/`. The `part6-audit.cjs` suite includes keyboard-typed incomplete date test cases (click-away and Tab-x3) in both locales.

### Phase 3 second half

Updated Brasa Points, FAQ, contact, and footer to the approved palette and responsive layout, including the inline reference card. Reanchored the Miami landscape and drew its complete palm separately; replaced Medellin's `100vw` alignment calculation with one based on the panel width. The existing text, translation bindings, IDs, links, and JSON-LD match commit `d59a67f`.

Built the static CSS and ran `/workspaces/brasaland-check/verify-phase3-second-half.cjs` in headed Chromium: 22 ES/EN scenarios at widths 320–1920 px, including 1575 px, plus four actual 15 px scrollbar scenarios. All reported zero axe violations and no detected layout, focus, contrast, overflow, or artwork failures. Reviewed full-page screenshots at ES 1575 and EN 320, 768, and 1024 px. The separate focus/contrast suite passed 28 scenarios, 342 focus stops, and 848 measurements. Evidence: `/workspaces/brasaland-check/phase3-second-half/`.

The SEO specification intentionally keeps JSON-LD in Spanish. Verification compares it with the Spanish FAQ in the raw HTML and checks the English FAQ against the SEO specification. No commit made.

### Next steps

- Continue with the separately authorized application-page phase.

---

## Agent infrastructure (Parts 0–4b)

**Goal:** Give AI agents persistent context and rules BEFORE any features are built.

### Delivered

| Part | What was done |
|---|---|
| Part 0 | BRIEFING.md read and validated; repo structure inspected; root READMEs updated from `CONTEXT.md` → `BRIEFING.md` references |
| Part 1 | `memory-bank/` created with 6 files (this index, project brief, tech context, decisions, conventions, progress tracker) |
| Part 2 | `AGENTS.md` created with 6 sections (session start, where code goes, pre-commit workflow, protected paths, memory hygiene, pointers) |
| Part 3 | `.agents/README.md` + 7 rules created (security, structure, website, backoffice, services, data-integrity, accessibility) |
| Part 4b | Implemented 3 skills (update-memory-bank, scaffold-service, bilingual-content-check) and indexed them in `.agents/README.md` |

### Still not built

- No internal backoffice application (`uis/backoffice/`)
- No backend services (`services/`)
- No agents or MCP servers
- No data pipelines, datasets, or evaluations
- No workflows or automations
- No CI/CD, Docker, or deployment config

### Next steps

- Agent infrastructure is complete for its initial milestone.

### Known gaps

- `.gitignore` exists but is empty (0 bytes) — should be populated.
- No root `package.json` or `pyproject.toml` — no workspace runner configured.
- No `docker-compose.yml` for local orchestration.
- `uis/backoffice/` and any `services/*/` subdirectories do not exist yet — only their READMEs and the root README guidance.