# Rayaan — Personal Portfolio

My personal portfolio site — a single-page site built with plain HTML, CSS, and JavaScript. No frameworks, no build step.

**Live areas:** About · Journey · Skills · Projects · Connect · Contact

## Features

- Light/dark theme toggle (remembers your choice, matches system preference by default)
- Hexagon-themed loading screen on first visit
- Scroll-triggered reveal animations, animated skill bars
- Fully responsive, with a mobile menu
- Respects `prefers-reduced-motion`

## Run locally

No build tools needed — it's a single file.

```bash
git clone https://github.com/rayzzz6/<repo-name>.git
cd <repo-name>
```

Then just open `index.html` in a browser, or serve it locally:

```bash
python3 -m http.server 8000
```

and visit `http://localhost:8000`.

## Deploy

Works on any static host. For GitHub Pages:

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Under "Build and deployment," choose **Deploy from a branch** → `main` → `/ (root)`
4. Your site goes live at `https://<username>.github.io/<repo-name>`

## Built by

**Rayaan** (rayzzz) — [GitHub](https://github.com/rayzzz6) · [CentricXMC](https://centricxmc.vercel.app/)
