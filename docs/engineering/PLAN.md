# Build plan — roles, ownership, rules

**Lead engineer:** Claude Code — scrape, content contract, tokens, platform (routing/i18n/fonts), tickets, review, checks, browser QA.
**Builders:** Codex agents — one ticket each, exclusive file ownership, each in its own git worktree.

Sources of truth (read before coding):
1. `AGENTS.md` — Next.js **16**: APIs differ from older versions. Check `node_modules/next/dist/docs/` before using a Next API.
2. `DESIGN.md` — tokens, type, layout, a11y/SEO rules.
3. `docs/engineering/MOTION.md` — engine rules + the scene for your section, and the text-fx primitive specs.
4. `src/content/types.ts` + `home.th.ts` / `home.en.ts` — ALL copy, images, the heading outline. Read-only.
5. `docs/reference/<technique>.jpg` — frames from the reference video for your techniques (6 frames, left→right, top→bottom = time).
6. `docs/scrape/HOME.md` — what the live site has today.

## Architecture

```
src/proxy.ts                                     lead — / → /th (or /en)
src/app/[lang]/layout.tsx, page.tsx, globals.css  lead — fonts, metadata, section order
src/content/*                                    lead — types, th/en dictionaries, assets, site facts
src/lib/split-text.ts (+ test)                   lead — Thai-safe word/grapheme splitting (MUST be used by every per-word/letter effect)
src/lib/utils.ts                                 lead — cn()
src/components/shared/*                          lead — Section, SectionHeading, ButtonLink, JsonLd, SmoothScroll
src/components/ui/{button,marquee}.tsx           vendor (shadcn / Magic UI) — read-only
src/components/text-fx/<name>.tsx                ticket-owned reusable text effects ("use client")
src/components/sections/<name>.tsx               one per section (Server Component), ticket-owned
src/components/sections/<name>/*                 that section's client/motion helpers
```

Every section component has the signature `export function X({ t, locale }: SectionProps<"key">)` (see stubs).
`page.tsx` passes `t = getHome(lang)[key]`. Do not change the signature or the export name.

| # | File | Export | id | Background | Content key | Ticket |
|---|---|---|---|---|---|---|
| — | `site-nav.tsx` | `SiteNav` | — | transparent → night/80 blur | `nav` | **H** |
| 1 | `hero.tsx` | `Hero` | `top` | night | `hero` | **H** |
| 2 | `about.tsx` | `About` | `about` | navy | `about` | **A** |
| 3 | `platforms.tsx` | `Platforms` | `platforms` | night | `platforms` | **A** |
| 4 | `process.tsx` | `Process` | `process` | navy | `process` | **P** |
| 5 | `beliefs.tsx` | `Beliefs` | `why` | ivory | `beliefs` | **P** |
| 6 | `results.tsx` | `Results` | `results` | navy | `results` | **R** |
| 7 | `clients.tsx` | `Clients` | `clients` | ivory | `clients` | **R** |
| 8 | `insights.tsx` | `Insights` | `insights` | navy | `insights` | **C1** |
| 9 | `testimonials.tsx` | `Testimonials` | `testimonials` | night | `testimonials` | **C1** |
| 10 | `contact.tsx` | `Contact` | `contact` | gold | `contact` | **C2** |
| — | `site-footer.tsx` | `SiteFooter` | — | night | `footer` | **C2** |
| — | `floating-contact.tsx` | `FloatingContact` | — | — | `floating` | **C2** |

text-fx primitives and their owners (MOTION.md §Primitives has the specs):

| Primitive file (`src/components/text-fx/`) | Technique (reference sheet) | Owner | Also used by |
|---|---|---|---|
| `scroll-lit.tsx` | scroll-lit paragraph | A | — |
| `inline-photos.tsx` | inline photos | A | — |
| `kinetic-rows.tsx` | kinetic rows | A | — |
| `flip-letters.tsx` | 3D flip letters | P | — |
| `outline-fill.tsx` | outline fill | P | — |
| `number-roll.tsx` | number roll | R | — |
| `letter-dodge.tsx` | letter dodge | C1 | — |
| `ink-bleed.tsx` | ink bleed | C1 | — |
| `signature-draw.tsx` | signature draw | C1 | — |
| `weight-wave.tsx` | weight wave | C2 | — |
| `text-pressure.tsx` | text pressure | C2 | — |

The hero photo mask lives in `sections/hero/` (H) — it is a scene, not a reusable primitive.
No ticket imports another ticket's text-fx (they are built in parallel).

## Content decisions (lead)

- TH is the default locale (`/th`), EN at `/en`; `/` redirects. Language switch = link to the other locale's same page.
- Copy is the live site's, trimmed of long SEO prose. Internal pages not built yet link to `#`.
- Contact form is **UI-only**: no backend. Submit → prevent default, show `t.form.demoNote`. Phone/LINE are real links.
- No mascots, no mourning popup, no cookie banner in this concept.

## SEO rules

- Exactly one `<h1>` = `hero.h1`. Each section `<section id aria-labelledby="<id>-title">` with one `<h2 id="<id>-title">`
  (use `SectionHeading` or the same markup). h3 for step/belief/case/article/testimonial titles.
- Images: `next/image` with alt/width/height from content; `sizes` always; decorative → `alt=""`.
- External links (`http…`) `target="_blank" rel="noopener"` (ButtonLink does it).

## Rules for every builder

1. Touch **only** files your ticket lists. Anything else → "Requests for lead" in your report.
2. **No network:** no `npm install`. Available: next 16, react 19, tailwind v4, `motion/react`, lenis, radix-ui,
   lucide-react, `@icons-pack/react-simple-icons`, `@/components/ui/{button,marquee}`, `cn`, `splitWords`/`graphemes`.
3. **Do not run `next build` / `next dev`** (dev server is Docker on :3600; the lead does browser QA).
   Verify with `npx tsc --noEmit` and `npx eslint <your files>`. Run `npx next typegen` first if `PageProps` is missing.
4. Server Components by default; `"use client"` only in text-fx files and small helpers under `sections/<name>/`.
5. Every visible string from `t` (content) — no hard-coded copy (aria-hidden decorative glyphs like "↗" are fine).
6. Tokens only (DESIGN.md §1). No hex, no `gray-*`/`slate-*`, no arbitrary colors.
7. Motion per MOTION.md: motion values (not React state) per frame; transform/opacity/clip-path/filter only;
   reduced-motion + `< lg` fallbacks; no horizontal overflow at 360px; Thai text via `splitWords`.
8. Do not commit. Finish with a short report: files changed, checks + results, deviations, requests for lead.
