# danielipia.github.io

Source for my personal website: https://danielipia.com
(`danielipia.github.io` redirects here.)

A hand-written static site - no build step, no generator. The files here are the files
GitHub Pages serves.

## Layout

| Path                   | Page                      |
| ---------------------- | ------------------------- |
| `index.html`           | About / bio               |
| `publications.html`    | Papers, preprints, posters|
| `projects.html`        | Data science projects     |
| `cv.html`              | CV and contact            |
| `es/`                  | Spanish mirror of all four|
| `assets/style.css`     | Shared stylesheet         |
| `assets/img/`          | Images                    |

Every English page has a Spanish counterpart at the same filename under `es/`. Content
changes go into both.

## Preview locally

```
python -m http.server 8000
```

Then open http://localhost:8000 and http://localhost:8000/es/.

See `CLAUDE.md` for conventions.
