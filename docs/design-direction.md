# Design direction

The site is rebuilt to three open rulebooks — **unslop** (Damir Sokolovsky,
CC BY 4.0), **hallmark** (Together AI, MIT) and **21st** (serafimcloud, MIT) —
and uses two open libraries: **Astryx** (Meta, MIT) and **hairline**
(Lucas Marques, MIT). This file records the direction those rulebooks ask for
before any screen is touched, and the order the work runs in.

## unslop — the five lines

- **Product.** The record of one founder's eleven internet ventures, for
  people who might hire him, partner with him or write to him.
- **Character.** Dry, exact, a little warm. A ledger, not a pitch deck.
- **World.** Ruled ledger paper, ink and a dated entry: the site reads like a
  bound record of the work rather than a landing page.
- **Moments.** The hero's hairline figure (a commit graph that answers the
  pointer) and the venture ledger itself: every entry carries its year in
  tabular figures.
- **Signature.** The ruled hairline and the dated row. Every venture, post and
  metric sits on one rule, with its year in a `tabular-nums` column.

## hallmark — the Floor (binding on every screen)

1. Colour and font only through the tokens in `app/globals.css`; no literal
   colour in a component.
2. Never `transition: all`; never animate `width`, `height`, `top` or `left`.
3. No italic word inside a heading.
4. `overflow-x: clip` on `html` and `body`; never `hidden`, never `100vw`.
5. Image-bearing grid tracks use `minmax(0, 1fr)`.
6. Every interactive element has `:focus-visible`, instantly.
7. Every animation has a `prefers-reduced-motion` fallback; content shows with
   scripting off.
8. No invented metric, testimonial, logo wall or case-study count.
9. No eyebrow above a heading, no tracked-capital labels: labels, captions,
   tags and nav links are body face, a step smaller, untracked.
10. No middle-dot-joined meta strings, no arrows glued to link text, no
    decorative status dots.
11. No hue gradient, no card inside a card, no emoji as an icon, no drawn
    browser window.
12. The hero's headline, one sentence and primary action are visible at
    1280 × 800 without scrolling.
13. About 80 words on any one screen.
14. The container is capped and centred: gutters grow at 1920, measure does
    not.
15. Container width, column gap and radius each take one value per nesting
    level.
16. `sloplint --render` is not available in this environment; the Floor checks
    are done by hand against this list on every change.

## unslop — the passes, in order

1. **Spacing** — 4 px grid; same thing, same size; space shows grouping.
2. **Colour** — one tinted neutral ramp, three text roles, one accent used
   rarely; no hue gradients, glows or colour washes; hairline borders; depth
   from surface steps on dark.
