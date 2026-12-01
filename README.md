# Shag (test build)

A three-page test site built in Astro from the Shag Figma file. This is a workflow test, not a client site.

## Pages

- `/` Home
- `/what-we-lay/` Carpet, flooring and shutters
- `/estimate/` Estimate request form (not wired to anything yet)

## Where things live

- `src/styles/global.css` holds the design tokens (colors, spacing, radii, type). They mirror the variables and text styles in the Figma file.
- `src/components/` holds one file per Figma component.
- `src/layouts/Base.astro` wraps every page with the nav and footer.
- `src/assets/images/` holds the photos. Astro resizes and compresses them at build time.

## Cloudflare Pages settings

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`

## Run it locally (optional)

Needs Node.js 22.

```
npm install
npm run dev
```
