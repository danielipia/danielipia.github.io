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
- No analytics, trackers or CDN dependencies, and **no third-party font link**. Webfonts
  are allowed but must be self-hosted: woff2 files in `assets/fonts/`, declared with
  `@font-face` and `font-display: swap`, with a real system fallback stack. A
  `fonts.googleapis.com` link leaks every visitor's IP to Google and is a third-party
  dependency on a site that otherwise has none.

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

The intro block is photo → name → pronunciation line → bio → link row. Then the sections:
News → Research → Projects → Teaching → Background → Personal → Contact. Headings are plain
words, translated in the Spanish copy.

- **Research** — reverse-chronological. Each entry: optional thumbnail, bold title, author
  line with the owner's name in `<strong>`, venue line, then a ` · ` link row. A
  `.section-links` row (Scholar · GitHub) sits directly under the heading. Mark preprints
  and under-review work explicitly; never imply something is published when it is not.
- **Projects** — title, tools, one or two lines on problem and result, link row.
- **Teaching** — one line per role: `<strong>Role</strong> · Course · Institution · Term`.
- **Background** — education and experience, newest first.
- **Personal** — short paragraphs opening with a bold run-in label (`.runin`). This is what
  makes the page read as a person rather than a CV.
- **News** — dated one-liners. Optional; delete the section rather than let it go stale.

Teaching, Personal and News are all optional. Delete any of them outright rather than leave
it empty or stale — an abandoned section is worse than a missing one.

**The footer carries a "Last updated" line and nothing updates it automatically.** Bump the
month whenever content changes, or remove the line. A date that contradicts the newest News
entry is the most visible kind of neglect on a page like this.

The footer also credits the design to samuelperezdi.com, which in turn credits
smsharma.github.io. Keep the credit; the layout is genuinely adapted from it.

`.portrait-empty` is a placeholder box that only reserves the photo's square. Replace the
whole block with the commented `<img class="portrait">` above it, then delete the
`.portrait-empty` rule from the stylesheet.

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

## Layout: one column, two-column bio

**Desktop is the primary target, and the page is a single column.** There is no sidebar and
no grid. `header.profile` (photo, name, bio, link row) sits at the top, separated by a rule,
and `main` follows with the sections.

### Widths are taken from the reference, measured not guessed

`samuelperezdi.com` uses `max-width: 984px` on its container with a 22px Palatino body, and
its running text is **not** 984px wide: the photo and thumbnails sit beside the text as flex
siblings and eat into it. Those measurements are the source of these tokens.

| Token | Value | What it is |
| --- | --- | --- |
| `--page` | 61.5rem (984px) | Outer column: intro block, top bar, section rules, footer |
| `--content` | 47.5rem (760px) | Caps `main`; 984 minus the photo and its gap |
| `--photo` | 10.5rem (168px) | Portrait, exactly the reference's size |
| `--photo-gap` | 3.625rem (58px) | Gap between text and photo |
| `--thumb` | 12.5rem (200px) | Publication thumbnail |

Running text lands near **77 characters** at the 20px body size, against the reference's 74.

**Width and body size are coupled.** 984px only reads well because the type is large; the
reference gets there with 22px, this site with a 20px `clamp()` ceiling. If either changes,
recompute the other — a wide container with small type is exactly the problem that started
this redesign.

### The photo is a flex sibling, never a float

From `48rem` up, `.profile` is a flex row: `.profile-text` (`flex: 1`) and the portrait with
`order: 2`, so the markup keeps text first while the photo renders on the right. Publication
entries work the same way — `.thumb` beside `.entry-info`.

This is deliberate. A float is **not guaranteed to intrude into a multicol element**, so a
floated photo beside the two-column bio renders differently per browser. Flex is reliable
there. Do not convert either of these back to floats; the stylesheet has none left.

The bio splits into two columns only from `64rem`, not `48rem`: at tablet width each column
would land near 23 characters.

It must still work on phones and tablets. Verified at 320 / 375 / 414 / 768 / 1024 / 1440 px.

- Body and heading sizes use `clamp()`; do not replace them with fixed `px`.
- `.thumb` spans the row's full width below 48rem; `.dated` rows stack below 26rem.
- `@media (pointer: coarse)` gives the top-bar buttons a 44px minimum tap target. Keep it.
- `overflow-wrap: break-word` on `body` stops long DOIs and URLs from overflowing.
- The print stylesheet drops both width caps, collapses the bio to one column, hides the top
  bar and expands link URLs.

## Type

**Libre Franklin**, one family, self-hosted. Variable weight 400–700, roman and italic,
latin and latin-ext subsets: four woff2 files in `assets/fonts/`, about 124 KB in total,
declared with `@font-face` and `font-display: swap` at the top of `style.css`. The licence
(SIL OFL 1.1) ships beside them in `assets/fonts/OFL.txt` and must stay there.

There is no second face. Hierarchy comes from weight and size: 700 for the name, 600 for
section headings and entry titles, 400 for everything else. `--font-body` and `--font-ui`
both resolve to the same stack, kept as two tokens only so metadata could diverge later.

Section headings are set in small uppercase with a little tracking and a hairline rule — a
deliberate institutional register, not a default. If it ever reads as dated, change it on
purpose rather than drifting to title case.

## Not looking machine-made

The owner's standing complaint is that the page "looks AI-generated". That look comes from
reaching for defaults instead of deciding. Every rule below is a decision this project has
already made; changing one is fine, drifting back to the default is not.

**Never use, on this site:**

- Inter, Space Grotesk, Poppins or Montserrat as the typeface. They are the giveaway.
- Warm cream background + serif display + terracotta accent. Or near-black + acid green.
  Or a purple-to-blue gradient anywhere.
- Emoji as section markers or bullets.
- Everything centred. This page is left-aligned; only deliberate exceptions get centred.
- The same rounded card repeated for every block. Cards are for things that are actually
  card-like, and this site has none.
- A full-viewport hero, or anything sized to `100vh`.
- Decorative animation. One deliberate moment beats scattered effects, and scattered
  effects are themselves a tell. Currently the site has none, which is correct.

**Always:**

- Keep running text near **65 characters** per line. This is the single most visible fix:
  an over-wide measure is what made the first version feel wrong. Check it after any change
  to `--content` or the font size.
- Pair a display face and a body face on purpose, and **self-host both** in `assets/fonts/`
  as woff2 with a real fallback stack. No Google Fonts link, no CDN — see the Stack section.
- Keep one type scale and stay on it. Sizes come from the scale, not from taste per element.
- `text-wrap: balance` on headings. `font-variant-numeric: tabular-nums` wherever digits
  line up in a column, such as the `News` dates.
- Put the boldness in one place and keep everything around it quiet. On this site that place
  is the intro block — the wide lede with its two-column bio — not the body text.
- Use border, fill, radius and shadow **by role**, to set off the one element that needs it.
  Uniform treatment everywhere reads as a template.
- Lay out sibling groups with flex or grid and `gap`, not per-element margins.
- Pick neutrals with a slight bias toward the accent rather than pure greys.

**Words.** The writing gives it away as fast as the design. Write from the reader's side.
Active voice, specific over clever, short sentences. Avoid em-dash asides, "not X, but Y",
colon-then-reveal, scare quotes on invented labels, and stock phrases such as "worth noting"
or "in today's fast-paced world". Any numbered marker, eyebrow or divider must encode
something true about the content rather than decorate it.

**Specificity beats polish.** Include details only this subject would have — real venues,
real units, the conventions of the field. A page full of correct-but-generic content reads
as machine-made no matter how well it is set.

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
