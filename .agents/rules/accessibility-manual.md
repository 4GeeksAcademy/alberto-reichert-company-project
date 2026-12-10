---
name: "accessibility-manual"
description: "Rules for building accessible UIs. Covers WCAG AA, ARIA, keyboard navigation, and screen reader support."
applicationType: "manual"
globs: []
alwaysExecute: false
---

# accessibility-manual

## Objective

Ensure all user interfaces meet WCAG 2.1 AA standards.

## Rules

1. **Semantic HTML.** Use `<nav>`, `<main>`, `<aside>`, `<button>`, `<label>` elements instead of generic `<div>` tags. ARIA roles are a supplement, not a replacement.
2. **Keyboard navigation.** Every interactive element must be reachable and operable via keyboard (Tab, Enter, Space, arrow keys). No keyboard traps.
3. **Focus indicators.** Never remove `:focus` outlines without providing a custom focus style that meets 3:1 contrast ratio against the background.
4. **Colour contrast.** Text must meet WCAG AA: 4.5:1 for normal text, 3:1 for large text (18px+ bold or 24px+ regular). Do not rely on colour alone to convey information.
5. **Screen reader support.** Use `aria-label` or `aria-labelledby` for icon-only buttons. Use `aria-live` regions for dynamic content updates. Provide `alt` text for every image.
6. **Form labels.** Every `<input>`, `<select>`, and `<textarea>` must have a visible `<label>` element or an `aria-label`.
7. **Language attribute.** The `<html>` element must have a `lang` attribute matching the page content (`es` or `en`).