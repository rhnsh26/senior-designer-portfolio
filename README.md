# Rohan Sharma — Portfolio

Static site. No build step, no dependencies to install. Every page is a self-contained HTML file that runs straight from the filesystem.

## Pages

| Route | File |
| --- | --- |
| `/` | `Rohan Sharma Portfolio.dc.html` |
| `/zone` | `Zone Case Study.dc.html` |
| `/wbl` | `WBL Case Study.dc.html` |
| `/examarena` | `ExamArena Case Study.dc.html` |
| `/uniqlo` | `Uniqlo UX Audit.dc.html` |

The clean routes come from the `rewrites` block in `vercel.json`. The `.dc.html` filenames stay as they are so the pages remain editable in the design tool they were authored in — renaming them would break that, and the rewrites make the public URLs clean anyway.

## Run locally

Open any `.html` file directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000/Rohan%20Sharma%20Portfolio.dc.html
```

A plain file open works too, but a local server matches how Vercel will serve it.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), sign in with GitHub → **Add New** → **Project** → import the repo.
3. **Framework Preset: Other.** Leave Build Command, Install Command and Output Directory empty — Vercel serves the files as-is.
4. Deploy.

Every push to the default branch redeploys automatically.

### Custom domain

Vercel project → Settings → Domains → add your domain, then point its DNS at the records Vercel shows.

## Layout

```
.
├── vercel.json                     route rewrites + asset caching
├── support.js                      runtime the pages load
├── image-slot.js                   drag-and-drop image placeholders
├── *.dc.html                       the five pages
├── assets/                         images the live site loads
│   ├── examarena/                  ExamArena app screens
│   ├── uniqlo/                     Uniqlo audit boards (WebP)
│   ├── zone/                        Zone case study screens
│   ├── gallery/                    Design gallery images (WebP)
│   ├── og-*.jpg                    link-preview images (temporary)
│   └── Rohan-Sharma-CV.pdf
├── _ds/                            design system tokens + bundle
└── uploads/                        uncompressed originals (not loaded by the site)
```

`.gitignore` keeps the rest of `uploads/` out of the repo — those are the uncompressed originals, roughly 30 MB, and the site loads the compressed copies from `assets/` instead.

## Notes

- External dependencies are loaded from CDNs at runtime: Google Fonts (Onest, Caveat) and GSAP 3.12.5. No package installs.
- Uniqlo audit images are WebP at quality 0.90–0.92, ~1.1 MB total.
- The homepage features Zone and WBL, and links ExamArena under "More case studies". The Uniqlo audit page stays at `/uniqlo` but isn't linked from the homepage.
