# Zarina Ospanova — Personal Website (TSIS #01, Software Engineering, KBTU)

A four-language (Kazakh / Russian / English + Chinese), responsive personal website built through a documented vibe-coding workflow.

## Live site
- Public URL: https://zarinaospanova.site.je
- Repository: https://github.com/zarinaospanova/personal-website
- Hosting: InfinityFree (free subdomain, free SSL)

## Features
- One-page site: About, Education, Work experience, Courses, Interests & achievements, Projects, Future plans, Contact, Privacy
- Language switcher on every screen (ҚАЗ / РУС / ENG / 中文); choice is kept in `localStorage` and in the `?lang=` URL parameter
- `<html lang>`, page title and meta description change with the language
- Contact form with validation in four languages; opens the visitor's email app (`mailto:`), stores nothing
- Mobile menu, skip link, visible focus, `aria-pressed` language buttons, reduced-motion support
- Custom 404 page, UTF-8 and basic security headers in `.htaccess`

## Structure
```
index.html        page structure (semantic HTML)
css/style.css     all styling (no framework)
js/i18n.js        all text in kk / ru / en / zh  (content)
js/main.js        language switching, form validation, menu, animation (logic)
404.html          error page
.htaccess         UTF-8, 404, HTTPS redirect, security headers (CSP)
assets/           favicon, profile photo (metadata removed)
docs/             Mermaid diagram sources
```

## Run locally
No build step. Open `index.html` in a browser, or run:
```
python3 -m http.server 8000
```
then open http://localhost:8000

## Deploy (InfinityFree)
1. Create an InfinityFree account and a free subdomain.
2. Open File Manager → `htdocs`, upload every file and folder from this repository (keep the structure).
3. Free InfinityFree subdomains are covered by a system-wide SSL certificate; the HTTPS redirect in `.htaccess` is enabled.
4. Open https://zarinaospanova.site.je and run the deployed-site tests.

## Configuration
Edit the two values at the top of `js/main.js`: `CONFIG.email` and `CONFIG.github`.

## AI usage
Built with Claude (Anthropic, Claude Opus 5.5) as the AI coding assistant. Prompts and responses are recorded in `03_AI_Evidence.pdf`.

## License
Code: MIT (see `LICENSE`). Personal text content © 2026 Zarina Ospanova, all rights reserved. No third-party libraries, fonts or images are used.

## Author
Zarina Ospanova — 3rd-year Information Systems student, KBTU (School of Information Technology and Engineering).
GitHub: zarinaospanova · Email: za_ospanova@kbtu.kz
