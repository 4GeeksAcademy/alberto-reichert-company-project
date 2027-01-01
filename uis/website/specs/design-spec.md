# Brasaland Website Visual Design Specification

Implementation specification for the approved redesign reference at [`design-reference.html`](design-reference.html). The reference controls visual direction only; the existing bilingual site's copy, structure contracts, and behavior remain authoritative.

**Last updated:** 2027-01-01  
**Status:** Phase 2 implementation authorized; later phases remain out of scope.

---

## 1. Scope and source of truth

- Apply this specification to `index.html` and `application.html`.
- The approved reference supplies the look: charcoal hero/header, orange story band, illustrated promise cards, illustrated locations, Brasa Points feature, cream FAQ, and dark footer.
- `design-reference.html` is a design-only artifact and must never be linked from the website or included in site navigation.
- Preserve all existing Spanish and English content, every current `data-i18n` key, section IDs, `data-i18n-attr` keys, metadata, JSON-LD, form fields, and interaction behavior. Do not substitute reference wording where it differs from current site copy. Existing site copy wins.
- Preserve the currently approved navigation contract in [`navigation-spec.md`](navigation-spec.md), form contract in [`form-spec.md`](form-spec.md), and SEO contract in [`seo-spec.md`](seo-spec.md), subject to this visual spec's palette and typography.
- The palette below **replaces the palette in `form-spec.md`** for visual design, including `application.html`. This does not change field or validation rules.
- Public copy remains limited to approved public-safe facts; do not add unapproved company details.

## 2. Colors and roles

Use only the following named palette colors for the corresponding roles. Do not repurpose green or teal outside their explicitly permitted areas.

| Name | Hex | Allowed role |
|---|---|---|
| Charcoal | `#1C1512` | Header, hero, footer, and text on light backgrounds or orange; main body text on cream; dark details in artwork. |
| Cream | `#FFF3DF` | Light section backgrounds; text on charcoal or green; light header/hero/footer foreground. |
| Orange | `#F26A1B` | Brand color; primary button fill with charcoal text; the “Our story” band with charcoal text; flame/brand accents. |
| Gold | `#FFB627` | Small highlights on dark backgrounds, including hero eyebrow and footer emphasis. Do not use as text on cream. |
| Rust | `#9C3410` | FAQ question text on cream. |
| Green | `#0E4A35` | Only the Medellín location panel and Brasa Points section. No green elsewhere, including form success styling. |
| Teal | `#0F6B66` | Only the Miami sea/water in its illustration. Never use teal as text or a general UI color. |

**Forbidden:** cream text on orange and orange text on cream. Both combinations fail AA for normal and large text. Do not use orange navigation text on cream, orange buttons with cream labels, or cream copy on the orange story band. Primary button label and story-band text are charcoal. The Miami sea is an illustration color, not a text surface; put any copy over the Miami panel's orange/gold/cream sky or a separate charcoal/cream text-safe area, never over teal water.

### WCAG contrast calculation

Ratios were calculated with a Node.js script using the WCAG 2.1 relative-luminance formula (sRGB linearization at `0.04045`; luminance weights `0.2126 / 0.7152 / 0.0722`; `(lighter + 0.05) / (darker + 0.05)`). Rounded to two decimals. The table reads **text color as the row, background color as the column**. Identical-color ratios are included for completeness but are not usable text pairs.

| Text \\ background | Charcoal | Cream | Orange | Gold | Rust | Green | Teal |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Charcoal** | 1.00 | 16.42 | 5.88 | 10.27 | 2.50 | 1.76 | 2.84 |
| **Cream** | 16.42 | 1.00 | 2.79 | 1.60 | 6.57 | 9.34 | 5.77 |
| **Orange** | 5.88 | 2.79 | 1.00 | 1.75 | 2.35 | 3.34 | 2.07 |
| **Gold** | 10.27 | 1.60 | 1.75 | 1.00 | 4.11 | 5.84 | 3.61 |
| **Rust** | 2.50 | 6.57 | 2.35 | 4.11 | 1.00 | 1.42 | 1.14 |
| **Green** | 1.76 | 9.34 | 3.34 | 5.84 | 1.42 | 1.00 | 1.62 |
| **Teal** | 2.84 | 5.77 | 2.07 | 3.61 | 1.14 | 1.62 | 1.00 |

