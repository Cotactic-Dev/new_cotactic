# R2-T — Client voices redesign

Owns: `src/components/sections/testimonials.tsx`, `src/components/sections/testimonials/**`,
`src/components/text-fx/ink-bleed.tsx`, `src/components/text-fx/signature-draw.tsx`.

User: "Client voices isn't exciting enough". Background `bg-navy`. Content: `t.items` (5 × name, quote, logo).

Build — make it a moment:
- Big header `t.eyebrow` + `t.heading`.
- **Stacked card deck, scroll-driven** (lg+): a sticky stage with the 5 testimonial cards stacked like a deck,
  slightly rotated (−4°…4°) and offset. As you scroll, the top card flies off (translate up/left + rotate + fade) and
  the next one rises and straightens. Card = large rounded panel (`bg-paper` for most, ONE in `bg-gold`), huge
  opening quote mark in gold/navy, quote in display type ~clamp(1.5rem,2.6vw,2.4rem) with the ink-bleed reveal
  (blur→sharp per word) when it becomes the top card, client logo tile + name with signature-draw underline.
- A giant faint "“" or the word VOICES in outline behind the deck that moves with parallax.
- Counter 01/05 and dots.
- Mobile / reduced motion: horizontal snap carousel of cards with prev/next buttons (keyboard accessible).
