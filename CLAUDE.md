# CLAUDE.md

Personal data science / academic portfolio for **Daniel F. Ipia-Achury** (engineering
physicist), served at https://danielipia.com via GitHub Pages.

Design is adapted from https://www.samuelperezdi.com — single page, single column,
text-forward, short labelled sections, link rows separated by ` · `. Keep that character:
content first, almost no chrome.

## Reference pages

Two, and they are not used for the same thing.

**https://www.samuelperezdi.com — the design reference.** Every measurement in this project
comes from its stylesheet, not from taste: 984px container, 22px Palatino, 168px photo, 58px
gap, 200px thumbnail, 34px under the name, normal-case 20px headings with a hairline rule
above each section. The intro structure is copied from its markup too, including the
pronunciation link inside the `<h1>`. When a layout question comes up, download its
`styles.css` and measure, the way the widths table below was built.

**https://cs.nyu.edu/~fouhey/ — the colour reference, and a content and density one.** The
palette in `:root` is his, read off his `defaultnew.css`: `#fff` page, `#000` text, `#eee`
box fill, a `#000` 1px border, and `#a00` for the distinctions on a paper. See
`## Colour`. For everything else it is the plain
academic homepage genre: everything on one page, no chrome at all, and a current-status line
dated at the very top ("Between Sept. 3 2026 and Sept 1. 2027, I am on sabbatical at …")
before any bio. Worth stealing from it: that dated status line, and the habit of giving a
real labelled section to small things other people need, such as its **Name Pronunciation
FAQ** and its **Locations** block, rather than burying them in a sentence.

Do **not** take its presentation. It is Verdana 11pt in grey boxes with 1px black borders,
laid out in tables, with `<b>` doing the work of headings and no `<h1>` on the page, inside
an 1100px limiter. An 1100px measure at 11pt is precisely the wide-container-small-type
problem the `## Layout` section warns about, and the grey bordered box repeated down the page
is the template look the `## Not looking machine-made` section forbids.

The footer credits only samuelperezdi.com, because only that page's design was adapted.
Adding Fouhey there would be a credit for something that was not taken.

## Stack: plain HTML + CSS, no build step

Hand-written static site. **No build, no bundler, no package.json, no JS framework.** The
files in the repo are exactly the files GitHub Pages serves. Do not introduce Node, npm,
Jekyll, Quarto, Tailwind, React, or a static site generator without the owner asking —
none of those toolchains are installed (no `node`, `npm`, `ruby`, `quarto`; Python 3.10
and git are).

- JavaScript is limited to the theme toggle (`assets/theme.js` plus a small `<head>`
  bootstrap). The site must stay fully readable and navigable with JS disabled; the theme
  button is hidden in that case, via `.js` on `<html>`, because it would do nothing.
- Icons are an inline SVG sprite, not an icon font and not a CDN. A `<svg class="sprite">`
  with one `<symbol>` per glyph sits at the top of `<body>` on each page, and links reference
  it with `<use href="#i-github">`. It costs no extra request, works with JS off, and the
  symbols carry no `fill`, so `fill: currentColor` on `.icon` paints them in both themes.
  The GitHub mark and the file glyph are Octicons (MIT); the LinkedIn bug is the company's
  own mark, used only to link to the profile. Adding a glyph means adding a `<symbol>` to
  **both** pages.
- No analytics, trackers or CDN dependencies, and **no third-party font link**. The site
  downloads no font at all: the type is Palatino, a system face, declared as a stack with
  real fallbacks. See `## Type`. If a webfont is ever wanted, it must be self-hosted as
  woff2 in `assets/fonts/` with `@font-face` and `font-display: swap` — never a
  `fonts.googleapis.com` link, which leaks every visitor's IP to Google and is a
  third-party dependency on a site that otherwise has none.

## Site structure

```
/
  index.html          The whole English site, one page
  es/index.html       The whole Spanish site, one page
  assets/
    style.css         Single shared stylesheet
    theme.js          Theme toggle
    favicon.svg       Chessboard mark, monochrome, inverts with the browser theme
    img/              Photos, figures, thumbnails
    cv.pdf            (to be added) CV, English — the link row already points here
    cv-es.pdf         (to be added) CV, Spanish — the link row already points here
  CNAME               Custom domain; see Deployment
  README.md
  CLAUDE.md
```

**It is a one-page site per language.** There are no section pages — `publications.html`,
`projects.html` and `cv.html` were removed deliberately. Everything lives on the single page
and links out to the real artefacts (CV PDF, GitHub repos, DOIs, profiles). Do not add new
pages unless the owner asks; a per-project write-up page is the one likely exception.

