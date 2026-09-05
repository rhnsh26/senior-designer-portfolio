---
target: Rohan Sharma Portfolio.dc.html (homepage)
total_score: 25
max_score: 32
na_heuristics: 7,10
p0_count: 2
p1_count: 2
timestamp: 2026-09-05T09-52-04Z
slug: rohan-sharma-portfolio-dc-html
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Hover/active-nav feedback is solid; Copy-email's "Copied" swap has no `aria-live` |
| 2 | Match Between System & Real World | 4 | Natural, contextual copy throughout |
| 3 | User Control and Freedom | 2 | Mobile loses all in-page navigation |
| 4 | Consistency and Standards | 4 | Radii, spacing, color use applied uniformly |
| 5 | Error Prevention | 2 | Copy-email silently reports success even on clipboard failure |
| 6 | Recognition Rather Than Recall | 4 | Linear scroll, visible labels, no memory burden |
| 7 | Flexibility and Efficiency | n/a | No expert/power-user path expected on a portfolio scan surface |
| 8 | Aesthetic and Minimalist Design | 4 | Clean, restrained, no clutter |
| 9 | Error Recovery | 2 | No error states surfaced; the one real failure mode (clipboard) is hidden |
| 10 | Help and Documentation | n/a | Not applicable to a self-explanatory portfolio |
| **Total** | | **25/32** | **Good (78%)** |

## Design Specificity Verdict

**LLM assessment:** Passes — authored for this person specifically, not a generic template. Contextual custom cursor, physics-driven draggable tool-stack footer, `Caveat` cursive annotations, real biographical specifics, metric-first case-study headlines.

**Deterministic scan:** CLI detector ran in degraded regex-fallback mode (missing htmlparser2/css-select/css-tree/domutils) and only found 3 issues. The browser-injected pass (real computed styles/DOM) found 52 anti-patterns the CLI missed: 3 low-contrast instances, ~8 text-overflow instances (`.ab-prev` overflowing 61-173px), the majority being clipped-overflow-container hits on gallery/work cards. The CLI's clean-ish read was a false negative, not evidence the page is fine.

**Visual overlays:** Screenshots confirmed the mobile header drops all nav links with no replacement, and a ~400-500px blank gap appears on mobile between "Copy email" and "Featured work."

## Overall Impression

Identity is genuinely strong and specific. Mobile experience is currently broken in ways that would lose the exact audience this site targets, and the stated primary conversion (Copy Email) is visually subordinated to the secondary one (Get Resume). Biggest opportunity: fix mobile nav/rendering and rebalance CTA hierarchy.

## What's Working

1. Metric-led case-study headlines ("Scaled Zone to 600K+ players and 21M transactions," "Cut league setup time by 30%").
2. The contextual cursor + card-tilt system — craft demonstrated through interaction, not just claimed.
3. The draggable tool-stack footer — distinctive, memorable closing beat.

## Priority Issues

**[P0] Mobile navigation is completely gone, with no replacement.**
- What: `@media (max-width:720px) { [data-desk] { display:none !important } }` removes Work/Gallery/About entirely.
- Why it matters: recruiters on phones lose all in-page wayfinding.
- Fix: add a mobile menu (hamburger sheet or scrollable pill row).
- Suggested command: /impeccable adapt

**[P0] A ~400-500px blank gap breaks the mobile hero-to-content flow.**
- What: between "Copy email" and "Featured work," mobile shows a large empty scroll region — an element failing to render at this viewport, not intentional whitespace.
- Why it matters: looks broken; recruiters may bounce before reaching case studies.
- Fix: identify and fix the collapsing element (likely hero canvas grid) at mobile breakpoints.
- Suggested command: /impeccable adapt

**[P1] Widespread overflow/clipping — 52 detector-confirmed instances.**
- What: clipped-overflow-container fires repeatedly on gallery/work cards; `.ab-prev` overflows its box by 61-173px. Connects to the About accordion being unreachable on touch tablets in the 561-859px range (hover-reveal above 560px, always-visible fallback only below 560px).
- Why it matters: dominant detector finding; directly blocks About content for a real device class.
- Fix: audit overflow/clip rules on card containers; extend the About accordion's always-visible breakpoint to 860px or use a touch-capability check.
- Suggested command: /impeccable audit

**[P1] The highest-emphasis CTA contradicts the stated conversion priority.**
- What: "Get resume" gets the solid high-emphasis button; "Copy email" gets the lighter outlined treatment, despite email/LinkedIn being the stated primary success action. Copy Email is also absent from the sticky header.
- Why it matters: visual hierarchy trains recruiters toward the secondary action.
- Fix: swap emphasis (solid on Copy Email); add Copy Email to the sticky header.
- Suggested command: /impeccable layout

**[P2] Two recurring gray text tokens fail WCAG AA contrast.**
- What: #8D8D8D (every section kicker/label) computes to ~3.3:1; #A9A9A9 (About's default preview text) ~2.35:1. A passing token (#6E6E6E, ~5.1:1) already exists elsewhere.
- Why it matters: these are recurring structural labels, not one-off accents.
- Fix: darken both tokens toward #6E6E6E.
- Suggested command: /impeccable audit

## Persona Red Flags

**Casey (mobile):** loses entire nav; can't pause the auto-scrolling Design Gallery marquee (only slows on onMouseEnter, no touch equivalent).

**Riley (stress-tester):** iPad-portrait-class widths (768px) break the About accordion entirely — no hover, too wide for the always-visible fallback.

**Priya (recruiter, 40 tabs, 90 seconds):** reads H1 in ~5s, scans Featured work (Zone + WBL) in ~15s as strong proof. But stated range is "gaming, sports, and fintech" — no homepage case-study card is fintech. Fintech work (Griffex, Qume) exists only as employer names and unlabeled gallery thumbnails.

## Minor Observations

- Document `<title>` is an empty string — hurts tab identification, bookmarking, SEO.
- A display:none "What I bring" section duplicates the "My skills" chip data — dead code.
- Nav hover states have no onFocus equivalent — keyboard users get no matching feedback.
- Alt text on case-study images is just the category kicker, not a description of what's shown.
- Copy-email swallows clipboard failures silently and still shows "Copied" — needs aria-live and honest failure state.
- Fintech representation gap (see Priya) is a content/positioning issue worth a deliberate call.
- Detector's em-dash-overuse (12 instances, advisory) and extra layout-transition perf warnings are low-priority/stylistic.

## Questions to Consider

- What if Copy Email lived in the sticky header, so a convinced recruiter never scrolls back up to act?
- What if fintech work got a real case-study card — the highest-leverage content addition?
- Is the mobile blank-gap bug isolated, or a symptom of something in the hero canvas/grid breaking elsewhere at narrow widths?
