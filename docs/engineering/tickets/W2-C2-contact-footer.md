# Ticket W2-C2 — Contact (S10) + Footer (S11) + Floating contact (S12)
Read `docs/engineering/PLAN.md`, `_W2-common.md`, `docs/engineering/MOTION.md` (Primitives WeightWave, TextPressure; Scenes S10–S12).
References: `docs/reference/text-pressure.jpg`, `weight-wave.jpg`.

**Your files (exclusive):** `src/components/sections/contact.tsx`, `src/components/sections/contact/**`,
`src/components/sections/site-footer.tsx`, `src/components/sections/site-footer/**`,
`src/components/sections/floating-contact.tsx`, `src/components/sections/floating-contact/**`,
`src/components/text-fx/weight-wave.tsx`, `src/components/text-fx/text-pressure.tsx`.

## Tasks
1. **Primitives** `WeightWave`, `TextPressure` per MOTION.md. Use `font-sans` (Anuphan, variable `wght` 100–700) via `style.fontVariationSettings = "'wght' N"` on grapheme spans (refs, rAF). Pause rAF when off-screen (`IntersectionObserver`/`useInView`).
2. **Contact `#contact` (gold band, ink text)** — S10. Content: `t.eyebrow`, `t.heading` (h2, `SectionHeading tone="light"`), `t.display` (TextPressure, aria-hidden), `t.body`, `t.form.*`, `t.phoneLabel`, `t.lineLabel`; phone/LINE from `site`.
   - Form: client component in `contact/`. Native validation (`required`, `type="email"`, `type="tel"`), labels bound with `htmlFor`. Submit → `preventDefault`, show `t.form.demoNote` in `aria-live="polite"`, reset. Privacy line under the button (small, fog).
   - Eyebrow color on gold: use `text-ink/70` (fog fails contrast on gold).
3. **Footer (night)** — S11. Content: `t.blurb`, `t.columns`, `t.addressHeading`, `t.copyright`, `t.legal`; `site.address[locale]`, `site.phone`, `site.line`, `site.social`; `logoWhite` from `@/content/assets`. WeightWave word "COTACTIC" (decorative, aria-hidden; the brand name literal is allowed here).
   - `<footer>` landmark; column labels are `<p className="eyebrow">`, not headings.
4. **Floating contact** — S12. Content: `t.label` (button aria-label), `t.phone`, `t.line`; links from `site`. Hide while `#contact` is in view (IntersectionObserver on `document.getElementById("contact")`).

## Robustness
- Gold band contrast: all text `ink` / `ink/70`; focus ring on gold = 2px `ink` (override locally with `focus-visible:outline-ink`).
- Reduced: TextPressure static 500, WeightWave static 600, floating button no slide animation.

## Checks / report
See `_W2-common.md`.