The intro block follows the reference's own structure: an `<h1>` spanning the full width,
with the bracketed pronunciation link inline inside it, and below it a `.intro` flex row
holding `.profile-text` (bio, then link row) and the portrait. **The photo sits beside the
bio, not beside the name.** Then the sections:
News → Research → Projects → Teaching → Background → Personal → Contact. Headings are plain
words, translated in the Spanish copy.

- **Research** — reverse-chronological. Each entry: optional thumbnail, bold title, author
  line with the owner's name in `<strong>`, venue line, then a ` · ` link row. A
  `.section-links` row (Scholar · GitHub) sits directly under the heading. Mark preprints
  and under-review work explicitly; never imply something is published when it is not.
- **Projects** — title, tools, one or two lines on problem and result, link row.
- **Teaching** — one line per role: `<strong>Role</strong> · Course · Institution · Term`.
- **Background** — education and experience as continuous prose, newest first, not a list.
  Two paragraphs: the current role, then the degrees. The owner asked for prose after seeing
  it as a `.dated` list with a year column, so do not put the list back. Years go inside the
  sentences (`Since 2026`, `in 2025`, `from 2018 to 2023`), and every institution is named in
  full with its faculty linked.
- **Personal** — short paragraphs opening with a bold run-in label (`.runin`). This is what
  makes the page read as a person rather than a CV.
- **News** — dated one-liners. Optional; delete the section rather than let it go stale.
- **Pronunciation link** — inside the `<h1>`, on the name's line, reading
  `[how to pronounce]` / `[cómo se pronuncia]`, linking to the owner's SpanishDict entry.
  Set in `--muted`, not the accent: an accent-blue link beside a 46px name competes with it,
  and the name is the one loud thing in the intro. Contrast is 5.3:1 light and 7.1:1 dark.
  It must reset `font-weight` and `letter-spacing`, or it inherits the h1's 700 and
  `-0.02em`. Below 40rem it drops to its own line at 14px, because it no longer fits beside
  a 32px name.

- **Fun and games** (`Pasatiempos`) — the one section that ships **commented out**, in both
  files, just above Contact. It is the reference's `Fun & Games`: small things that are
  neither research nor a project, each a bold run-in label, one or two plain sentences and a
  link out. It stays commented until there is a first real item, because an empty heading on
  the live page is worse than no section. Uncomment both language copies in the same change.

Teaching, Personal and News are all optional. Delete any of them outright rather than leave
it empty or stale — an abandoned section is worse than a missing one.

**The footer carries a "Last updated" line and nothing updates it automatically.** Bump the
month whenever content changes, or remove the line. A date that contradicts the newest News
entry is the most visible kind of neglect on a page like this.

The footer also credits the design to samuelperezdi.com, which in turn credits
smsharma.github.io. Keep the credit; the layout is genuinely adapted from it.

The portrait is `assets/img/portrait.jpg`: 400×400, displayed at 168px so it stays sharp on
2× screens, about 41 KB. Replacing it means re-exporting at 400×400 and **stripping the
metadata** — the original carried XMP, and camera or phone files often carry GPS coordinates
that would then be public. Keep the `width`/`height` attributes so the space is reserved
before the image loads, and keep `height: auto` on `.portrait`, or those attributes distort
it. Its `alt` describes the picture in each language; it is not decorative.

Placeholder content is marked `class="todo"` on the element. `grep -rn 'class="todo"' .`
lists everything still to be written; the `.todo` style only exists to make gaps obvious
while drafting, so remove the class along with the placeholder text.

### The favicon

`assets/favicon.svg` is a 4×4 chessboard, monochrome: `#1a1a1a` with `#fdfdfb` squares.
It was a sun in `#E8A33D` until the owner asked for chess and then for no colour.

It carries a `<style>` block with `@media (prefers-color-scheme: dark)` that swaps the two
fills, because the ink version sits at 1.1:1 against a dark browser tab and all but
disappears there. Inverted it is 15.8:1. A browser that ignores the query renders the
light-tab version, which is the plain ink board, so the fallback is the design itself.
**Keep the media query**, and keep both fills as classes rather than `fill` attributes: an
attribute would beat the stylesheet and the dark case would stop working.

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

## Colour

The palette comes from https://cs.nyu.edu/~fouhey/, not from taste. His whole page runs on
five values, and `defaultnew.css` is where they are written down:

| His value | Where he uses it | Our token |
| --- | --- | --- |
| `#fff` | page background | `--bg` |
| `#000` | body text | `--text` |
| `#000` | 1px border round every box | `--rule` |
| `#eee` | box fill | `--note-bg`, `--btn-bg` |
| `#00a` | `Spotlight` on a paper | `--accent`, so every link |
| `#a00` | `Oral`, `Highlight -- 2.5% accept rate` | nothing yet; see below |

