# SEM-WHEEL — "ทำไมต้อง COTACTIC" scroll wheel

Read `_SEM-common.md` first.

**Own (only these files):** `src/components/services/sem/why-wheel.tsx` (replace the stub; keep the export
`SemWhyWheel({ t, counter }: { t: SemContent["why"]; counter: string })`), and you may add
`src/components/services/sem/wheel-panels.tsx`. Return ONLY the inner content: SEM-PAGE renders the surrounding
`<section aria-labelledby="sem-why-title">` on a navy background. Your component renders the `<h2 id="sem-why-title">`
(with `SeoHeading` tone="dark" or equivalent) inside the sticky stage so the heading stays visible.

**Idea (technique borrowed from a reference, look must be ours):** a sticky stage. As the page scrolls, the four
numbers 01–04 travel along a large arc on the left like a dial; the active number sits at a fixed gold marker; the
middle shows the active item's title + body; the right shows a visual panel for the active item; a counter + progress
line at the bottom.

**Desktop (lg+ and motion allowed):**
- Track `relative h-[400svh]` (one viewport per item); stage `sticky top-0 h-svh`, content vertically centred with top
  padding for the fixed nav (~6rem). Must fit at 1366×640 and 1440×900.
- `useScroll({ target: track, offset: ["start start", "end end"] })`. Active index = `min(n-1, floor(p*n))`, set in
  `useMotionValueEvent` only when it changes (pattern: `src/components/sections/process/process-steps.tsx`, but WITHOUT
  `holdScrollFor`).
- Arc: an SVG circle (stroke `white/15`) whose centre sits off-screen left so only a ~70° slice shows at the left edge
  of the stage; fine tick marks every few degrees along it (white/20; ticks near the marker gold). Draw it yourself.
- Numbers: one per item, positioned on the arc with a per-item motion value from `useTransform(scrollYProgress)`:
  `angle_i = (i - p*(n-1)) * STEP` (STEP ≈ 16°), transform `rotate(angle) translateX(R) rotate(-angle)`, scale and
  opacity falling off with |angle| (active ≈ 1, neighbours ≈ 0.45, beyond ≈ 0). `font-display`, active gold-tinted.
- Fixed marker on the arc at angle 0: gold dot + thin gold ring.
- Middle copy: all four `h3`+`p` stacked in one grid cell; crossfade/slide with CSS transitions keyed by data attributes
  (compositor only), inactive ones `aria-hidden`/`inert`-style (pointer-events none). Title `text-3xl`, body `text-fog`.
- Right visual (`wheel-panels.tsx`): four CI-styled UI panels, one per item, swapped with a scale/opacity transition.
  Abstract shapes only — skeleton bars, icons (lucide), no text, no numbers, no logos. Panel chrome like the report panel
  in `seo/measure.tsx` (white/[0.04] card, rounded-[24px], window dots). Suggested:
  1. Digital Team: avatar circles + chat bubbles (one gold).
  2. Keyword: search pill + list rows of bars, one row highlighted gold with a check.
  3. Bidding: vertical bars, the lowest gold with a target/badge icon (no values).
  4. Landing page: browser wireframe — hero block, text bars, gold CTA pill.
  Give each a gentle idle float (CSS, motion-safe) at most.
- Bottom: `counter` with `{n}`/`{total}` filled (zero-padded `01 / 04`), and a thin progress line whose gold fill is
  `scaleX: scrollYProgress` (origin-left).

**Below lg, or reduced motion:** no sticky, no scroll effects. Heading, then a stacked list of four cards: number
(`01`), title, body, and the item's panel at a smaller size. Everything readable.

**Acceptance:** tsc + eslint clean; no state updates per frame; no scroll hold; no horizontal overflow at 360; the
section can be scrolled through in both directions and jumped over by an anchor link.
