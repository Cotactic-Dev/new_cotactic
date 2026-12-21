# R3-S — Services as a "selected work" zig-zag

Owns: `src/components/sections/platforms.tsx`, `src/components/sections/platforms/**` (you may delete
`service-row.tsx` / `services.module.css` from round 2), `src/components/text-fx/kinetic-rows.tsx` (only if used).
Read `_R2-common.md` first — all rules apply.

User: the 10-row list is too long. Wants the style of a portfolio "Selected work" section. Reference layout
(measured): centered header (small pill label, 2-line heading, second line with a hand-drawn underline), then
**4 alternating rows**. Each row = a 2-col grid (`lg:grid-cols-2`, gap ~4rem): one side a large rounded panel
(`rounded-[2rem]`, aspect ~4/3, soft light gradient fill, overflow hidden), the other side a short 2-line headline,
centered vertically, where the FIRST word is gradient-coloured. Rows alternate panel right / panel left.
Inside the panel: a white floating **info card** (rounded-2xl, shadow) near the top centre showing an icon/initial,
title, subtitle and a 4-cell spec row (label over value, hairline dividers), and BEHIND/BELOW it a **horizontal strip
of small cards** (rounded-xl, white, shadow; image on top, caption row: name left, tag right) that drifts slowly
sideways (marquee-like, or scroll-linked x) and bleeds off both panel edges.

Content (new, already in `t`): `t.groups` (4 × `lead`, `rest`, `blurb`, `services` = indexes into `t.services`) and every
`t.services[i]` now has `image` (Cotactic tiger-mascot illustrations, transparent PNG ~520px wide; use `object-contain`
on a light tile, never crop the mascot).

Map it:
- Section `bg-navy`. Header: `t.eyebrow` as pill, `t.heading` (line break where natural), gold hand-drawn SVG underline
  under the heading's last line that draws in on view; `t.quote` small fog under it.
- Each group = one row. Headline side: `<h3>` with `lead` in a gold→white gradient text (`bg-clip-text`) and `rest`
  in white, display font, clamp(2rem,3.6vw,3.25rem); `blurb` under it in fog; a small text link list of the
  group's service titles (each → its `href`).
- Panel side: panel fill = CI only — `bg-paper` with a soft `navy-2`/gold radial glow (CSS gradients from tokens,
  no new colours). Info card shows the group's FIRST service: initial badge (gold circle with navy letter), title,
  `tags.join(" · ")` as subtitle, spec row = 4 cells: "Services" → count in group, "Channels" → first tag,
  "Focus" → second tag, "Report" → ✓ (labels can be hard-coded EN; fine for both locales).
  Card strip: one card per service in the group, repeated to fill (≥ 6 cards), image = `service.image`, caption
  = title + first tag. Cards link to `href`.
- Motion: rows fade/slide in on view; strip drifts continuously (CSS keyframes, pause on hover; reduced motion = static);
  info card lifts slightly on panel hover.
- After the rows: `t.servicesCta` as a ghost/outline pill button, centred.
- Mobile: single column (headline then panel), panel aspect 4/3 still, strip still drifts.
