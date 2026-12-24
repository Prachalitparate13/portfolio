# Portfolio

Static site in `public/`. No build step, no dependencies.

## Run locally
    python -m http.server 5173 --directory public

## Check
    node check.js

## Deploy (once)
1. Push this repo to GitHub.
2. Railway: New Project > Deploy from GitHub repo > pick this repo (it uses the Dockerfile).
3. Service > Settings: enable **Wait for CI**, then Networking > Generate Domain.

After that, every push to `main` runs the checks, and Railway deploys only if they pass.