Neither of his two marks is decoration. Each states something true about the entry it sits
on, which is what the `## Not looking machine-made` rules demand of any marker. The owner
asked for blue links, and his blue was already in the palette, so `--accent` is `#00a`.

**`#a00000` is reserved, not forgotten.** Add it as `--mark` when Research gets entries, for
the same job he gives it: the distinction on a paper. It is not in the stylesheet today
because nothing uses it, and a token nothing reads is noise.

**What he does not give, and where ours comes from.** He has no muted grey and writes no rule
for `<a>` at all, so his own links are whatever the browser paints. `--muted` (`#555`) and
`--secondary` (`#333`) are steps on his axis between `#000` and `#eee`; nothing is invented,
and no hue enters that he did not use.

**The dark theme is an inversion, not his palette.** He has none, so two values could not
simply flip:

- `--bg` is `#141414`, not `#000`. Pure white on pure black at 19px Palatino across 984px
  halates, and the owner asked for it softer. Still on his grey axis, still 18.4:1.
- `--accent` is `#9999ff`. His `#00a` is 1.5:1 on a dark background; this keeps the hue at
  7.3:1.

If the palette is ever revised, the accent pair is the one to check first.

Lowest contrast anywhere on the page is now **7.33:1**, the dark link. It was 5.33:1.

`assets/favicon.svg` carries `#000000` and `#ffffff` directly, because an SVG cannot read the
stylesheet's custom properties. Change them with the palette or the mark drifts out of step.
It is deliberately not `#141414`: a favicon sits on the browser's tab, not on this page.

## Theme toggle

Light is the default. `[data-theme="dark"]` on `<html>` switches the custom properties; the
choice is stored in `localStorage` under `theme`. The `<head>` bootstrap applies it before
first paint to avoid a flash, so **keep that script inline and blocking** — moving it to
`theme.js` reintroduces the flash. `theme.js` is shared by both languages and takes its
button labels from `data-label-dark` / `data-label-light`, so it needs no translation.

## Layout: one column, two-column bio

**Desktop is the primary target, and the page is a single column.** There is no sidebar.
`header.profile` (name, photo, bio, link row) sits at the top, separated by a rule, and
`main` follows with the sections. The only grid in the page is the two cells inside
`.profile`, described below; nothing else is laid out on one.

### Widths are taken from the reference, measured not guessed

`samuelperezdi.com` uses `max-width: 984px` on its container with a 22px Palatino body, and
its section text really does span all 984px — only the intro and the publication metadata
are narrower, because the photo and thumbnails sit beside them as flex siblings and eat into
the column. Those measurements are the source of these tokens.

| Token | Value | What it is |
| --- | --- | --- |
| `--page` | 61.5rem (984px) | The whole column: top bar, intro, section text, footer |
| `--photo` | 10.5rem (168px) | Portrait, exactly the reference's size |
| `--photo-gap` | 3.625rem (58px) | Gap between text and photo |
| `--thumb` | 12.5rem (200px) | Publication thumbnail |

There is **no separate cap on `main`**. The owner chose the reference's full width on
purpose, so section text runs to the same measure the reference does: about 105 characters
at 19px, against its 112. The intro is narrower by the photo, and splits into two columns
above 64rem, which brings each column back near 41.

**Width and body size are coupled.** 984px only reads well because the type is large and the
face is a true book serif. The reference gets there with 22px, this site with 19px in the
sections. If either changes, recompute the other — a wide container with small type is
exactly the problem that started this redesign.

### The photo sits beside the text, never on a float

`header.profile` holds two children: the `<h1>`, full width, and `.intro`. The pronunciation
link lives **inside** the `<h1>`, so it sits on the name's own line. `.intro` holds
`.profile-text` first in the markup and the `<img>` second, matching the reference.

This was a grid with the photo spanning the name's row until the owner asked to follow the
reference more closely. The reference puts the name above the row, so the portrait is beside
the bio only. Do not move the `<h1>` inside `.intro`; that is what put the name next to the
photo.

`.intro` is `flex-direction: column-reverse` by default and `row` from `48rem`. The reverse
is deliberate: the markup keeps the text first, and reversing it on narrow screens gives
**name, photo, bio**, which is the order the owner approved after the name once landed under
the photo. The gap is 28px stacked and `var(--photo-gap)` in a row, both from the reference.
Publication entries are a flex row too — `.thumb` beside `.entry-info`.

Neither is a float, and that is deliberate. A float is **not guaranteed to intrude into a
multicol element**, so a floated photo beside the two-column bio renders differently per
browser. Do not convert either of these back to floats; the stylesheet has none left.

The bio splits into two columns only from `64rem`, not `48rem`: at tablet width each column
would land near 23 characters.

