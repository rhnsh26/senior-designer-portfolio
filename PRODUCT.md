# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience: hiring managers and recruiters evaluating Rohan Sharma for a Senior/Lead Product Designer role. They arrive with a stack of candidates to get through quickly and are scanning for evidence of real shipped impact, range, and end-to-end ownership — not just visual polish.

## Product Purpose

A personal portfolio that gets Rohan into a hiring conversation. It exists to prove, with real shipped work, that he can own a product end-to-end (research, flows, interface, motion) and ship fast. Success is a recruiter or hiring manager reaching out directly — the site surfaces a one-click "copy email" action and a LinkedIn link as the primary conversion points, with resume download as a secondary path.

## Positioning

A designer who "thinks like an engineer" — a B.Tech CS background plus MERN/JS experience means he understands both the pixels and the code behind them, and can turn ideas into working prototypes fast (sometimes within a day). Seven years concentrated across gaming, sports, and fintech, with a track record of owning products end-to-end rather than working a single stage of the pipeline.

## Operating Context

The site is a five-page static build: a homepage plus four case-study pages (Zone, WBL, ExamArena, Uniqlo UX Audit), deployed to Vercel with clean routes (`/`, `/zone`, `/wbl`, `/examarena`, `/uniqlo`). Pages are authored as `.dc.html` design-canvas files and must stay editable in that tool — filenames are not renamed even though the public routes are clean. Fonts (Onest, Caveat) and GSAP load from CDNs at runtime, so the deployed site needs network access.

## Capabilities and Constraints

- Static site, no build step, no framework — pages run straight from the filesystem or a plain static host.
- The `.dc.html` filenames and the design-canvas authoring format are a hard constraint; do not rename or convert them to plain `.html`.
- Homepage features Zone and WBL. ExamArena is linked from the "More case studies" row and labeled "Prototype" (it was self-initiated and prototyped, not shipped). The Uniqlo audit is not linked from the homepage (Rohan, 2026-12-02); its page stays live at `/uniqlo`.
- `uploads/` holds ~30MB of uncompressed originals and is gitignored; the live site must keep loading the compressed copies from `assets/` instead. The Design gallery loads `assets/gallery/*.webp`.

## Evidence on Hand

All figures and employer names below are confirmed real and must be preserved exactly — no invented or adjusted numbers:

- **Zone** (Web3 gaming, LeagueSportsCo): scaled to 600K+ players and 21M transactions on Algorand; engagement up 25% in six months. All other figures on the `/zone` case study (research stats, version results, Version 4 stats, BNB Chain) were confirmed real by Rohan on 2026-12-02.
- **WBL — World Bowling League** (tournament ops, LeagueSportsCo): cut league setup time by 30%, replacing a tangle of forms with a stepped flow.
- **ExamArena** (EdTech): capture, schedule, and focus-mode flows with rewards to keep students on plan. Self-initiated; prototyped, not shipped. No outcome metrics.
- **Uniqlo App UX audit**: reworked imagery, variant selection, and add-to-cart path — a self-directed audit, not client/employer work.
- **Banned metrics:** the two unverified achievement figures that used to sit hidden in the homepage source (a signup-conversion lift and a retention lift) must never appear on the site or in its source (Rohan, 2026-12-02). They were deleted on branch `quickwins-v1`; don't reintroduce them in any wording.
- Employment history: LeagueSportsCo (Design Lead, Feb 2021–present), Qume (UI/UX Designer, Mar 2020–Feb 2021, crypto exchange + yield dashboard), Griffex (UI/UX Designer, Jun 2019–Feb 2020, exchange landing + wallet), Brainplay (UI/UX Intern, Dec 2018–Mar 2019, first design role).
- CV available as `assets/Rohan-Sharma-CV.pdf`.
- A "Design gallery" section links out to a Figma file for additional shipped screens (link, not embedded evidence — do not fabricate its contents).

## Product Principles

- Every case study leads with a real, verifiable metric — never invent or round up numbers to sound more impressive.
- The site should read as evidence of end-to-end ownership (research → flows → UI → motion → ship), not just visual craft.
- Speed and engineering fluency are part of the pitch — the design should feel considered but never appear slow or over-labored to have built.
- Preserve the `.dc.html` authoring format; treat it as a hard technical constraint, not legacy cruft to clean up.
- Optimize every surface toward the single conversion moment: a recruiter reaching out (email/LinkedIn), with resume download as the fallback.
