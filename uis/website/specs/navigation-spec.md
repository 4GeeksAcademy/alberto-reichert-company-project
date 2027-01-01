# Website Navigation Specification

Shared, bilingual header navigation for the landing page and registration page.

**Last updated:** 2027-01-01

---

## Structure

- The first focusable control is the skip link to the page's main content.
- The header contains the Brasaland home link, one labelled navigation list, and a language switch at the right edge.
- Navigation links point to the landing page sections in page order: history, why Brasaland, locations, Brasa Points, FAQ, and contact. The FAQ link is labeled `Preguntas frecuentes` in Spanish and `FAQ` in English.
- The header is not sticky. All header controls and navigation links have visible focus indicators and a minimum height of 44 pixels.

## Responsive behavior

- At 1024 pixels and wider, show all navigation links in one row at the normal text size, with a 12-pixel gap until 1280 pixels and a 24-pixel gap thereafter.
- Below 1024 pixels, JavaScript reveals a menu button and collapses the links. The button exposes its state with `aria-expanded` and identifies the navigation with `aria-controls`.
- Escape closes the menu and returns focus to its button. Activating a link also closes the menu.
- Without JavaScript, the links remain visible and the menu button remains hidden.

## Language

- The menu, navigation labels, and navigation accessible name are available in Spanish and English.
- The language button displays and names the destination language: `English` in Spanish and `Español` in English. The button carries the destination language's `lang` attribute.