**Required production pairings and thresholds**

| Text / control foreground | Background | Ratio | Pass requirement |
|---|---|---:|---|
| Cream | Charcoal header, hero, footer | 16.42:1 | Normal text ≥4.5:1 — pass |
| Gold | Charcoal highlights | 10.27:1 | Normal text ≥4.5:1 — pass |
| Charcoal | Cream section/card/form surfaces | 16.42:1 | Normal text ≥4.5:1 — pass |
| Rust | Cream FAQ questions | 6.57:1 | Normal text ≥4.5:1 — pass |
| Charcoal | Orange story band / orange CTA | 5.88:1 | Normal text ≥4.5:1 — pass |
| Cream | Green Medellín / Brasa Points | 9.34:1 | Normal text ≥4.5:1 — pass |
| Charcoal | Teal sea | 2.84:1 | Fails even large-text 3:1; do not place text here |
| Cream | Orange | 2.79:1 | Prohibited; fails large-text 3:1 |
| Orange | Cream | 2.79:1 | Prohibited; fails large-text 3:1 |

Normal text, including labels and body copy, must reach **4.5:1**. Large text (at least 24 CSS px regular or 18.66 CSS px bold) and meaningful graphical control boundaries/focus indicators must reach **3:1** against adjacent color. Check final rendered colors, including hover, focus, validation, SVG text, and gradients; a passing solid-color calculation does not excuse a gradient area that fails. Use charcoal on orange for primary button text, charcoal on cream for text input labels, rust on cream for FAQ questions, and cream on charcoal/green for dark panels.

