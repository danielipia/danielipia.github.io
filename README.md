# danielipia.github.io

Source for my personal website: https://danielipia.com
(`danielipia.github.io` redirects here.)

A hand-written single-page static site — no build step, no generator. The files here are the
files GitHub Pages serves. Design adapted from
[samuelperezdi.com](https://www.samuelperezdi.com).

## Layout

| Path                | What it is                          |
| ------------------- | ----------------------------------- |
| `index.html`        | The whole site, in English          |
| `es/index.html`     | The whole site, in Spanish          |
| `assets/style.css`  | Shared stylesheet (light + dark)    |
| `assets/theme.js`   | Light/dark toggle                   |
| `assets/favicon.svg`| Sun mark                            |
| `assets/img/`       | Photos, figures, thumbnails         |
| `CNAME`             | Custom domain for GitHub Pages      |

Sections: News, Research, Projects, Background, Contact. Both languages mirror each other —
content changes go into both.

## Preview locally

```
python -m http.server 8000
```

Then http://localhost:8000 and http://localhost:8000/es/.

See `CLAUDE.md` for conventions.
