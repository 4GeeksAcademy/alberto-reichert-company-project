# Brasaland Website

A bilingual (Spanish/English) public website with a landing page and Brasa Points registration form.

**Last updated:** 2026-12-18

## Stack

- Semantic HTML5
- Tailwind CSS v4 via the Play CDN
- Plain JavaScript; no framework or build step

## Files

- `index.html` — landing page
- `application.html` — Brasa Points registration form
- `i18n.js` — Spanish/English translations and language switching
- `validation.js` — client-side form validation
- `assets/` — website images and other static assets
- `specs/form-spec.md` — form field and validation specification

The form fields are a team design decision: [`BRIEFING.md`](../../BRIEFING.md) defines no registration form fields. See the [form specification](specs/form-spec.md).

## Run the website

From the repository root, run:

```bash
npx --yes http-server uis/website -p 8080 -c-1
```

Open `http://localhost:8080` for the landing page or `http://localhost:8080/application.html` for the registration form.

### Open in GitHub Codespaces

1. Run the command above in a Codespaces terminal.
2. Open the **Ports** tab in the VS Code panel.
3. Find port **8080**. Use its context menu or visibility control to set **Port Visibility** to **Public**.
4. Open the forwarded address shown for port 8080. The landing page is at the root URL; add `/application.html` for the form.

## Known limits

- The form is front-end only; no data is sent or saved to a backend.
- The Tailwind Play CDN is intended for development only, not production deployment.
- Spanish and English share one URL; the selected language is handled in the browser rather than by separate localized routes.
