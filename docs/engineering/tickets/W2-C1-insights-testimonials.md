# Ticket W2-C1 — Insights (S8) + Testimonials (S9)
Read `docs/engineering/PLAN.md`, `_W2-common.md`, `docs/engineering/MOTION.md` (Primitives LetterDodge, InkBleed, SignatureDraw; Scenes S8, S9).
References: `docs/reference/letter-dodge.jpg`, `ink-bleed.jpg`, `signature-draw.jpg`.

**Your files (exclusive):** `src/components/sections/insights.tsx`, `src/components/sections/insights/**`,
`src/components/sections/testimonials.tsx`, `src/components/sections/testimonials/**`,
`src/components/text-fx/letter-dodge.tsx`, `src/components/text-fx/ink-bleed.tsx`, `src/components/text-fx/signature-draw.tsx`.

## Tasks
1. **Primitives** `LetterDodge`, `InkBleed`, `SignatureDraw` per MOTION.md (Thai-safe splitting).
   - LetterDodge: one `pointermove` listener on the container (throttled to rAF); letters' centers cached on resize/scroll; each letter gets x/y motion values with springs. Not for touch (`matchMedia("(hover: hover) and (pointer: fine)")`).
   - SignatureDraw: author a tasteful single-stroke flourish path (an underline swash ~ 240×40 viewBox). `motion.path` `pathLength`.
2. **Insights `#insights` (navy)** — S8. Content: `t.eyebrow`, `t.heading` (h2 with LetterDodge visual + sr-only text), `t.sub`, `t.posts[]`, `t.more`.
3. **Testimonials `#testimonials` (night)** — S9. Content: `t.eyebrow`, `t.heading`, `t.items[]` (`name`, `quote`, `logo`). Quotes are `<blockquote>`; name in `<h3>` inside `<figcaption>`-like structure (use `<figure>`, `<blockquote>`, `<figcaption><h3>…`) — keep valid HTML.

## Robustness
- Cards: whole card clickable but only one link per card; focus ring on the card.
- InkBleed reduced → plain text.

## Checks / report
See `_W2-common.md`.
