# CLAUDE.md

Personal data science / academic portfolio for Daniel (engineering physicist), served at
https://danielipia.github.io via GitHub Pages.

## Stack: plain HTML + CSS, no build step

This is deliberately a hand-written static site. **There is no build, no bundler, no
package.json, and no JS framework.** Files in the repo are exactly the files GitHub Pages
serves. Do not introduce Node, npm, Jekyll, Quarto, Tailwind, React, or a static site
generator without the owner asking for it — none of those toolchains are installed on this
machine (no `node`, `npm`, `ruby`, or `quarto`; Python 3.10 and git are available).

Consequences to work within:

- Shared layout (nav, footer) is **duplicated per page**, not templated. When changing the
  nav or footer, update every page — including the Spanish mirror — in the same change.
- JavaScript is optional and must stay vanilla, inline or in a single small file. The site
  must be fully readable and navigable with JS disabled.
- No external fonts, analytics, trackers, or CDN dependencies. Everything is self-hosted.

## Site structure

```
/
  index.html          Home / about + bio          (EN)
  publications.html   Papers, preprints, posters  (EN)
  projects.html       Data science work           (EN)
  cv.html             CV + contact links          (EN)
  es/
    index.html        Spanish mirror of each page
    publications.html
    projects.html
    cv.html
  assets/
    style.css         Single shared stylesheet
    cv.pdf            Downloadable CV (EN)
    cv-es.pdf         Downloadable CV (ES)
    img/              Photos, figures, project thumbnails
  README.md
  CLAUDE.md
```

Note: the stylesheet lives at `assets/style.css`. Root pages link it as `assets/style.css`,
pages under `es/` as `../assets/style.css`. If it ever moves, all eight pages' `<link
rel="stylesheet">` must be updated in the same change.

Placeholder content is marked with `class="todo"` on the element. `grep -rn 'class="todo"' .`
lists everything still to be written; the `.todo` style is only there to make gaps obvious
while drafting, so remove the class along with the placeholder text.

### The four sections

- **About / bio** (`index.html`) — short intro, photo, research interests, affiliation.
- **Publications** (`publications.html`) — reverse-chronological. Each entry: authors (own
  name in bold or `<strong>`), year, title, venue, then links (DOI, PDF, code, poster).
  Mark preprints and under-review items explicitly; never imply something is published when
  it is not.
- **Projects** (`projects.html`) — repos, notebooks, dashboards, write-ups. Each entry:
  title, one-or-two-line description, tools used, links to repo/live demo/write-up.
- **CV + contact** (`cv.html`) — link to the PDF, plus email, GitHub, LinkedIn, ORCID,
  Google Scholar. Keep the PDF and the on-page summary in step.

## Bilingual rule (EN / ES)

Every English page has a Spanish counterpart at the same filename under `es/`, and vice
versa. **Content changes are never one-sided:** adding a publication, project, or section to
an English page means adding it to the Spanish page in the same change, and the reverse.
If the Spanish copy genuinely cannot be written yet, say so explicitly rather than silently
leaving the mirror stale.

- Set `<html lang="en">` / `<html lang="es">` correctly on every page.
- Each page carries a language switch linking to its own counterpart (not just the home
  page), with `hreflang` and `lang` on the link.
- Paths: root pages use `assets/...` and `es/...`; pages under `es/` use `../assets/...`
  and `../...`. Getting this wrong is the most common breakage here — check relative paths
  after every move.
- Translate content, not structure. Both language trees keep the same page set, headings,
  and ordering so they stay diffable.

## Conventions

**HTML**

- Semantic elements: `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`, real heading
  hierarchy (one `<h1>` per page, no skipped levels). Lists of publications and projects are
  `<ul>`/`<ol>`, not stacks of `<div>`s.
- Keep the existing head boilerplate on every page: `charset`, `viewport`, a descriptive
  `<title>` of the form `Daniel | <section>`, and the stylesheet link. Add a
  `<meta name="description">` per page.
- Hand-written and readable: 2-space indent, lowercase tags and attributes, double-quoted
  attribute values. No minification.

**CSS**

- One stylesheet for the whole site. Keep it small and legible; no preprocessor.
- Keep `color-scheme: light dark` and the system-font stack already in place — the site
  respects the reader's light/dark preference and loads no web fonts.
- Use CSS custom properties on `:root` for colors and spacing instead of repeating literals.
- Mobile-first; the existing `max-width: 42rem` measure for body text is intentional and
  should be preserved for prose. Verify changes at narrow widths.

**Accessibility and performance**

- Every image needs meaningful `alt` (empty `alt=""` only for purely decorative images).
- Link text must make sense out of context — avoid "click here" / "aquí".
- Maintain adequate contrast in **both** light and dark mode; check both before calling a
  style change done.
- Compress images before committing; prefer SVG for diagrams. Keep total page weight small.

**Content tone**

- Factual and verifiable. Do not invent publications, affiliations, degrees, awards,
  metrics, or project outcomes — if a detail is unknown, leave a clearly marked placeholder
  and ask, rather than filling it in plausibly. This is a professional/academic record.

## Local preview

No build step, so just serve the directory:

```
python -m http.server 8000
```

Then open http://localhost:8000 (and http://localhost:8000/es/). Use a server rather than
opening files directly so that root-relative paths and directory links (`es/` → its
`index.html`) behave as they will in production.

## Deployment

GitHub Pages serves this repo directly — **pushing to the default branch publishes the
site**, with no review step in between. Treat every push as going live:

- Only commit or push when the owner asks.
- Check both language trees and all four pages before a push that changes shared markup.
- No `.nojekyll` is needed unless a path starting with `_` is ever added.

### Custom domain

The site is served at **https://danielipia.com**; `danielipia.github.io` redirects to it.

- `CNAME` in the repo root holds the bare domain (`danielipia.com`, no scheme, no trailing
  slash, one line). **Do not delete or rename it** — removing it drops the custom domain and
  GitHub reverts to serving at `danielipia.github.io`.
- DNS is hosted at Cloudflare: four A and four AAAA records at the apex pointing at GitHub
  Pages, plus a `www` CNAME to `danielipia.github.io.`. All must stay **DNS-only (grey
  cloud)** — Cloudflare's proxy in front of Pages causes certificate errors and redirect
  loops.
- All internal links are relative and no page hardcodes a hostname, so the domain can change
  without touching markup. Keep it that way: never hardcode `https://danielipia.com` in a
  page.
