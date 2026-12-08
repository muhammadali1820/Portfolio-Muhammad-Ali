# Muhammad Ali — Portfolio

Static site (HTML, CSS, vanilla JS), no build step. Deployed on Vercel: https://muhammad-ali-one.vercel.app/

## Structure

| Path | What it is |
|---|---|
| `index.html` | Home page: about, research, projects, experience, skills, contact |
| `project.html?p=<slug>` | Detail page, rendered from the project data |
| `assets/js/data.js` | **All content**: profile, projects, experience, education, skills |
| `assets/js/app.js` | Rendering, theme toggle, navigation, chart |
| `assets/css/style.css` | Styles (light and dark themes) |
| `assets/docs/` | CV and the BOT-2 report (PDF) |
| `assets/img/` | Profile photo, result figures, certificates, event photos, tech logos |

## Add a project

1. Open `assets/js/data.js` and copy one object in `PROJECTS`.
2. Give it a new unique `slug` and fill in the fields. Empty arrays hide their section.
3. `featured: true` puts it in "Research projects" (add a `headline` and a `cover` image); otherwise it appears in the grid.
4. Links: `code` (GitHub), `demo` (video post, e.g. LinkedIn), `live` (deployed app), `report` (PDF in `assets/docs/`).
5. Optional `detail.pipeline`: list of steps drawn as a flow diagram.
6. Put figures in `assets/img/<slug>/` and list them in `detail.figures`.

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```