**Focus outline rule (evaluate the surface outside the outline, not the control's fill):** Because the focus outline has an offset, choose its color from the surrounding surface. A control surrounded by **charcoal or green** uses a **gold** outline, including the orange hero button and the cream language control in the dark header. A control surrounded by an **orange or gold** surface uses a **charcoal** outline. A control surrounded by **white or another light surface** uses a **charcoal or rust** outline. Every outline must reach at least **3:1** against the actual adjacent surface; inspect the rendered location when the surrounding surface is a gradient or illustration. Error/success affordances must be recolored to accessible palette pairings without changing validation rules; do not use green for form status.

## 3. Typography and local fonts

- Headings: **Big Shoulders Display 800**.
- All other UI text: **Figtree 400 / 600 / 700**. Use 400 body, 600 navigation/labels, 700 emphasis and CTA.
- Store WOFF2 font files in the project under `uis/website/assets/fonts/`; include the respective SIL Open Font License text/license files alongside the font assets. Confirm source, exact family, weights, and license before adding files. Declare local `@font-face` sources and `font-display: swap`.
- No runtime request to Google Fonts or another font CDN. Retain system sans-serif fallback while local fonts load.
- Section headings use Big Shoulders Display and tight display leading; readable body copy stays Figtree with comfortable leading. Do not let font loading cause content to be initially hidden or cause horizontal overflow.

| Role | Phone (375 px) | Desktop (≥1024 px) |
|---|---:|---:|
| Hero h1 | 52 px (may step down to 48 px only when needed to avoid overflow) | clamp 64–96 px; target 96 px at 1280 |
| Page section h2 | 40 px | 56 px; feature headings may scale to 64–104 px |
| Card/location h3 | 30–34 px | 34–36 px |
| Large story metrics | 64 px | clamp 80–128 px |
| Lead / intro | 18 px | 20–21 px |
| Body | 16 px | 18 px |
| Navigation, labels, FAQ questions | 16–18 px | 16–21 px |
| Small/footer text | 14–15 px | 15–16 px |

At 768 px use the phone/tablet range: hero h1 52–64 px, h2 44–48 px, body 17–18 px, and metrics 64–88 px. These are design targets; wrapping, not clipping or horizontal scrolling, is the priority for long English/Spanish strings.

## 4. Sections and responsive composition

The width descriptions below are viewport widths. Keep a centered content maximum of approximately 1200 px, reference-like 24 px gutters at tablet/desktop, and comfortable mobile gutters (20–24 px). Use the existing site IDs listed here; do not change IDs to the reference's different IDs. The desktop/tablet details adapt the reference's layout; at 375 and 768, follow its narrow-screen stacking behavior while retaining current site navigation behavior.

| Existing section / reference counterpart | Background and text | Drawing | Layout at 375 px | Layout at 768 px | Layout at 1024 px | Layout at 1280 px | Change from today's site |
|---|---|---|---|---|---|---|---|
| Header (shared; no section ID) | Charcoal background; cream brand/nav/language text; gold flame mark and focus on dark; language control may be cream with charcoal label. | Small two-tone flame SVG from reference header. | Compact single row with brand, menu control and language control; nav collapsed through existing JS behavior. | Same collapsed-navigation behavior as today (<1024). | Full nav row at the existing 1024 px breakpoint; fit labels without clipping. | Full single row with reference-like spacing. | Change light header to dark and use display brand mark/type. Preserve existing nav labels/targets and accessibility behavior rather than reference's separate wording/anchors. |
| Hero `#inicio` (reference `#top`) | Charcoal background; cream body/heading; gold eyebrow; charcoal-on-orange CTA. | Large flame/grill/coals SVG from reference; keep its viewBox/art intact or faithfully extract to an SVG asset. | Copy first, then art in a dedicated visible block about 300–340 px tall; avoid art covering copy. | Copy above or beside art only if columns remain readable; otherwise stacked; art remains visible and never hidden initially. | Two-column/overlaid composition with copy left and art anchored to lower/right region. | Reference-like wide dark hero, copy left and large layered art right/lower, about 680 px visual height. | Move from light hero and small flame icon illustration to dramatic charcoal illustrated hero; preserve current h1, supporting paragraph, CTA destination and accessible image name. Never use reference hero copy in place of current copy. |
| History `#historia` (reference `#story`) | Orange band; all text charcoal. | No illustration; three large statistic figures are typographic. | Stacked text followed by a three-column metric row if labels/figures remain legible; may wrap to two rows only if necessary. | Copy first, followed by all three metrics in one row. | Two-column: copy and metric group aligned vertically. | Reference-like two-column band, generous horizontal space and three metrics. | Replace current plain white history block with orange story band and add the three statistics. Keep the existing history and leadership text verbatim in ES/EN. |
| Why Brasaland `#por-que` (reference `#why`) | Cream background; charcoal headings/body. | Three inline SVG illustrations from reference: identical burgers; warm open restaurant door; spatula over grill/fire. The burger illustration contains the proper-name labels “Medellín” and “Miami”; use inline SVG so its text uses local fonts. | Section title, then three vertically stacked article cards/illustrations, copy follows each drawing. | Three equal columns; never use a 2+1 grid. Keep the artwork and text legible within each column. | Three balanced columns. | Three equal columns, large illustration area above each short title and existing copy. | Replace today's text-only stone cards with illustrated cream-background promises. Preserve current three promise titles/copy and burger-consistency sentence; keep that sentence following the cards. |
| Locations `#ubicaciones` (reference `#locations`) | Two panels: Medellín uses green `#0E4A35`; Miami panel uses warm orange/gold/cream sky and teal only for sea. Text on Medellín green is cream; Miami text is charcoal over a safe non-teal area. Medellín and Miami remain proper names in both languages. | Medellín hills/city at dusk SVG; Miami sun, shore/sea and optional palm SVG from reference. | Stack panels. Medellín panel first; Miami second. Each panel at least about 500–620 px high so location remains legible over art. | Stack panels as reference does at ≤960; maintain clear distinct panels and sufficient height. | Full-bleed, edge-to-edge panels, each exactly half the viewport width; no outer frame or page gutter around the pair. | Full-bleed, edge-to-edge panels, each exactly half the viewport width; no outer frame or page gutter around the pair; include full landscape/palm details. | Replace two neutral cards with full-bleed illustrated location panels, dark overall framing and distinct green/teal permitted accents. Keep existing location copy and proper names. |
| Brasa Points `#brasa-points` (reference `#points`) | Green background only in this feature; cream heading/body; orange CTA with charcoal text. | Brasa Points membership card drawing is inline SVG in the HTML so its text uses local fonts. “Brasa Points” is a proper name and is not translated. | Stack copy/CTA then card illustration, scaled to container; no horizontal clipping. | Two columns if both remain comfortably legible; otherwise stack. | Two-column with copy/CTA left and card art right. | Spacious two-column feature with large display heading and full-size card art. | Change current charcoal loyalty band to green, add reference card art, and preserve current loyalty copy and CTA destination. |
| FAQ `#preguntas-frecuentes` (reference `#faq`) | Cream background; charcoal section heading and answers; rust questions. | None. | One column: heading then five question/answer blocks in page order. | Heading then five question/answer blocks in a readable grid; do not break question/answer groups. | Three columns by two rows: heading in the first cell and the five Q&A groups in the remaining cells. | Three columns by two rows: heading in the first cell and the five Q&A groups in the remaining cells, as in the reference. | Move from white single-column FAQ to cream editorial grid and rust question color. Preserve all five current ES/EN questions/answers exactly and in same order. |
| Contact/footer `#contacto` and footer (reference `#contact`) | Charcoal background; cream copy; gold emphasis for location names/short highlights. | No extra drawing required; optional small flame mark only. | Stack contact headline, two location details, copyright/brand and footer links. | Content can wrap in flex rows; maintain clear spacing and readable order. | Balanced heading and location details with footer navigation grouped. | Spacious dark close-out with large display headline, paired location details and compact copyright/footer links. | Replace today's light contact band + separate dark utility footer with a unified reference-like dark contact/footer region, without removing current contact text or current footer/nav content. |
| Application page `application.html` | Same dark header/footer and palette/type system. Main/form surfaces cream with charcoal text; orange CTA uses charcoal text; validation states use accessible palette colors without green status color. | No new illustration required; use existing logo/flame asset if desired. | Existing single-column fieldset flow and actions remain; inputs full-width. | Two-column field grids remain where already specified; groups remain intact. | Same form structure with centered max-width form and two-column field grids. | Same, with comfortable whitespace and max-width form. | Apply new color, type, shared header/footer and focus styling only. Keep form content, names/IDs, validation, submit/reset behavior and localized messages. |

### Reference drawing implementation

The hero flame/grill, open restaurant door, spatula/grill, Medellín landscape, and Miami coast become local SVG files or inline SVG faithfully derived from `design-reference.html`; do not embed the reference HTML itself or introduce remote images. The burger comparison drawing (including its Medellín/Miami labels) and Brasa Points card drawing (including “Brasa Points”) must be **inline SVG in the HTML**, so SVG text inherits the locally hosted fonts. Treat “Medellín,” “Miami,” and “Brasa Points” as proper names and do not translate them. Drawings without text may be local SVG files. Preserve scalable viewBoxes, responsive sizing, and labels. Decorative artwork uses `aria-hidden="true"`/no redundant accessible name; informative drawings have a concise accessible name and must not repeat the adjacent paragraph verbatim. Any other SVG text, if retained, must follow the proper-name/copy rules and pass contrast. Gradients and small incidental artwork colors are visual illustration detail, not new interface palette roles; do not place text over them unless measured to pass. Keep `uis/website/assets/brasa-illustration.svg`; it is the existing favicon and must not be removed or repurposed.

## 5. What stays unchanged

### Copy, keys, IDs, metadata, structured data

- Keep current ES and EN user-visible strings in `i18n.js`, including page copy, CTA labels, navigation labels, form hints/options, validation text, title/description/OG/Twitter text, and success/error copy, except for content explicitly removed by approved changes.
- Keep current translation keys and `data-i18n` / `data-i18n-attr` bindings, except for keys belonging to explicitly removed content. New metric labels may add keys; do not rename or remove remaining keys.
- Keep the existing landing-page section IDs exactly: `inicio`, `historia`, `por-que`, `ubicaciones`, `brasa-points`, `preguntas-frecuentes`, and `contacto`; keep `contenido` as the main-content target. Keep current form element IDs/names and existing JSON-LD script IDs.
- Keep all current metadata values and JSON-LD byte-for-byte unchanged, including the complete `@graph`, organization facts, relative `@id`s, FAQ questions and answers, and breadcrumb. Visual implementation must not alter SEO metadata or schema.
- The reference uses alternative sample wording and different IDs. Do not copy its wording over site copy; do not change current site copy to fit its layout. Reflow the existing words as needed.

### New statistic labels only

The reference introduces `2008`, `14`, and `2` as story metrics. The values are supported by existing public-site facts. Add bilingual labels, with appropriate existing facts/copy nearby:

| Metric | ES label | EN label | Suggested new i18n key |
|---|---|---|---|
| 2008 | Año de fundación | Year founded | `home.statFoundedLabel` |
| 14 | Restaurantes | Restaurants | `home.statRestaurantsLabel` |
| 2 | Países | Countries | `home.statCountriesLabel` |

Use semantic description-list markup so each number is associated with its label. Do not add further factual claims or alter the existing history paragraph. The labels are the only proposed new visible copy unless an accessible SVG label is needed; any new accessible name must also have ES and EN values.

### Navigation, language switch, skip link

- Retain the current skip link as first focusable control and its `#contenido` destination.
- Retain current shared header navigation labels, order, destinations, responsive 1024 px breakpoint, non-sticky behavior, and 44 px minimum interactive target heights.
- Retain current JS mobile menu behavior: menu toggle and `aria-expanded`/`aria-controls`, Escape closes and returns focus to the button, activating a link closes the menu, and links stay visible if JavaScript is unavailable (menu button hidden absent JS).
- Retain language switch labels and destination `lang`; ES/EN selection persists via current `localStorage` key `brasaland-language`, falls back safely if storage is unavailable, updates document language/title/translated attributes, and dispatches the current language-change event.
- Preserve visible keyboard focus and accessible names. Recolor focus rings to pass contrast against their actual adjacent background, as specified above.

### Form and application page

- Keep `validation.js` validation logic, fields, `name`/`id`, rules, fieldsets, HTML constraints, bilingual messages, live error summary/status behavior, reset cleanup, and the no-backend notice. Do not change form behavior to match artwork or a reference sample.
- Preserve input-label associations, hints, `aria-describedby`, error/status roles, keyboard operation, and current native date-input handling.
- Retheme validation visuals to the new palette while retaining the existing classes/state transitions' semantics: errors must be distinguishable without relying on color alone and use an AA-passing foreground/border; success must not introduce green outside the allowed sections. If this requires updating the styling hooks in `validation.js`, preserve its validation functions and event behavior exactly.
- `application.html` receives the same fonts, charcoal header/footer, cream/charcoal form surfaces, orange/charcoal CTA, focus treatment and control styling. Do not add the reference page's contact/loyalty layout in place of the form.

## 6. Motion and reduced motion

- Motion is optional and restrained. Any transition/animation may change **transform and opacity only**; do not animate layout, dimensions, colors, shadows, filters, or SVG path geometry.
- Put all motion declarations and animation-triggering rules inside `@media (prefers-reduced-motion: no-preference)`. Outside that query, content is static and immediately available.
- The hero `h1` and hero illustration are never initially hidden, never start with zero opacity, and never depend on animation/JS to become visible. Prefer no entrance animation for either.
- Do not conceal content in anticipation of scroll/reveal scripts. No motion is required for acceptance; remove it if it complicates accessibility or visual stability.

## 7. Tailwind v4 CLI build proposal (do not install or implement yet)

Replace the Tailwind Play CDN with a local, reproducible Tailwind v4 CLI build. The current repo has no root package manifest; keep this small static site's build setup local to `uis/website/` unless a repository-level package decision is separately approved. The CSS entry point must use `@import "tailwindcss" source(none);` and explicit `@source` directives for only `index.html`, `application.html`, and the site's JavaScript files (`i18n.js`, `nav.js`, `validation.js`). Do not scan `specs/` or any other documentation/reference files.

**Proposed files (future implementation only):**

- `uis/website/package.json` — pinned compatible `tailwindcss` v4 and `@tailwindcss/cli` development dependencies plus `build` and optional `watch` scripts.
- `uis/website/package-lock.json` — reproducible dependency lockfile.
- `uis/website/src.css` — start with `@import "tailwindcss" source(none);`, followed by explicit `@source "./index.html";`, `@source "./application.html";`, `@source "./i18n.js";`, `@source "./nav.js";`, and `@source "./validation.js";`. Do not add any `@source` for `specs/`. Add local font-face declarations and small project-specific CSS (motion media query, font tokens and styles not expressible with utilities). Use Tailwind v4 syntax; no `tailwind.config.js` unless a documented v4 requirement arises.
- Repository `.gitignore` — ensure it includes `node_modules/` so dependencies are never tracked; inspect and update it during the build-migration phase if needed.
- `uis/website/assets/site.css` — compiled, minified static output referenced by both HTML pages. Commit this generated file because the site is served as static files and should work without a build at runtime.
- Local font WOFF2 and SIL OFL license files in `uis/website/assets/fonts/` as described above.
- Update `index.html` and `application.html` to link `assets/site.css` instead of loading the Play CDN; retain `i18n.js`, `nav.js` and `validation.js`.
- Update `uis/website/README.md` run steps only when implementation is approved and complete.

**Proposed commands from repository root (after approval/install):**

```sh
npm --prefix uis/website install --save-dev tailwindcss @tailwindcss/cli
npm --prefix uis/website run build
npm --prefix uis/website run watch
```

The package scripts should map to:

```sh
npx @tailwindcss/cli -i ./src.css -o ./assets/site.css --minify
npx @tailwindcss/cli -i ./src.css -o ./assets/site.css --watch
```

Run the CLI with `uis/website/` as its working directory via npm scripts. Commit `package.json`, `package-lock.json`, `src.css`, compiled `assets/site.css`, font files/licenses, approved HTML/JS/README updates, and `.gitignore` if changed. Do **not** commit `node_modules/`. Static run remains `npx --yes http-server uis/website -p 8080 -c-1` after the build; document `npm ci --prefix uis/website` and `npm run build --prefix uis/website` as the one-time/install-or-change prerequisite. For iterative styling, document `npm run watch --prefix uis/website` in a second terminal. Do not install dependencies, remove the CDN, create these files, or change run instructions as part of this specification-only task.

## 8. Implementation phases and pass/fail acceptance criteria

Run acceptance checks at **375, 768, 1024 and 1280 CSS px** on both `index.html` and `application.html`, in Spanish and English, unless a phase criterion is narrower. Test keyboard-only, automated accessibility with axe, and a parsed before/after JSON-LD comparison. Test tooling and its dependencies/scripts live at `/workspaces/brasaland-check`, outside this repository; do not add test tooling to this repo. A failure blocks progression to the next phase. After each phase passes, make exactly one commit for that phase; do not combine multiple phases in one commit.

| Phase | Scope | Pass criteria (all required) |
|---|---|---|
| 1. Tailwind CLI build, no visual change | Add the local v4 CLI build while preserving the current appearance and behavior; ensure root `.gitignore` contains `node_modules/`. | Build completes from a clean install using the lockfile; `src.css` uses `@import "tailwindcss" source(none);` and scans only both page HTML files plus the site's `.js` files (not `specs/`); both static HTML pages load generated CSS with no CDN dependency; `.gitignore` excludes `node_modules/`; no console/build errors; screenshots at all four widths and both languages show no unintended visual change from baseline (pixel-diff review with documented tolerance only for rendering noise); zero horizontal overflow at all four widths; axe reports **0 violations** on both pages; navigation/form still work; JSON-LD is unchanged byte-for-byte. Commit this phase separately after it passes. |
| 2. Fonts, colors, header and hero | **Current authorized scope:** local licensed fonts, palette, shared header, hero, and needed focus corrections on both pages. Do not implement Phase 3 sections or redesign the application form. | Correct font files/weights and OFL license are local; `font-display: swap`; no Google Fonts/network font requests; specified computed colors and sizes are used; all implemented text/control pairings meet 4.5:1 or applicable 3:1 threshold, with no cream-on-orange/orange-on-cream. Evaluate focus outlines against the rendered surface outside the outline (including offset): charcoal/green → gold; orange/gold → charcoal; white/light → charcoal or rust. Use a real browser to Tab both pages in Spanish and English at 375 and 1280 px, including skip link and open mobile menu; record outline color, adjacent surface, and contrast for every ring, all ≥3:1. Measure header/hero text at rest and hover (normal text ≥4.5:1, large text/control boundaries ≥3:1). Hero and header stay responsive; h1/art never start hidden; no overflow at four widths; axe **0 violations**; skip/menu/language behavior unchanged; JSON-LD unchanged. Commit this phase separately only when explicitly requested. |
| 3. Remaining landing-page sections | Implement story metrics, why cards/art, locations, Brasa Points, FAQ, and contact/footer. | All existing section IDs, copy, i18n keys, and destinations remain; only approved bilingual metric labels (and necessary accessible SVG names) are added; drawings follow the inline/local SVG rules above; locations are full-bleed at desktop widths; green appears only in Medellín and Brasa Points, teal only in Miami sea; no overflow at four widths; all specified contrast thresholds pass; axe **0 violations**; language/nav behavior unchanged; JSON-LD unchanged. Commit this phase separately after it passes. |
| 4. `application.html` | Apply shared visual system to registration page and recolor status visuals. | All existing form fields, IDs/names, labels, constraints, rules, messages, error/reset/success behavior, and semantic associations pass existing regression checks; the page uses local fonts and the approved palette without forbidden pairs or unauthorized green/teal; no overflow at four widths in ES/EN; axe **0 violations**; shared header/footer behaviors work; JSON-LD unchanged. Commit this phase separately after it passes. |
| 5. Final checks | Cross-page verification and run/build documentation. | Clean lockfile install and production build succeed; static server instructions work as documented; no font CDN/Play CDN requests; all four widths, ES/EN, keyboard/focus, menu, language persistence, validation, and reset checks pass; no horizontal overflow; axe **0 violations** on both pages; JSON-LD matches the approved baseline exactly; review confirms no unintended text, key, ID, metadata, or schema changes. Commit this phase separately after it passes. |

**Global fail conditions:** any axe violation; any horizontal page overflow at a tested width; any contrast violation in actual foreground/background rendering; a changed or missing current string/key/section ID/metadata/JSON-LD; broken language/menu/skip/form behavior; remotely fetched font; missing font license; or unexpected visual change in Phase 1.

## 9. Approval boundary

The current authorization is limited to **Phase 2** and the requested correction of focus colors/measurements in this specification. Phase 3 sections, a redesign of `application.html` or its form, and unrelated website or infrastructure changes are not authorized. This design document describes later phases as future design intent only; it does not authorize their implementation. Do not commit unless explicitly requested.
