# Deploy

Static site — no build step. Upload the folder as-is.

## Vercel (recommended)
`vercel.json` is included: clean routes (`/`, `/zone`, `/wbl`, `/examarena`, `/uniqlo`) and long-lived caching for `assets/` and `_ds/`.

    npm i -g vercel
    vercel deploy --prod

Or drag the folder onto vercel.com/new.

## Netlify / Cloudflare Pages / GitHub Pages / any static host
There is no `index.html`: on Vercel the `/` rewrite in `vercel.json` serves the homepage. Other hosts need an equivalent rewrite for `/` (or link straight to `Rohan%20Sharma%20Portfolio.dc.html`). Pretty routes (`/zone`) are Vercel-only; the `.dc.html` URLs work everywhere.

## What must ship
- `*.dc.html` — the five pages
- `support.js`, `image-slot.js`, `click-effects.jsx` — runtime files the pages load
- `assets/` — case-study imagery (WebP) and the CV PDF
- `assets/gallery/` — compressed WebP copies of the Design gallery images used on the home page
- `_ds/` — design-system stylesheet and bundle
- `vercel.json`

`uploads/*.pdf` and `uploads/*.dc*.html` are working source files and can be deleted before deploying.

## Notes
- Fonts (Onest, Caveat) and GSAP load from CDNs — the site needs network access for those.
- All page-to-page links are relative, so it works from a subdirectory too.
