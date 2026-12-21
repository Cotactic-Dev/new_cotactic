# Ticket W2-A — About (S2) + Platforms (S3)
Read `docs/engineering/PLAN.md`, `_W2-common.md`, `docs/engineering/MOTION.md` (Primitives ScrollLit, InlinePhotos, KineticRows; Scenes S2, S3).
References: `docs/reference/scroll-lit.jpg`, `inline-photos.jpg`, `kinetic-rows.jpg`.

**Your files (exclusive):** `src/components/sections/about.tsx`, `src/components/sections/about/**`,
`src/components/sections/platforms.tsx`, `src/components/sections/platforms/**`,
`src/components/text-fx/scroll-lit.tsx`, `src/components/text-fx/inline-photos.tsx`, `src/components/text-fx/kinetic-rows.tsx`.

## Tasks
1. **Primitives** `ScrollLit`, `InlinePhotos`, `KineticRows` — generic, per the MOTION.md table. All Thai-safe via `splitWords`.
   - ScrollLit: one `useScroll` per paragraph; per-word opacity via `useTransform` on index windows (avoid one hook per word if >150 words — a single motion value + CSS var per word `--i` with `opacity: clamp(...)` via `calc` is fine). Highlights = substring phrases: mark words whose character range falls inside a highlight occurrence.
   - InlinePhotos: `RichPart` from `@/content/types`. Pills: `next/image` inside a `span` `inline-block align-middle rounded-full overflow-hidden` sized in `em`; `sizes="160px"`. Text parts and pills flow in one paragraph and wrap naturally.
   - KineticRows: items are `ReactNode` so the section passes words and icon pills. Each row: `motion.div` with `x` from section scroll progress; duplicate items enough to cover the travel (≈ 2× viewport width) so no empty gap shows. `aria-hidden` on the rows; the section provides an sr-only list of the platforms/words.
2. **About `#about` (navy)** — S2. Content: `t.eyebrow`, `t.heading` (h2), `t.statement`, `t.paragraphs`, `t.highlights`, `t.cta`, `t.mediaLabel`, `t.media`.
3. **Platforms `#platforms` (night)** — S3. Content: `t.eyebrow`, `t.heading`, `t.quote`, `t.rows` (word items → display text; platform items → icon pills; `outlineIndex` item → outline). Platform aria-labels: "Facebook", "Instagram", "Google", "YouTube", "TikTok", "LINE", "LinkedIn", "X" (brand names, not copy).

## Robustness
- ScrollLit/InlinePhotos SSR: all text is in the HTML. The dimmed/closed start state may be server-rendered (these sections are below the fold), but under reduced motion the final state must render with no flash.
- Reduced motion: lit, pills open, rows static (centered, wrapped, no overflow).

## Checks / report
See `_W2-common.md`.
