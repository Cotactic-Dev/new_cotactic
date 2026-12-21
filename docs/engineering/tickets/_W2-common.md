# Wave 2 — shared rules (read with your ticket)

Foundation is merged (routing, fonts, tokens, content, stubs). Read `docs/engineering/PLAN.md`, `DESIGN.md`,
`docs/engineering/MOTION.md` (Engine rules + Primitives + your Scenes), `src/content/types.ts`, and the dictionaries
`src/content/home.th.ts` / `home.en.ts` for your section keys.

**Read-only for you (lead-owned):** `src/app/**`, `src/proxy.ts`, `src/content/**`, `src/lib/**`,
`src/components/shared/**`, `src/components/ui/**`, `package.json`, docs. Need a change there → "Requests for lead".
Other tickets are building other sections and other text-fx files **at the same time** — never touch or import them.

**Building blocks you must reuse (don't re-implement):**
- `Section` (`@/components/shared/section`): `<section>` with `overflow-x-clip`, py, optional container. Props: `contained`, `padded`, plus any section attrs (`id`, `aria-labelledby`, `className`).
- `SectionHeading` (`@/components/shared/section-heading`): eyebrow `<p>` + `<h2 id>`; `tone="dark"|"light"`, `align`.
- `ButtonLink` (`@/components/shared/button-link`): pill link; `variant="gold"|"ghost"|"ink"`; external links handled.
- `splitWords`, `graphemes`, `countWords` (`@/lib/split-text`) — the ONLY way to split text (Thai-safe). Read its header comment.
- `cn` (`@/lib/utils`). `site` (`@/content/site`) for phone/LINE/address/social. Types from `@/content/types`.
- Magic UI `Marquee` (`@/components/ui/marquee`). Motion: `motion/react`. Icons: `lucide-react`, `@icons-pack/react-simple-icons`.
- Images: `next/image` with content `src/width/height/alt` and `sizes`.

**Section contract:** keep the stub's export name and signature `({ t, locale }: SectionProps<"key">)`; keep `id` and
`aria-labelledby`. The section file stays a Server Component; put motion in `"use client"` files under
`src/components/sections/<name>/` or in your `src/components/text-fx/<primitive>.tsx`.

**Reference frames:** `docs/reference/<technique>.jpg` (6 frames, time = left→right, top→bottom). Match the feel, not the look.

**Quality bar:** premium and calm at 1440px (space, hairlines, one gold accent), correct at 360px with no horizontal
scroll, both `/th` and `/en` content (Thai lines must not break mid-word, marks never detached). Keyboard focus visible.
`prefers-reduced-motion` honoured (final state). No React state updates per scroll/pointer frame.

**Checks:** `npx next typegen` (once, if `PageProps` is missing), `npx tsc --noEmit`, `npx eslint <your files>`,
`npx vitest run`. No `next build`, no `next dev`, no `npm install`. Do not commit.
**Report:** files changed, checks + results, deviations from the ticket, requests for lead.
