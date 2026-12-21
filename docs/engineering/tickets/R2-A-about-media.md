# R2-A — About ("Cotactic Media คือ?") + As-seen-on marquee

Owns: `src/components/sections/about.tsx`, new `src/components/sections/about/**`, `src/components/text-fx/inline-photos.tsx`
(rename the component's meaning to inline *platform pills*; file name may stay).

Problem: the section is cramped — eyebrow, heading, big statement, two paragraphs, CTA and a large media logo grid all
fight. The media grid is far too prominent. No team photos (user rule).

Build (background `bg-paper`, text ink):
- Section padding big. Two-column on lg: left narrow column = `t.eyebrow` + a **rotating circular text badge**
  (`t.badge` on an SVG `textPath`, rotates with scroll progress, centre = Cotactic logo mark or a gold dot).
  Right wide column = `t.statement` as ONE big display statement (clamp ~2.5rem→4.5rem, max 3–4 lines) using the
  scroll-lit word reveal (words go from 20% to 100% opacity as you scroll), with **inline platform pills**
  for `{ platform }` parts: small rounded pills (~1.1em × 0.8em tall) in navy with the platform icon in white
  (`@icons-pack/react-simple-icons`: SiFacebook, SiGoogle, SiTiktok, SiInstagram, SiLine, SiYoutube; fallback a text label).
  Pills scale in from 0 as their word lights. `tone: "gold"` part = gold marker background behind ink text.
- Under the statement: `t.paragraphs[0]` (one line, stone), `t.highlights` as three outline chips, and `t.cta`.
- Drop `t.heading` visually if it duplicates the statement — render it `sr-only` as the h2 so semantics stay.
- **As seen on:** after the about content, a slim full-width marquee band (`bg-mist` or a hairline-bordered strip):
  small label `t.mediaLabel` left, logos (`t.media`) scrolling horizontally, grayscale, ~36–44px tall, colour on hover,
  pause on hover, reduced motion = static wrapped row. Reuse `src/components/ui/marquee.tsx`.
- Mobile: single column, statement ~2rem, badge smaller above it.
