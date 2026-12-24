# SEM-PAGE — SEM hero + all bands except the wheel

Read `_SEM-common.md` first.

**Own (only these files):** `src/components/services/sem/sem-page.tsx` (replace the stubs; keep exports
`SemHero(props)` and `SemSections({ t, seoHref })` with their current props), and you may add
`src/components/services/sem/hero.tsx` and `src/components/services/sem/bands.tsx` (re-export from `sem-page.tsx`).
Do NOT touch `why-wheel.tsx` (SEM-WHEEL builds it in parallel) — just render `<SemWhyWheel t={t.why} counter={t.wheel.counter} />`
inside its section.

**Images:** `semPage` from `@/content/assets`.

**Bands, in order (backgrounds alternate):**
1. `SemHero` — same structure and look as `seo/hero.tsx` (navy→#163E71 gradient, gold glow, back link, eyebrow, h1
   `id="service-title"`, sub, `#contact` CTA). Right: `semPage.hero` in the paper card. Instead of metric cards, the
   three `formats` float as white chips around the card, each with a lucide icon (Search, PlaySquare/Video, Image) — no
   numbers. Under the hero grid: a row of the four `semPage.press` logos in small white rounded tiles (h ≈ 40px), no label.
2. Clients — mist. Heading `t.clients.heading` (SeoHeading light, centred) + a `Marquee` (`@/components/ui/marquee`)
   of the 12 `semPage.clients` logos (white circles, like the SEO clients band in `seo/seo-page.tsx`).
3. Why — navy. `<section aria-labelledby="sem-why-title" className="bg-navy text-white">` containing only
   `<SemWhyWheel …/>` (the wheel renders its own heading and spacing; give the section no vertical padding on lg).
4. Channels — paper. Heading `t.channels.heading` with `t.channels.sub` as the body. The eight `semPage.channels`
   icons as round white tiles (shadow, hover lift) in a row that wraps nicely on mobile; under them the
   `t.channels.services` as outline pills.
5. Intro — navy-2. Two columns lg: left `t.intro.heading` (h2), `t.intro.body`, then a card with `semPage.up` icon,
   `serviceTitle` (h3), `serviceBody`; right `semPage.intro` in a paper rounded card. Below: four industry cards
   (`t.intro.industries` + `semPage.industries` icons): icon tile, `name` as Latin eyebrow, `label` as h3, `body`.
   4 columns lg / 2 sm / 1 mobile. Then `t.intro.cta` as `btn-cotactic` → `#contact`.
6. SEO cross-link — a gold band: `t.seo.text` + arrow, the whole row a link to `seoHref` (internal, `next/link`).
7. Benefits — paper. Heading `t.benefits.heading`. Four items (`t.benefits.items` + `semPage.benefits` icons) as a
   2×2 grid with hairline dividers: big zero-padded number in `font-display`, icon tile, h3 title, body.
(Testimonials and Contact follow; the route renders them.)

Use `Reveal` (`@/components/shared/reveal`) for entrances like the SEO page. Keep the SEO page's calm, premium feel —
this page must look like the same site.

**Acceptance:** tsc + eslint clean; all copy from `t`; no horizontal overflow at 360; section ids/aria-labelledby set
for every band (`sem-clients-title`, `sem-channels-title`, `sem-intro-title`, `sem-benefits-title`).
