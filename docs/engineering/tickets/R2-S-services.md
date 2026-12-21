# R2-S — Services index (Online marketing platforms)

Owns: `src/components/sections/platforms.tsx`, new `src/components/sections/platforms/**`, `src/components/text-fx/kinetic-rows.tsx`.

User: "you must see every service we offer". Content now has `t.services` (10 items: title, body, tags, href) and
`t.servicesCta`. Background `bg-navy`.

Build:
- Header: `t.eyebrow`, `t.heading` (big), `t.quote` short.
- Keep ONE kinetic row (the moving platform names) as a decorative band — smaller than now — or drop it if crowded.
- **Service index** (the star): a numbered list 01–10, full-width rows separated by hairlines (`border-line-dark`).
  Each row: number (gold, tabular), title (display, large ~clamp(1.6rem,3vw,2.8rem)), tags as small chips, arrow.
  Hover / focus (desktop): row background fills with a gold sweep from left (scaleX), text turns navy,
  body text (`body`) slides open under the title (height auto via grid-rows trick), arrow rotates -45°.
  On scroll, rows stagger in (y + opacity). Whole row is a link to `href`.
- Mobile: rows stay, body always visible but clamped to 2 lines.
- Footer of section: `t.servicesCta` as gold ButtonLink.
