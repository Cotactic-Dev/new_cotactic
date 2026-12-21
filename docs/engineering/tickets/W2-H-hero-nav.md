# Ticket W2-H — Hero photo mask (S1) + Nav (S0)
Read `docs/engineering/PLAN.md`, `_W2-common.md`, `docs/engineering/MOTION.md` (rows S0 and S1). Reference: `docs/reference/photo-mask.jpg`.

**Your files (exclusive):** `src/components/sections/hero.tsx`, `src/components/sections/hero/**`,
`src/components/sections/site-nav.tsx`, `src/components/sections/site-nav/**`.

## Tasks
1. **Hero `#top` (night)** — implement S1 exactly. Content: `t.maskWord`, `t.image`, `t.kicker`, `t.h1`, `t.sub`, `t.cta`, `t.scrollHint`, `t.revealEyebrow`, `t.revealLine`.
   - The mask word is decorative (`aria-hidden`); the real `<h1>{t.h1}</h1>` is in the DOM, readable in SSR, white, font-display, uppercase.
   - Mask approach: inline `<svg viewBox>` sized to the viewport-wide word: `<defs><mask id>` (white `<text>` with `font-family: var(--font-cotactic)`, `textAnchor="middle"`, `dominantBaseline="central"`) and an `<image href={t.image.src} preserveAspectRatio="xMidYMid slice">` masked by it. Use `useId()` for ids. The `<image>` loads the original file — also render a hidden-until-needed full-bleed `next/image` (`preload`, `sizes="100vw"`) for the take-over phase. If SVG text measuring is unreliable before the font loads, keep the viewBox fixed (e.g. 1600×400) and size the text with `textLength` + `lengthAdjust="spacingAndGlyphs"` so it always fills the width.
   - Zoom: scale the whole `<svg>` (a motion `div` wrapper) with `transform-origin` from CSS vars `--zoom-x`/`--zoom-y` (default somewhere inside the solid stroke of the first "O"; tune so the zoom ends fully inside letter area → the photo covers the viewport). Ease-in mapping. At p≈0.7 cross-fade to the full-bleed photo.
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
