# vision-site

Showcase website for **[Vision](https://github.com/dilezo/vision)**, the open-source, read-only security posture check for Windows, Linux and macOS.

> Looking for the tool itself? Everything (install, usage, docs) lives in **[dilezo/vision](https://github.com/dilezo/vision)**.

## About this repo

- Plain HTML, CSS and JavaScript. No build step, no dependencies.
- Hosted on GitHub Pages.
- Files: `index.html`, `styles.css`, `app.js` (EN/FR text, tabs, modules), `fx.js` (WebGL backgrounds), `assets/` (report screenshot and demo).

## Run locally

```bash
python -m http.server 8080
# then open http://localhost:8080
```

## Self-hosting (optional)

`deploy/` contains Nginx configs and scripts to serve the site from your own server with HTTPS. They are not used by the GitHub Pages setup.

