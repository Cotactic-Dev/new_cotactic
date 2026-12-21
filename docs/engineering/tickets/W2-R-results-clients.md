# Ticket W2-R — Results (S6) + Clients (S7)
Read `docs/engineering/PLAN.md`, `_W2-common.md`, `docs/engineering/MOTION.md` (Primitive NumberRoll; Scenes S6, S7).
Reference: `docs/reference/number-roll.jpg`.

**Your files (exclusive):** `src/components/sections/results.tsx`, `src/components/sections/results/**`,
`src/components/sections/clients.tsx`, `src/components/sections/clients/**`,
`src/components/text-fx/number-roll.tsx`.

## Tasks
1. **Primitive** `NumberRoll` per MOTION.md. Digits from `value.toFixed(decimals)`; non-digit chars (".", ",") static. Each digit column = `span` with 10 stacked digits translated by `-digit * 1em` (or %) — `line-height: 1` and `height: 1em` window. Accessible: wrapper `aria-label` / sr-only text with `${prefix}${formatted}${suffix}`; columns aria-hidden. Optional `play` / `key` re-roll.
2. **Results `#results` (navy)** — S6. Content: `t.eyebrow`, `t.heading`, `t.stats`, `t.tag`, `t.objectiveLabel`, `t.channelLabel`, `t.cases[]` (`brand`, `logo`, `objective`, `channels`, `metrics[]`), `t.pull`, `t.ctaPrimary`, `t.ctaSecondary`.
   - Tabs: proper ARIA (`role="tablist"`, `tab` with `aria-selected`/`aria-controls`, `tabpanel`), arrow-key navigation. Panel content per case: logo (next/image 64px round), `<h3>` brand, objective + channels as label/value chips (`bg-gold-soft text-gold` for the value), metrics grid (2–4 cols): big NumberRoll (display, white, suffix gold) + label (white/85) + note (fog). Metric with `text` → show `text` (display) instead of NumberRoll.
   - Gold progress hairline under the active tab for the auto-advance timer (scaleX 0→1 over 6s, CSS animation is fine), paused on hover/focus/reduced motion.
3. **Clients `#clients` (ivory)** — S7. Content: `t.eyebrow`, `t.heading` (`SectionHeading tone="light" align="center"`), `t.logos` (split into 3 rows).

## Robustness
- Numbers readable without JS (SSR shows final values).
- No CLS when switching tabs (fixed min-height for the panel at lg).

## Checks / report
See `_W2-common.md`.