3. **Icons** — one line set (the repo's own), one size, one stroke, 18 px,
   stroke 1.5; icons take their text role's colour.
4. **Copy** — plain, no exclamation marks, no trailing full stop on labels and
   short strings, no middle-dot meta strings, no unverifiable claims.
5. **Type** — Vazirmatn for Persian and Latin; weights 400, 500 and 600 at
   most; hierarchy from size and colour; `tabular-nums` for figures.
6. **Layout** — asymmetric split hero (text one side, the figure the other);
   one primary and at most one secondary action in the hero.
7. **Details** — nested radii (controls 8, cards 12, panels 16); chips instead
   of pills; quiet counts as text.
8. **Visuals** — the aurora blobs, gradient text and gradient covers go; the
   hairline figure is the one visual moment.
9. **Motion** — no loops (no marquee, no drifting blobs, no pulse); colour,
   border, opacity and transform only; named transitions; one reveal.

## What came from where

| Source | What is used |
| --- | --- |
| **astryx** (Meta) | Installed (`@astryxdesign/core`, `@astryxdesign/theme-neutral`, `@stylexjs/stylex`); its CSS layers and `Theme` provider wrap the app (`components/providers.tsx`), so Astryx components can be adopted screen by screen. |
| **hairline** (Lucas Marques) | The hero's signature figure (`Branches`), themed with the site's own ink tokens through `--hairline-*`. |
| **unslop** (Damir Sokolovsky) | The direction above and the nine passes applied to every screen. |
| **hallmark** (Together AI) | The Floor, listed above as binding rules. |
| **21st** (serafimcloud) | Its registry pattern: components live in the repo and are copied in, not installed from a closed package. Followed by hand — `components/ui/` holds the primitives the site owns. |

## Motion and interaction (ui-ux-pro-max + hyperframes-animation)

Motion is kept small and named, so it explains a change instead of decorating
one. Rules applied:

| Where | Rule | What it does |
| --- | --- | --- |
| `components/reveal.tsx` | hyperframes `spring-pop-entrance` | Cards, the timeline and the hero figure arrive by a spring scale 0.98 → 1 with a 10 px rise, once. |
| `components/reveal.tsx` | hyperframes `waterfall-entry` (words) | The hero headline arrives word by word, each word starting before the last settles; the whole cascade is capped under 0.5 s. Persian is split by word only. |
| `components/reveal.tsx` | ui-ux-pro-max motion.csv #4/#5 | Scroll reveals stay 8–16 px, 300–400 ms, `cubic-bezier(0.22, 1, 0.36, 1)`, once per element, ≤ 0.1 s per list item. |
| `components/counter.tsx` | hyperframes `counting-dynamic-scale` (value side) | Numbers tween once with `tabular-nums` so the column never shifts. |
| `components/ui/button.tsx`, `contact-form.tsx` | hyperframes `press-release-spring` (short form) | Controls compress to 0.98 on press, colours change in 150 ms — transform, colour, opacity only. |
| `lib/theme.tsx` | hyperframes `theme-crossfade-morph` (via CSS) | Toggling light/dark crossfades the whole palette for 220 ms; the transition class is removed right after, so nothing transitions the rest of the time. |

UX pass (ui-ux-pro-max priority order):

- **Touch targets** — navbar links, footer links, contact rows and form fields
  are at least 44 px tall (`min-h-11`).
- **No zoom on focus** — form fields are 16 px (`text-base`).
- **Colour tokens** — the error state uses `--danger`, no palette literal.
- **Contrast** — body, muted and accent text were measured above 4.5:1 in both
  themes; borders and focus rings come from tokens.
- **Text layout** — headings use `text-balance`, long paragraphs `text-pretty`.
- **Toast** — centred with `inset-x-0 mx-auto w-fit`, so it centres in RTL and
  LTR alike; it rises 8 px instead of 24.
- **No-JS and reduced motion** — every reveal carries `data-reveal`; a
  `<noscript>` style shows it in its final state, and `prefers-reduced-motion`
  turns every animation to its end state.

## Stages

1. Direction, tokens, Astryx wiring, the hairline signature figure, Floor and
   pass sweep across the existing components. *(done)*
2. Motion and UX refresh with ui-ux-pro-max and hyperframes-animation. *(done)*
3. Screen by screen, Astryx components replace the hand-rolled primitives
   (`Button`, `Card`, `Badge`, `Stack`, `Heading`, `Text`) where they fit.
4. Blog, contact form and OG cards review, and a fresh-context pass over each
   screen against the Floor.

## 2027 editorial pass — components and rules

The founder-identity pass keeps the ledger palette (warm paper, ink, one seal
red) and adds a typographic system on top of it.

| Rule | Where | Why |
| --- | --- | --- |
| `.display` / `.display-2` / `.statement` | `app/globals.css` | One display scale, clamped with `vw` so a headline never needs a per-breakpoint override. |
| `.eyebrow` | `app/globals.css` | Editorial label. Tracking is Latin-only — letter-spacing breaks Persian joins, so `[dir="rtl"]` resets it. |
| `.hero-wash`, `.grain` | `app/globals.css` | Two soft washes and a hairline grid behind the hero; a static inline noise over the page. Both pure CSS, both static. |
| `components/magnetic.tsx` | primary CTAs | Pointer-fine only, springs back on leave, plain wrapper under reduced motion. |
| `components/reveal.tsx` → `MaskReveal` | Hero headline | Words rise out of a clipped window; split by word, never by character. |
| `components/process-flow.tsx` | home §03 | Seven steps, each proved by a real venture and linked to its case study — no invented examples. |
| `components/timeline.tsx` | home §05 | Milestone rail on desktop (`lg+`), vertical ledger on mobile; both from one sorted list. |
| `components/projects-grid.tsx` | home §06, `/projects` | Asymmetric 6-column grid (4/2) — every card is a door to `/[locale]/work/[slug]/`. |
| `app/[locale]/work/[slug]/page.tsx` | case studies | Built from `lib/data.ts` only: narrative, facts ledger, previous/next venture, own metadata and OG image. |
| `components/trust-bar.tsx` | home | Marquee that pauses on hover and focus; the duplicate half is hidden from assistive tech and under reduced motion. |
| `components/navbar.tsx` | all pages | Monogram, active-route rule, full-height sheet under `lg` (Esc closes, page scroll locks, links close it). |

Numbers shown anywhere on the site are the résumé's own: 11+ products, 17+
years since 1387, 9 founder roles, 300K registered users on the largest
product, 5 cities served by FerzFood. Nothing is estimated or rounded up.

