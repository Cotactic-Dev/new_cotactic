# R3-C — "Let's grow" contact: clip-path reveal

Owns: `src/components/sections/contact.tsx`, `src/components/sections/contact/**` (keep `contact-form.tsx` behaviour),
`src/components/text-fx/text-pressure.tsx`, `src/components/text-fx/weight-wave.tsx` only if needed.
Read `_R2-common.md` first — all rules apply.

Reference effect (measured on a portfolio hero, "Available for work"): a full-viewport intro layer sits on top of a
giant wordmark. As the user scrolls, the intro layer is cut away from the bottom with
`clip-path: inset(0 0 X% 0)` where X goes 0% → 100%, while its content blurs 0 → 8px and fades slightly.
Under it the giant wordmark is revealed, fixed in place. On mobile / reduced motion: no clip (`clip-path: none`),
layers simply stack.

Build for Contact (lg+, motion allowed):
- Sticky stage, ~200svh scroll track, 100svh stage.
- **Back layer** (revealed): `bg-gold`, `t.display` ("Let's grow") HUGE — fills ~90vw, display font, navy ink,
  with the existing text-pressure (weight follows cursor) or weight-wave; a small eyebrow `t.eyebrow` above it.
- **Front layer** (clipped away): `bg-navy`, centred: small pill "● " + `t.eyebrow` (green-dot style but gold dot),
  `t.heading` big white, `t.body` fog, buttons (phone `tel:` and LINE from `@/content/site`, labels
  `t.phoneLabel` / `t.lineLabel`). Left and right edges: 3 small tilted floating cards each side (rounded-xl, white,
  shadow, slight rotation ±6°, gentle float animation) using images passed in — use the tiger service images from
  `@/content/assets` `serviceImages` (object-contain on paper tiles). Cards parallax up a little while clipping.
  `clip-path` driven by `useScroll` progress 0 → 0.7 → inset bottom 0% → 100%; content `filter: blur()` 0 → 8px.
- After the stage: the form section on `bg-gold` (existing `ContactForm`, two columns: short copy left, form card right),
  normal flow.
- Keyboard focus inside the front layer must keep it visible (if a front-layer button is focused, force clip none).
- Mobile/reduced: front layer (navy intro) → gold "Let's grow" block (static, smaller) → form.
