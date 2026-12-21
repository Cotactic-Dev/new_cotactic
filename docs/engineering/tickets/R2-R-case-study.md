# R2-R — Case study redesign (Results)

Owns: `src/components/sections/results.tsx`, `src/components/sections/results/**`, `src/components/text-fx/number-roll.tsx`.

User: "Case study — design it again". Current tabs feel like a dashboard. Background `bg-navy`.
Content unchanged (`t.cases` 4 brands with metrics, `t.stats`, `t.pull`, CTAs).

Build a **pinned horizontal case reel** (lg+, motion allowed):
- Section header `t.eyebrow` + `t.heading`.
- Sticky 100svh stage; vertical scroll drives a horizontal track of 4 large case "slides" (each ~80vw wide,
  rounded-3xl, `bg-navy-2`, hairline border). Each slide: brand logo on a white rounded tile, brand name huge
  in outline (`text-outline`) that fills as the slide centres, objective + channels as chips, and its metrics as
  giant numbers (number-roll counts up when slide becomes active) with label + note. One metric per slide gets a
  gold card treatment (the headline result).
- A progress indicator (01/04 counter + thin gold bar) bottom-left of the stage.
- After the reel: `t.stats` as three huge numbers in a row with hairline dividers, then `t.pull` (line1 small fog,
  line2 large) and both CTAs.
- Mobile / reduced motion: slides stack vertically (or horizontal snap-scroll), numbers static.
