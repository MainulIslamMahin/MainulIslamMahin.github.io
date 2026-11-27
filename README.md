# Md. Mainul Islam · Portfolio

Personal portfolio of Md. Mainul Islam, Software Developer.
Live site: https://mainulislammahin.github.io/

## Stack
- Angular 22 (standalone components, signals, zoneless, OnPush)
- `@angular/ssr` static prerendering (`outputMode: "static"`): `/`, `/projects/dcms` and `404.html`
- Plain CSS with design tokens (`src/styles/tokens.css`); no UI, icon or animation libraries
- Self-hosted fonts (Manrope, JetBrains Mono), no analytics, no third-party requests
- Vitest unit tests, including a content-safety test

## Scripts
```bash
npm ci
npm start          # dev server at http://localhost:4200
npm run build      # static build in dist/portfolio/browser (+ 404.html)
npm test           # unit tests
```

## Content
All text lives in typed data files in `src/app/core/data/`, so updating the portfolio means editing one file.

## Deployment
Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages
(Settings → Pages → Source: GitHub Actions).

## License
- **Source code:** MIT, see `LICENSE`.
- **Personal content** (photo, CV, screenshots, artwork, written content, identity): All Rights Reserved, see `CONTENT-LICENSE.md`.
- **Third-party assets:** see `docs/asset-licences.md`.
