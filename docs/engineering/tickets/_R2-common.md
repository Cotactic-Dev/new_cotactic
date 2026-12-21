# Round 2 — common rules (read with PLAN.md + DESIGN.md)

User feedback driving round 2: "the site must be stunning — we are a marketing agency; if our own site is not
outstanding, why would anyone hire us". Sections were too text-heavy and cramped.

- **Colors: CI only.** Backgrounds: `bg-navy`, `bg-navy-2`, `bg-paper`, `bg-mist`, `bg-gold`. No black, no ivory,
  no Tailwind default palette, no hex in components. Gold text only on navy; on light use gold *background* marker.
- **Breathing room:** max ~2 lines of body copy per block on desktop, big type, generous spacing
  (`py-24 lg:py-40` scale). If it feels crowded, remove — never shrink text to fit.
- **Motion:** `motion/react` + scroll-linked transforms like the existing text-fx. Respect reduced motion with
  `usePrefersReducedMotion` from `@/lib/use-reduced-motion` (NOT motion's `useReducedMotion` — it breaks hydration)
  plus `motion-reduce:` CSS. Below `lg` use a simple static or lightly animated layout.
- **Content:** read only from the `t` prop (`src/content/types.ts`). Do NOT edit `src/content/*`, `globals.css`,
  `page.tsx` or any file outside your ticket's ownership list. If you need a content change, write it in your report.
- **Thai text:** never split Thai by character; use `splitWords`/`graphemes` from `@/lib/split-text`. Thai headings
  need line-height ≥ 1.35.
- **No new packages.** No network. Do not run `npm install`, `next dev`, `next build`.
- Checks you must run: `npx tsc --noEmit` and `npx eslint <your files>`.
- Finish with a report: files changed, what you built, anything you could not do, content changes you want.
- Commit your work in this worktree: `git add -A && git commit -m "Ticket R2-X (Codex)"`.
