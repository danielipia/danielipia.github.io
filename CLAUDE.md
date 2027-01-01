# CLAUDE.md

Personal data science / academic portfolio for **Daniel F. Ipia-Achury** (engineering
physicist), served at https://danielipia.com via GitHub Pages.

Design is adapted from https://www.samuelperezdi.com — single page, single column,
text-forward, short labelled sections, link rows separated by ` · `. Keep that character:
content first, almost no chrome.

## Stack: plain HTML + CSS, no build step

Hand-written static site. **No build, no bundler, no package.json, no JS framework.** The
files in the repo are exactly the files GitHub Pages serves. Do not introduce Node, npm,
Jekyll, Quarto, Tailwind, React, or a static site generator without the owner asking —
none of those toolchains are installed (no `node`, `npm`, `ruby`, `quarto`; Python 3.10
and git are).

- JavaScript is limited to the theme toggle (`assets/theme.js` plus a small `<head>`
  bootstrap). The site must stay fully readable and navigable with JS disabled; the theme
  button is hidden in that case, via `.js` on `<html>`, because it would do nothing.
- No external fonts, analytics, trackers, or CDN dependencies. Everything is self-hosted.

## Site structure

```
/
  index.html          The whole English site, one page
  es/index.html       The whole Spanish site, one page
  assets/
    style.css         Single shared stylesheet
    theme.js          Theme toggle
    favicon.svg       Sun mark, #E8A33D
    img/              Photos, figures, thumbnails
    cv.pdf            (to be added) CV, English
    cv-es.pdf         (to be added) CV, Spanish
  CNAME               Custom domain; see Deployment
  README.md
  CLAUDE.md
```

**It is a one-page site per language.** There are no section pages — `publications.html`,
`projects.html` and `cv.html` were removed deliberately. Everything lives on the single page
and links out to the real artefacts (CV PDF, GitHub repos, DOIs, profiles). Do not add new
pages unless the owner asks; a per-project write-up page is the one likely exception.

Section order on the page: name → bio → link row → News → Research → Projects → Background
→ Contact. Headings are plain words, translated in the Spanish copy.

- **Research** — reverse-chronological. Each entry: optional thumbnail, bold title, author
  line with the owner's name in `<strong>`, venue line, then a ` · ` link row. Mark preprints
  and under-review work explicitly; never imply something is published when it is not.
- **Projects** — title, tools, one or two lines on problem and result, link row.
- **Background** — education and experience, newest first.
- **News** — dated one-liners. Optional; delete the section rather than let it go stale.

Placeholder content is marked `class="todo"` on the element. `grep -rn 'class="todo"' .`
lists everything still to be written; the `.todo` style only exists to make gaps obvious
while drafting, so remove the class along with the placeholder text.

## Bilingual rule (EN / ES)

`index.html` and `es/index.html` are mirrors. **Content changes are never one-sided:**
adding a publication, project or section to one means adding it to the other in the same
change. If the Spanish copy genuinely cannot be written yet, say so explicitly rather than
silently leaving the mirror stale.

- `<html lang="en">` / `<html lang="es">` must be correct on each.
- Each page's top bar links to the other, with `lang` and `hreflang` on the link.
- Paths: the root page uses `assets/…`, the Spanish page uses `../assets/…`. Getting this
  wrong is the most common breakage here — check after every move.
- Translate content, not structure. Both keep the same section order and headings so they
  stay diffable.

## Theme toggle

Light is the default. `[data-theme="dark"]` on `<html>` switches the custom properties; the
choice is stored in `localStorage` under `theme`. The `<head>` bootstrap applies it before
first paint to avoid a flash, so **keep that script inline and blocking** — moving it to
`theme.js` reintroduces the flash. `theme.js` is shared by both languages and takes its
button labels from `data-label-dark` / `data-label-light`, so it needs no translation.

## Layout: desktop first

**Desktop is the primary target.** From `64rem` up, `.page` is a two-column grid:
a sticky `header.profile` on the left (photo, name, bio, link row) and `main` on the right
(the sections). Below `64rem` the grid collapses to one column in document order, profile
first — so the markup order is already the mobile order and must stay that way.

Widths come from three custom properties, not a single measure: `--content` (the reading
column, 44rem, 48rem past 100rem), `--aside` (the profile column) and `--gap`. The top bar,
page and footer all use `calc(var(--aside) + var(--gap) + var(--content))` so their edges
line up; change one property, not three literals.

The reading column stays near 44–48rem on purpose. Widening it further to fill a large
monitor pushes the line length past comfortable reading — use the left column for that
space instead.

It must still work on phones and tablets. Verified at 320 / 375 / 414 / 768 / 1024 / 1440 px.

- Body and heading sizes use `clamp()`; do not replace them with fixed `px`.
- `.thumb` un-floats and stacks below 30rem; `.dated` rows stack below 26rem.
- `@media (pointer: coarse)` gives the top-bar buttons a 44px minimum tap target. Keep it.
- `overflow-wrap: break-word` on `body` stops long DOIs and URLs from overflowing.
- The print stylesheet un-grids `.page`, un-sticks the profile, hides the top bar and
  expands link URLs.

## Conventions

**HTML** — semantic elements, one `<h1>` per page, no skipped heading levels. Keep the head
boilerplate: charset, viewport, `<title>`, `<meta name="description">`, favicon link,
stylesheet link. 2-space indent, lowercase tags and attributes, double-quoted values, no
minification. Write non-ASCII as HTML entities in markup (`&ntilde;`, `&oacute;`) so the
files stay ASCII-safe through any tooling; the pages still declare UTF-8.

**CSS** — one stylesheet, no preprocessor. Custom properties on `:root` for the light theme
and `[data-theme="dark"]` for the dark one; no raw colour literals elsewhere. Base rules are
the narrow-screen case and `min-width` queries layer the desktop grid on top, so the
cascade stays simple even though desktop is the design priority.

**Accessibility** — meaningful `alt` on every image (`alt=""` only if decorative); link text
that makes sense out of context; adequate contrast in **both** themes, checked before a style
change is called done. Current lowest pair is ~6.7:1.

**Content tone** — factual and verifiable. Do not invent publications, affiliations, degrees,
awards, metrics or outcomes. If a detail is unknown, leave a marked placeholder and ask. This
is a professional and academic record.

## Local preview

```
python -m http.server 8000
```

Then http://localhost:8000 and http://localhost:8000/es/. Use a server rather than opening
files directly, so directory links behave as in production.

## Deployment

GitHub Pages serves this repo directly — **pushing to `main` publishes the site**, with no
review step. Treat every push as going live.

- Only commit or push when the owner asks.
- Check both languages before a push that changes shared markup.
- No `.nojekyll` is needed unless a path starting with `_` is added.
- GitHub's CDN caches for 10 minutes and **ignores query strings**, so a change can take that
  long to appear and a cache-buster will not help. A stale response is not a failed deploy.

### Custom domain

Served at **https://danielipia.com**; `danielipia.github.io` and `www` redirect to it, and
*Enforce HTTPS* is on.

- `CNAME` in the repo root holds the bare domain. **Do not delete or rename it** — removing
  it drops the custom domain.
- DNS is at Cloudflare: four A and four AAAA records at the apex pointing at GitHub Pages,
  plus a `www` CNAME to `danielipia.github.io.`. All must stay **DNS-only (grey cloud)** —
  Cloudflare's proxy in front of Pages causes certificate errors and redirect loops.
- No page hardcodes a hostname and all internal links are relative, so the domain can change
  without touching markup. Keep it that way.