It must still work on phones and tablets. Verified at 320 / 375 / 414 / 768 / 1024 / 1440 px.

- Body and heading sizes use `clamp()`; do not replace them with fixed `px`.
- `.thumb` spans the row's full width below 48rem; `.dated` rows stack below 26rem.
- The 40rem block shrinks the portrait to 110px with a 14px radius, the spacing token and the
  top padding, and centres the name, its pronunciation link and the photo, nothing else.
- `@media (pointer: coarse)` gives the top-bar buttons a 44px minimum tap target. Keep it.
- `overflow-wrap: break-word` on `body` stops long DOIs and URLs from overflowing.
- The print stylesheet drops both width caps, collapses the bio to one column, hides the top
  bar and expands link URLs.

## Type

**Palatino**, the same face the reference uses, as a system stack:
`"Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif`. Nothing is downloaded, so
there is no `@font-face`, no `assets/fonts/` directory and no font licence to ship. Georgia
is the fallback that matters — it is on every platform Palatino is missing from, and it is
a book serif too, so the page degrades in width rather than in character.

Do not add `@font-face` back without the owner asking. The self-hosted Libre Franklin that
used to live in `assets/fonts/` was removed deliberately; re-adding a webfont means
re-adding bytes, a licence file and a FOUT to a page that currently has none of them.

There is no second face. Hierarchy comes from weight and size: 700 for the name, section
headings and entry titles, 400 for everything else. `--font-body` and `--font-ui` both
resolve to the same stack, kept as two tokens only so metadata could diverge later.

Section headings are **normal case**, 20px, 700, with a hairline rule above the section —
the reference's own treatment. They were small uppercase with tracking until the reference's
stylesheet was actually measured. Do not put the uppercase back by reflex; change it on
purpose if at all.

## Not looking machine-made

The owner's standing complaint is that the page "looks AI-generated". That look comes from
reaching for defaults instead of deciding. Every rule below is a decision this project has
already made; changing one is fine, drifting back to the default is not.

**Never use, on this site:**

- Inter, Space Grotesk, Poppins or Montserrat as the typeface. They are the giveaway.
- Warm cream background + serif display + terracotta accent. Or near-black + acid green.
  Or a purple-to-blue gradient anywhere.
- Emoji as section markers or bullets.
- Everything centred. The page is left-aligned at every width, with **one exception the owner
  asked for by name**: below 640px the `<h1>`, its pronunciation link and the portrait centre.
  The bio and the link row do not. That is the only `text-align` in the stylesheet; do not add
  a second without being asked.
- The same rounded card repeated for every block. Cards are for things that are actually
  card-like, and this site has none.
- A full-viewport hero, or anything sized to `100vh`.
- Decorative animation. One deliberate moment beats scattered effects, and scattered
  effects are themselves a tell. Currently the site has none, which is correct.

**Always:**

- Couple the measure to the type. This site runs wide on purpose — about 105 characters in
  the sections — and that only works because the body is 19px Palatino, a face built for
  long measures. The rule is not a character count; it is that width, size and face are
  decided together. Shrinking the type without narrowing the column is the mistake that
  made the first version feel wrong. Recompute after any change to `--page` or a font size.
- Choose the typeface on purpose and give it a real fallback stack. Either a system face,
  as now, or **self-hosted** woff2 in `assets/fonts/`. No Google Fonts link, no CDN — see
  the Stack section.
- Keep one type scale and stay on it. Sizes come from the scale, not from taste per element.
- `text-wrap: balance` on headings. `font-variant-numeric: tabular-nums` wherever digits
  line up in a column, such as the `News` dates.
- Put the boldness in one place and keep everything around it quiet. On this site that place
  is the intro block — the wide lede with its two-column bio — not the body text.
- Use border, fill, radius and shadow **by role**, to set off the one element that needs it.
  Uniform treatment everywhere reads as a template.
- Lay out sibling groups with flex or grid and `gap`, not per-element margins.
- Neutrals are pure greys here, deliberately, because the palette is Fouhey's and his are.
  This is the one place the page departs from the usual advice to bias neutrals toward the
  accent. If the palette is ever replaced, put that bias back.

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
- **When the owner reports a broken layout just after a deploy, suspect a stale stylesheet
  before touching the CSS.** The page and `style.css` are cached separately, so a browser can
  hold the old CSS with the new HTML. That combination does not degrade gently: it once put
  the whole intro into the portrait's 168px grid column, because the new `.intro` wrapper was
  auto-placed by grid rules that no longer existed on the server. Check with
  `curl -D- https://danielipia.com/assets/style.css` that the served file really is current,
  then ask for Ctrl+Shift+R, and only then read the layout.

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
