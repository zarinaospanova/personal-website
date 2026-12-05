# AGENTS.md — instructions for AI coding agents

## Scope
Static personal website for Zarina Ospanova (KBTU, Information Systems, 3rd year).
Only HTML, CSS and vanilla JavaScript. No frameworks, no build step, no backend, no database, no login.

## Files
- `index.html` — structure only. Text elements carry `data-i18n="key"`; aria-labels use `data-i18n-aria="key"`.
- `js/i18n.js` — ALL visible text, in `kk`, `ru`, `en`, `zh`. Every language must have the same keys.
- `js/main.js` — language switching, form validation, menu, reveal animation. Settings in `CONFIG`.
- `css/style.css` — styling; colours are CSS variables in `:root`.

## Commands
- Local preview: `python3 -m http.server 8000`
- Deploy: upload all files to InfinityFree `htdocs` via File Manager or FTP.

## Conventions
- Never put visible text directly in HTML or JS logic; add a key to all three languages in `i18n.js`.
- Insert dynamic text with `textContent`, never `innerHTML`.
- Keep semantic elements (`header`, `nav`, `main`, `section`, `footer`), labels on every input, alt text on every image.
- Respect `prefers-reduced-motion`. Wrap `localStorage` access in try/catch.
- Do not add tracking, cookies, external CDNs or personal data (phone, address, grades, documents).
- Do not invent achievements or facts. Content comes only from the owner.

## Acceptance criteria (summary)
- AC-01 Language switch on every screen changes all text, `<html lang>` and `<title>`.
- AC-02 Chosen language persists after reload and via `?lang=`.
- AC-03 Layout works at 360 px, 768 px and 1280 px widths without horizontal scrolling.
- AC-04 Mobile menu opens/closes and is keyboard accessible (Esc closes).
- AC-05 Form shows translated errors for empty name, invalid email, message < 10 characters.
- AC-06 Valid form opens a `mailto:` link; nothing is stored or sent to a server.
- AC-07 Kazakh letters (ә ғ қ ң ө ұ ү һ і) display correctly on the deployed HTTPS site.
- AC-08 Unknown URL shows the 404 page.
