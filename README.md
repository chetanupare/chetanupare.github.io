# Chetan Upare — personal website

Plain static site served by GitHub Pages at <https://chetanupare.github.io/>.
No build step: edit the HTML/CSS, push to `main`.

Design: "The Credited Ledger" (per PORTFOLIO_DESIGN_RESEARCH.md by Haisely,
2026-12-14) — warm editorial proof-index. Fraunces + Inter + JetBrains Mono,
self-hosted variable woff2 in `fonts/` (latin subset, `font-display: swap`).

- `index.html` — home: hero proof strip, credited-ledger (10 merged PRs),
  featured projects, WordPress.org, in-review (labelled, never counted),
  writing, profiles
- `about.html` — About page with the same facts used everywhere
- `person-schema.json` — copy of the Person (schema.org JSON-LD) embedded in both
  pages; its `sameAs` list ties together GitHub, LinkedIn, WordPress.org, DEV,
  ORCID and about.me
- `style.css` — all styling; light/dark via `prefers-color-scheme` + toggle (`app.js`)
- `app.js` — theme toggle (localStorage), Pune clock, hero counter, scroll reveals
- `og-cover.png` — 1200x630 Open Graph image
- `llms.txt` — plain-text identity summary for AI search

Facts used on every page: Chetan Upare, Senior Software Engineer at NeoSOFT,
Pune, Maharashtra, India; WordPress and WooCommerce backends, headless APIs,
performance and security. No email is published on this site.
