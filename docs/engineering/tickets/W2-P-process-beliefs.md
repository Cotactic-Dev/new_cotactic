# Ticket W2-P — Process (S4) + Beliefs (S5)
Read `docs/engineering/PLAN.md`, `_W2-common.md`, `docs/engineering/MOTION.md` (Primitives FlipLetters, OutlineFill; Scenes S4, S5).
References: `docs/reference/flip-letters.jpg`, `outline-fill.jpg`.

**Your files (exclusive):** `src/components/sections/process.tsx`, `src/components/sections/process/**`,
`src/components/sections/beliefs.tsx`, `src/components/sections/beliefs/**`,
`src/components/text-fx/flip-letters.tsx`, `src/components/text-fx/outline-fill.tsx`.

## Tasks
1. **Primitives** `FlipLetters`, `OutlineFill` per MOTION.md (graphemes via `@/lib/split-text`).
   - FlipLetters: `AnimatePresence mode="popLayout"` keyed by text is fine; each grapheme `motion.span inline-block`, `backface-visibility: hidden`. Spaces preserved. Prop `trigger?: "inView" | "manual"` with `active`.
   - OutlineFill: per line two stacked copies (outline below, solid above with clip-path driven by a motion value → CSS var). Lines wrap? No — each line is one line (`whitespace-nowrap`), font-size chosen so the longest line fits 360px→1440px (`clamp` + `vw`); Thai lines included.
2. **Process `#process` (navy)** — S4. Content: `t.eyebrow`, `t.heading`, `t.steps[]` (`latin`, `title`, `body`), `t.cta`.
   - Active step index from scroll progress: `useMotionValueEvent` → set index state only when it changes (≤ 6 updates per pass — allowed).
   - Exactly six `<h3>` in the DOM (one per step), readable by screen readers in both layouts.
3. **Beliefs `#why` (ivory, ink text)** — S5. Content: `t.statement` (OutlineFill), `t.eyebrow`, `t.heading` (h2, `SectionHeading tone="light"`), `t.items` (h3 + body), `t.closingHeading` (large `<p>`), `t.closingBody`.

## Robustness
- Process at lg: the pinned frame must never show empty space; the counter, word and body change together.
- Reduced / < lg: static list; OutlineFill fully solid.

## Checks / report
See `_W2-common.md`.
