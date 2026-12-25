# Hossein Yahyapour — Personal Brand Website

A production-quality, bilingual (FA/EN) personal brand + resume site for a serial
internet-business founder, built with **Next.js 15 (App Router) + TypeScript +
Tailwind CSS v4**, statically exported for free static hosting (GitHub Pages,
FreeMilk preview).

## Stack

| Concern | Choice | Why |
|---|---|---|
| Framework | Next.js 15, App Router, static export | SEO + speed, zero server cost |
| Styling | Tailwind CSS v4 (CSS-first tokens) | design tokens as CSS variables |
| Animation | Framer Motion | scroll reveals, counters, page feedback |
| i18n | Hand-rolled, typed dictionaries in `/[locale]` routes | FA (RTL) + EN (LTR) with static export, ~zero runtime cost |
| Icons | Inline Lucide-style SVGs (`components/ui/icons.tsx`) | no icon runtime dependency |
| Hosting | Static files | GitHub Pages workflow included |

Deliberate deviations from the brief: `next-intl` replaced by a 40-line typed
i18n layer (static-export-safe, no provider bloat); `shadcn/ui` primitives are
hand-rolled in `components/ui/` in the same API style without the CLI/runtime;
the blog is plain MDX files compiled at build time with `@mdx-js/mdx` (no
runtime framework or server).

## File structure

```
app/
  globals.css            design tokens, dark theme, hairline figure inks
  sitemap.ts, robots.ts  SEO routes (generated at build)
  [locale]/
    layout.tsx           root layout: fonts, theme script, nav, footer, JSON-LD
    page.tsx             Home: hero, trust bar, about teaser, bento, skills,
                         experience + projects previews, CTA
    about/page.tsx       editorial about, values, full facts + skills
    experience/page.tsx  full career timeline (10 ventures)
    projects/page.tsx    full project grid
    blog/page.tsx         writing list (empty-state message when no posts)
    blog/[slug]/page.tsx  one page per post, static, own metadata
    contact/page.tsx     contact form + direct channels
    og.png/route.tsx     share image for the home page (built at build time)
    blog/[slug]/og.png/route.tsx  share image per post
content/blog/<slug>/      one MDX file per language (fa.mdx, en.mdx)
assets/fonts/            Vazirmatn TTF files for the share images (OFL)
components/              section components + mdx.tsx (post body elements) +
                         page-transition.tsx (route view transitions) +
                         providers.tsx (Astryx theme, bound to the site's
                         light/dark state) + ui/
lib/
  data.ts               all résumé content (ventures, skills, contact) — edit here
  blog.ts               reads posts + frontmatter at build time
  og.tsx                draws a 1200×630 share image from a page title
  dictionaries/fa.ts    Persian copy (source of truth for the Dict type)
  dictionaries/en.ts    English copy
  i18n.tsx, theme.tsx   locale + theme providers
scripts/postbuild.mjs    copies out/fa/index.html → out/index.html (root entry)
.github/workflows/deploy.yml   builds and deploys to GitHub Pages
docs/design-system.md    full design system & UX specification
docs/design-direction.md  the direction the site is built to (unslop + hallmark),
                         and what each of the five reference repos contributes
```

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000 → /fa (Persian), /en (English)
npm run build      # static export to out/ (+ postbuild root copy)
```

## Deploy

**GitHub Pages:** push to `main` (or run the workflow by hand) — `.github/workflows/deploy.yml`
builds the static export and deploys `out/` to GitHub Pages. The custom domain
`128y.ir` is set by `public/CNAME`, and DNS for `128y.ir` and `www.128y.ir` points at
GitHub Pages, so no personal server is involved. Live at: `https://128y.ir/`

**Any static host (Vercel/Netlify/FreeMilk preview):** build with **no**
`NEXT_PUBLIC_BASE_PATH` and serve the `out/` directory.

## Personalization guide

1. **Content** — everything lives in `lib/data.ts` (ventures, skills, contact)
   and `lib/dictionaries/{fa,en}.ts` (all copy). Nothing is hardcoded in pages.
2. **Colors / theme** — edit the CSS variables at the top of `app/globals.css`
   (`:root` = light, `.dark` = dark). Accent color is `--accent`.
3. **Fonts** — swap the `next/font/google` imports in `app/[locale]/layout.tsx`
   (currently Vazirmatn + Inter).
4. **Profile photo** — the portrait lives at `public/founder-portrait.webp`
   (optimized from the JPG original by the `optimize-avatar` workflow) and is
   rendered with `next/image` via `components/founder-portrait.tsx`, placed
   between the two About paragraphs on the home page and the About page.
5. **CV file** — the résumé PDF lives at `public/resume.pdf` (bilingual FA/EN,
   served at `/resume.pdf`). The hero and the navbar show a "Download CV"
   button automatically: `lib/resume.ts` checks for the file at build time, so
   replacing the PDF is enough, and when the file is missing the button is left
   out so no visitor hits a 404.
   (Portrait optimization is handled by the `optimize-avatar` workflow.)
6. **Social links** — add real profile URLs in `components/footer.tsx`.
7. **Project screenshots** — replace the gradient monogram cover in
   `components/projects-grid.tsx` with an `<img>`/`next/image` per venture.
8. **Blog posts** — write a post as `content/blog/<slug>/fa.mdx` and
   `content/blog/<slug>/en.mdx`, each starting with `title`, `description` and
   `date` (`YYYY-MM-DD`) frontmatter. The list and per-post pages are generated
   at build time; a post needs both language files. With no posts, `/blog` shows
   a short message instead of an empty page.

### Content honesty note
All numbers and descriptions come from the résumé. The contact form opens the
visitor's mail client (no backend); testimonials section is intentionally not
rendered until real quotes exist — the pattern is ready in the design doc.

## Accessibility & performance

- WCAG 2.2 AA targets: skip-to-content link, semantic landmarks, `aria-current`
  nav state, labelled form fields with inline `role="alert"` errors, visible
  focus rings, `prefers-reduced-motion` fully honored, RTL via logical
  properties (`ps-`, `me-`, `start-` utilities).
- Core Web Vitals: static export, no layout-shifting animations (JS applies
  initial states), `font-display: swap` via `next/font`, lazy client bundles,
  form assets are zero-dependency.

## Future improvements (suggested next 3–5)

1. **Case-study pages** per venture (`/[locale]/work/[slug]`) generated from
   `lib/data.ts` — the timeline rows already link-ready.
2. **Testimonials** with real quotes, rendered from data once collected.
3. **Booking CTA** (Calendly) on the contact page for consulting calls.
