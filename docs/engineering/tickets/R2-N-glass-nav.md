# R2-N — Liquid-glass floating nav

Owns: `src/components/sections/site-nav.tsx`, `src/components/sections/site-nav/**`.

Reference (measured from horizonx.so): nav is a **floating pill**, `fixed`, `top: 0.75rem`, `left/right: 0.5rem`
(`md`: 1rem), `rounded-full`, `overflow-hidden`, padding `py-2.5 px-4 md:px-6`, 1px border white/25,
shadow `0 4px 24px rgb(0 0 0/.08), 0 0 1px rgb(0 0 0/.12)`. Inside, two stacked absolute layers:
1. `backdrop-blur-xl` (24px) layer,
2. highlight layer with inset shadows `inset 0 -1px 1px rgb(255 255 255/.5), inset 0 1px 1px rgb(255 255 255/.4)`.
Grouped controls sit in smaller inner glass pills (`rounded-full`, translucent fill, `backdrop-filter: blur(4px) saturate(1.2)`,
inset glow `inset 0 1px 0 rgb(255 255 255/.9), inset 0 0 10px rgb(255 255 255/.6)` — scale these down for a dark site).

Adapt for Cotactic (dark navy site): glass tint = navy at ~35–45% (`bg-navy/40`), border white/15, highlights white/25.
Max width ~1200px centred (`mx-auto`) on desktop instead of edge to edge. Layout: logo left · links in one inner pill
(centre) · TH/EN toggle + gold CTA pill right. Keep all existing behaviour (links, language switch, mobile menu,
focus states, `aria-*`). Mobile: pill with logo + menu button; menu opens as a glass panel under it.
On scroll down past the hero, pill can shrink slightly (scale/padding) — optional, subtle.
Make sure text stays legible over the bright hero photo (that is why the tint exists).
