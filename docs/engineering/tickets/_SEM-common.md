# SEM page (/our-services/sem/) — shared rules for SEM-WHEEL and SEM-PAGE

Read first: `DESIGN.md`, `docs/engineering/MOTION.md` (engine rules), `docs/scrape/SEM.md` (source content),
`src/content/types.ts` (`SemContent`), `src/content/assets.ts` (`semPage`), the `servicePage.pages.sem.sem` block in
`src/i18n/messages/th.json`, and `src/app/[lang]/our-services/[slug]/page.tsx` (SEM branch: renders `SemHero`,
`SemSections`, then the existing `Testimonials` and `Contact`).

**Style reference = the SEO page we already built** (same site, same language): `src/components/services/seo/*`
(`hero.tsx`, `seo-page.tsx`, `parts.tsx` → `SeoHeading`, `measure.tsx` panel chrome, `cases.tsx`). Reuse its classes,
spacing (`container-page`, `py-20 lg:py-28`, `rounded-[24px]`/`[28px]`, `eyebrow`, `btn-cotactic`, `font-display`,
`text-fog`, `border-line-dark`), and import `SeoHeading` from `../seo/parts` for section headings. Do not edit SEO files.

**Lead-owned / read-only:** everything outside the files your ticket lists (content, types, assets, th.json, route,
shared components, SEO components). Need a change → "Requests for lead" in your report.

**Rules**
- Every visible string comes from `t` (SemContent). No new copy, no invented numbers or figures. Decorative glyphs aria-hidden only.
- Colours: tokens only (navy, navy-2, gold, paper, mist, ink, fog, stone, line, line-dark, white). The two hero gradient
  hexes `#041936` / `#163E71` used in `seo/hero.tsx` are allowed. No gray-*/slate-*.
- Images: `next/image` with the asset's `src/width/height/alt` + `sizes`.
- Motion: `motion/react`; transform/opacity only; no React state per scroll frame (state only when an index changes);
  honour `usePrefersReducedMotion` (`@/lib/use-reduced-motion`). **Never hold, lock or intercept scrolling** (no
  `holdScrollFor`, no wheel/touch listeners, no `overflow:hidden` on body). Anchor jumps to `#contact` must pass through.
- No `overflow-hidden` on any ancestor of a `position: sticky` element (use `overflow-clip` / `overflow-x-clip`).
- No horizontal scroll at 360px. Thai must not break mid-word (`text-balance`/`text-pretty`, no forced widths that squeeze Thai).
- Server Components by default; `"use client"` only where needed.
- No network, no `npm install`, no `next dev`/`next build`. Checks: `npx tsc --noEmit`, `npx eslint <your files>`.
- Do not commit. Finish with a report: files changed, checks + results, deviations, requests for lead.
