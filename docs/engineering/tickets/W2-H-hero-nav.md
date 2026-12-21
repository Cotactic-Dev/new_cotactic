# Ticket W2-H — Hero photo mask (S1) + Nav (S0)
Read `docs/engineering/PLAN.md`, `_W2-common.md`, `docs/engineering/MOTION.md` (rows S0 and S1). Reference: `docs/reference/photo-mask.jpg`.

**Your files (exclusive):** `src/components/sections/hero.tsx`, `src/components/sections/hero/**`,
`src/components/sections/site-nav.tsx`, `src/components/sections/site-nav/**`.

## Tasks
1. **Hero `#top` (night)** — implement S1 exactly. Content: `t.maskWord`, `t.image`, `t.kicker`, `t.h1`, `t.sub`, `t.cta`, `t.scrollHint`, `t.revealEyebrow`, `t.revealLine`.
   - The mask word is decorative (the masked photo layer is `aria-hidden` except for the image alt on the full photo); the real `<h1>{t.h1}</h1>` is in the DOM, readable in SSR, white, font-display, uppercase.
   - Mask approach (do NOT use SVG `<text>` and do NOT scale a wrapper — the photo must stay still): one full-bleed `next/image` (`fill`, `object-cover`, `preload`, `sizes="100vw"`, alt from content) inside a div masked with CSS `mask-image: url(/images/brand/cotactic-word.svg)` (+ `-webkit-mask-image`, `-webkit-mask-repeat`, `-webkit-mask-size`, `-webkit-mask-position`). Only `mask-size` and `mask-position` are scrubbed, from motion values written to CSS vars (`--ms`, `--mx`, `--my`) via `useMotionTemplate` or `style`. Viewport size from a ResizeObserver ref (not state per frame).
   - Math (MOTION.md S1): `S0 = min(88vw, 1480px)`, `S1 = 1.15 * vw / 0.0291`; focal point F lerps (0.5,0.5) → (0.8354,0.5); `mask-position = (vw/2 - F.x*S, vh/2 - F.y*S/7.433)`. Note `mask-size` very large (≈ 55 000px) is fine for an SVG mask. Ease-in on S.
   - Acceptance: at progress 0.76 sample the four viewport corners — they show photo, not `night`.
   - Thin gold hairline progress at the bottom of the sticky frame (scaleX = progress) is welcome.
   - Reduced motion / < lg: no pin — static mask word with the photo inside, copy below/above; the reveal line can show under it as a normal paragraph.
2. **Nav (fixed)** — implement S0. Content: `t.links`, `t.cta`, `t.langLabel`, `t.menuLabel`, `t.closeLabel`; logo `logoWhite` from `@/content/assets` (next/image, height 28px, `priority`), link to `#top`.
   - Language switch: `<nav aria-label={t.langLabel}>` with two links `/th` and `/en` (labels "TH" / "EN" are allowed as literal decorative codes), current = `aria-current="true"` + gold underline. Use the `locale` prop.
   - Desktop ≥ lg: logo left, links center-right (Anuphan 14px, white/80 → white hover, gold underline grows from left), TH/EN, gold CTA pill (`ButtonLink`, small).
   - Mobile (< lg): logo + menu button (lucide `Menu`/`X`, `aria-expanded`, `aria-controls`) → full-screen sheet (night), links in display font 2.25rem staggered in, TH/EN and CTA at bottom; Esc closes; focus returns to the button; body scroll locked while open (set `document.documentElement.style.overflow = "hidden"`; Lenis autoToggle pauses).
   - Scroll behaviour from S0 via `useScroll` + `useMotionValueEvent` toggling a data attribute / class through a ref (state change only on threshold crossing is OK, not per frame).

## Robustness
- SSR at p=0 shows: kicker, mask word with photo, h1, sub, CTA — all visible (no opacity 0).
- No layout shift when the font loads (fixed viewBox + textLength).
- `<header>` landmark for the nav; skip link "Skip to content" is NOT required.

## Checks / report
See `_W2-common.md`.
