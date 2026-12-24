# Portfolio

Static site in `public/`. No build step, no dependencies.

Live: https://prachalitparate13.github.io/portfolio/

## Run locally
    python -m http.server 5173 --directory public

## Check
    node check.js

## Deploy
Push to `main`. GitHub Actions runs the checks, then publishes `public/` to GitHub Pages.

One-time setup: the repo is public (needed on the free plan) and
Settings > Pages > Source is set to **GitHub Actions**.
