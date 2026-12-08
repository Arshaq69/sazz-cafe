# Sazz Cafe — Static Website (GitHub Pages Ready)

A warm, editorial specialty coffee & all-day kitchen website built for **Sazz Cafe** in Chennai (`6:00 AM – 11:30 PM` daily), configured as a zero-backend static Vite + React site with relative asset paths (`base: "./"`).

## Customize Your Business Details & Photos

1. **Business Info & Menu**: Edit `src/data/cafeData.ts` to update your exact Chennai street address, WhatsApp number (`whatsappDigits` and `phoneDisplay`), Instagram handle, and any menu prices or items.
2. **Swap Placeholder Photos**: Replace the image files in `src/assets/images/` (or update the imports at the top of `src/data/cafeData.ts`) with your real cafe photos from Google Maps. Every photo includes descriptive `alt` text and a `placeholderSlot` label.

## Local Development

```bash
npm install
npm run dev
```

## Build & Deploy to GitHub Pages

The project is preconfigured with `base: './'` in `vite.config.ts` and relative script paths in `index.html`, so it works from both custom domains and project subpaths (`https://<username>.github.io/<repo-name>/`).

### Option 1: GitHub Actions (Recommended)
1. Push this repository to GitHub (on `main`).
2. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions** (or **Deploy from a branch** if you publish `dist/`).
3. Add `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: ["main"]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
      - uses: actions/deploy-pages@v4
```

### Option 2: Manual Static Build
```bash
npm run build
```
Upload the generated `dist/` folder directly to any static host or push `dist/` to a `gh-pages` branch.
