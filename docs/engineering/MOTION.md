# MOTION.md — typographic motion + scroll scenes

Goal: a premium agency page where **type is the motion**. Each section uses one technique from the
"18 text animations" reference video (`docs/reference/<technique>.jpg`: 6 frames, read left→right,
top→bottom as time). Copy the *idea and feel*, adapted to Cotactic's navy/gold and Thai text — never
the reference's colors, fonts or copy.

## Engine rules (all tickets)

- `motion/react`. Scroll: `useScroll({ target, offset })` → `scrollYProgress` → `useTransform` → `style`
  on `motion.*`, or a CSS variable (`style={{ "--p": p }}`) used via `calc()`.
  Optional smoothing: `useSpring(p, { stiffness: 140, damping: 30, mass: 0.4 })`.
- Animate only `transform`, `opacity`, `clip-path`, `filter` (blur ≤ 12px), `-webkit-text-stroke-color`/`color`
  on small elements, and `font-variation-settings` (weight effects only). Never width/height/top/left/margin.
  **No `useState` per scroll/pointer frame** — motion values or refs + rAF.
- Non-scrubbed transitions: `ease-expo` = `cubic-bezier(0.16,1,0.3,1)`, 0.5–1.0s. Stagger 0.03–0.06s per letter,
  0.06–0.1s per word. Triggered once with `useInView(ref, { once: true, amount: 0.4 })` unless stated.
- The **window** scrolls; Lenis smooths the wheel (`components/shared/smooth-scroll.tsx`). Never add
  `scroll-behavior: smooth`, never `scroll-padding` on html. Sticky needs no `overflow:hidden` ancestor —
  use `overflow-x: clip` (`Section` does).
- Server HTML shows the readable final state for above-the-fold copy (hero h1/sub/CTA never `opacity:0` in SSR).
  For below-the-fold reveals, SSR may render the "from" state only if a no-JS/reduced-motion path shows the text.
- Text splitting: **only** via `splitWords()` / `graphemes()` from `@/lib/split-text`. Render each word as
  `<span className="inline-block whitespace-nowrap">`, whitespace segments as plain `{" "}` text.
  Per-letter effects split graphemes *inside* each word. Pieces `aria-hidden`; full text on the parent
  (`aria-label` on a span/div wrapper, or an `sr-only` copy inside the heading).
- Fallbacks (mandatory): `useReducedMotion()` → final state, no pin, no scrub, no pointer effects.
  `< lg` (1024px): pinned scenes become normal flow unless the scene says otherwise; pointer effects off on
  touch (`(hover: hover)` media query). No horizontal overflow at 360px.

## Primitives (`src/components/text-fx/*`, `"use client"`, each one default-exports nothing — named export only)

Keep each primitive generic (props in, no content imports) so sections compose them.

| Primitive | Props (minimum) | Behaviour |
|---|---|---|
| `ScrollLit` | `text: string; highlights?: string[]; className?` | Paragraph whose words light up as you scroll: each word opacity `0.18 → 1` across `offset ["start 85%","end 55%"]` mapped by word index. Words inside a `highlights` phrase turn `text-gold` when lit. Reduced → all lit. (ref: `scroll-lit.jpg`) |
| `InlinePhotos` | `parts: RichPart[]; as?: "p"\|"div"; className?` | Big statement where `photo` parts render as rounded-full image pills (height ≈ 0.85em, width ≈ 2.2em, `object-cover`) inline with text; pills grow from width 0 → full (`scaleX` from left, 0.8s, staggered) when in view; `tone:"gold"` text is gold. Text parts word-reveal (y 0.4em→0, opacity 0→1, stagger). (ref: `inline-photos.jpg`) |
| `KineticRows` | `rows: { items: ReactNode[]; direction: 1\|-1; outlineIndex?: number }[]; className?` | Full-width rows of huge uppercase display words separated by pill "media" items; each row translates `x` with scroll (`direction` × ±18vw across the section pass) — rows move in opposite directions. Item at `outlineIndex` renders as outline text (`text-outline`). Rows overflow the viewport but the section clips (`overflow-x: clip`). (ref: `kinetic-rows.jpg`) |
| `FlipLetters` | `text: string; active?: boolean; className?` | Letters (graphemes) flip in on the X axis: `rotateX(-90deg) → 0`, `y 0.3em → 0`, opacity 0 → 1, stagger 0.035s, `transform-origin: 50% 100%`, parent `perspective: 600px`. When `text` changes (key on text), the old word flips out upward while the new flips in. `active` lets a parent trigger it. (ref: `flip-letters.jpg`) |
| `OutlineFill` | `lines: string[]; className?` | Huge display lines rendered as outline text (stroke = current color 1px); a solid copy is clipped on top and revealed left→right per line by scroll (`clip-path: inset(0 calc(100% - var(--p)*100%) 0 0)`), lines sequenced (line i fills over progress i/n → (i+1)/n). Reduced → solid. (ref: `outline-fill.jpg`) |
| `NumberRoll` | `value: number; decimals?: number; prefix?; suffix?; className?` | Odometer: each digit is a vertical strip 0–9 inside an `overflow:hidden` 1em-tall window, `translateY` to the target digit when in view (0.9–1.4s, ease-expo, digits staggered right→left). `tabular-nums`. SSR renders the final number (sr-only or real text) so it is readable without JS. (ref: `number-roll.jpg`) |
| `LetterDodge` | `text: string; className?; radius?: number` | Pointer-reactive headline: letters within `radius` (≈120px) of the cursor push away (translate along the cursor→letter vector, max 14px, plus slight rotate), spring back (`useSpring` per letter is fine; no React state per move). Only `(hover: hover)` and motion-safe; otherwise static. (ref: `letter-dodge.jpg`) |
| `InkBleed` | `text: string; className?` | Words resolve from ink-blur: `filter: blur(10px) → 0`, opacity 0 → 1, `letter-spacing` NOT animated; slight `scale 1.04 → 1`; stagger per word 0.05s when in view. (ref: `ink-bleed.jpg`) |
| `SignatureDraw` | `className?; play?: boolean` | A hand-drawn SVG flourish/underline (`<path>` you author, one continuous stroke, `stroke="currentColor"`, no fill) drawn with `pathLength 0 → 1` (1.2s) when in view or when `play` turns true. Decorative, `aria-hidden`. (ref: `signature-draw.jpg`) |
| `WeightWave` | `text: string; className?` | Anuphan variable weight: a wave of `wght` (300 → 700 → 300) travels across the letters continuously (sine over letter index + time via `useAnimationFrame`), set through `style.fontVariationSettings` on refs, not state. Pauses when off-screen. Reduced → static 600. (ref: `weight-wave.jpg`) |
| `TextPressure` | `text: string; className?` | Anuphan variable weight driven by cursor distance: letters near the pointer go to 700 and slightly wider (`scaleX 1.08`), far letters 200; smooth with lerp in rAF. No pointer/touch → a slow idle wave. Reduced → static 500. (ref: `text-pressure.jpg`) |

## Scenes (one per section)

| # | Section | Ticket | Mechanics |
|---|---|---|---|
| S1 | **Hero — photo mask** | H | lg + motion-safe: wrapper `h-[260svh]`, inner `sticky top-0 h-svh bg-night overflow-hidden`. **At rest (SSR, p=0):** the giant word `maskWord` ("COTACTIC", font-display, ≈ 15.5vw, centered) is filled with the hero photo — use an inline `<svg>` with a `<mask>`/`<clipPath>` made of `<text>` (inline SVG can use the page's web font via `font-family: var(--font-cotactic)`), the photo as `<image>`/`<foreignObject>`-free `<image href>` with `preserveAspectRatio="xMidYMid slice"`; or CSS `background-clip:text` on the word with the photo as background — pick the one that stays crisp at 40× scale (SVG preferred). Above the word: `kicker` eyebrow; below: real **h1**, `sub`, gold CTA and `scrollHint` — all readable in SSR. **0 → 0.15:** copy exits (y 0→-40px, opacity →0, blur →6px). **0.1 → 0.75:** the masked word scales up from 1 to ≈ 40 around a transform-origin placed **inside a letter counter/stem chosen so the zoom lands in solid letter area** (e.g. the inside of the first "O"'s stroke — tune with a CSS var), so the photo fills the viewport (ease-in: `p => p**2.2`). Meanwhile the photo itself counter-scales 1.25 → 1 (gentle). At ≈ 0.7 a full-bleed copy of the photo (plain `next/image`, opacity 0 → 1) takes over to avoid any edge artefacts. **0.75 → 1:** dark gradient at bottom + `revealEyebrow` + `revealLine` (display, white) rise in (y 30→0, opacity). < lg or reduced motion: static — word-masked photo at rest, copy below, no pin. The h1 stays the page's only `<h1>`. (ref: `photo-mask.jpg`) |
| S0 | **Nav** | H | Fixed, 72px. Over hero: transparent, white logo + links. After 80px: `bg-night/80 backdrop-blur border-b border-line-dark`. Hide on scroll down / show on up (`y -100% / 0`, 0.3s). Right side: TH/EN switch (two small links, active = gold underline, `aria-current`) + gold CTA pill. Mobile: menu button → full-screen night sheet (links large, display font, staggered y-in 0.05s), body scroll locked, Esc closes, focus trapped. |
| S2 | **About** | A | Two-part: (1) eyebrow + h2 left (cols 1–5) and the **InlinePhotos** statement large (clamp 1.75–3rem, display font) right; (2) **ScrollLit** paragraphs (lg: cols 6–11) + ghost CTA. Bottom: "As seen on" media strip on an inset ivory rounded-lg panel (logos grayscale/multiply, 10 logos wrap in 5×2 grid lg, 2-col mobile). |
| S3 | **Platforms** | A | Eyebrow + h2 centered, `quote` in fog under it. Then **KineticRows** (3 rows) full-bleed: words = `font-display uppercase text-white`, clamp(3.5rem,10vw,9rem); platform items = round pills (≈0.8em) `bg-navy-2` with the platform's simple-icon in white (`@icons-pack/react-simple-icons`: SiFacebook, SiInstagram, SiGoogle, SiYoutube, SiTiktok, SiLine, SiX; LinkedIn is in neither simple-icons nor lucide here → render a pill with the text "in" in font-display bold) with `aria-label`. Gold dot separators. |
| S4 | **Process — pinned flip** | P | lg + motion-safe: wrapper `h-[420svh]`, inner sticky `h-svh`. Left column: eyebrow, h2 (small, fog-white), step counter `0{n} / 06` (display, gold current digit), a vertical progress hairline (scaleY with progress). Center/right: the current step's `latin` word HUGE (display uppercase, clamp 4–10rem) via **FlipLetters** (changes as progress crosses each 1/6), Thai/EN `title` as `<h3>` under it, `body` paragraph (InkBleed-like fade is fine but must not import C1's primitive — plain motion). All six `<h3>` exist in the DOM for SEO (inactive ones visually hidden but present: `sr-only` list or stacked with opacity 0 + `aria-hidden` on the visual duplicates — keep exactly one readable `<h3>` per step). < lg / reduced: plain vertical list of six steps (number, latin, h3, body), FlipLetters on each latin word when in view. CTA at the end. |
| S5 | **Beliefs — outline fill** | P | `ivory` band, ink text. **OutlineFill** statement (3 lines, display, clamp(3rem,9vw,8.5rem), ink stroke/fill) scrubbed by the section pass (`offset ["start 75%","end 60%"]`). Under it: eyebrow + h2 (small), then 3 items as a hairline-separated row (`<h3>` title + body, numbers 01–03). Then a closing block: `closingHeading` (display, as `<p>` styled large — not a heading) + `closingBody`. |
| S6 | **Results — number roll** | R | navy. Header: eyebrow, h2, and the 3 `stats` large (NumberRoll, display, gold suffix) in a row with hairline dividers. Then the case studies: lg = horizontal **tabs** (brand names as buttons, `role="tablist"`) + one active case panel (logo badge, `<h3>` brand, objective/channels chips, metrics in a grid of NumberRoll values with label/note); switching tabs re-rolls numbers (key by case). Auto-advance every 6s while in view and not hovered/focused; pause on reduced motion. < lg: cases as a vertical stack (all visible). `pull` lines as a large quote (display) with `ctaPrimary` (gold) + `ctaSecondary` (ghost). Metrics with `text` ("TOP 1") render the text with a FlipLetters-free simple fade (do not import P's primitive). |
| S7 | **Clients** | R | ivory band. Eyebrow + h2 centered. 3 rows of logos with Magic UI `Marquee` (`@/components/ui/marquee`), rows alternate direction (`reverse`), 50–70s, `pauseOnHover`; logos 48–64px tall, grayscale + `mix-blend-multiply`, color on hover; edge fade mask (`mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)`). Extra scrubbed `x ±40px` per row by section progress. Reduced → static wrapped grid. |
| S8 | **Insights** | C1 | navy. h2 rendered with **LetterDodge** (sr-only copy for the real text inside the `<h2>`), `sub` in fog. 3 article cards (lg 3-col, mobile horizontal snap row 82vw): image (rounded-lg, scale 1.04 on hover), date · readTime eyebrow, `<h3>` title (2-line clamp), category chip; whole card is one link. `more` ghost link. |
| S9 | **Testimonials** | C1 | night. Eyebrow + h2. Sticky-ish editorial list: each testimonial = big quote (display font, clamp 1.5–2.5rem, white) via **InkBleed** when in view, then a row: logo badge (48px, rounded-full) + `<h3>` name + **SignatureDraw** flourish in gold under the name (plays when the quote finishes). Layout lg: two columns, left sticky heading, right list with hairlines; mobile: single column. |
| S10 | **Contact** | C2 | gold band, ink text. **TextPressure** on `display` ("Let’s grow"), huge (clamp 4–13rem, Anuphan 200–700, ink). Grid lg: left eyebrow, h2, body, phone + LINE links (ink pills / underlined); right the UI-only form on a `bg-night` rounded-lg card (white text): goal `<select>`, name, phone, email, company, consent checkbox, submit gold pill; labels visible; required fields; on submit `preventDefault` and show `form.demoNote` in an `aria-live="polite"` region. Inputs `bg-navy-2 border-line-dark`, focus ring gold. |
| S11 | **Footer** | C2 | night. Top: **WeightWave** on "COTACTIC" (decorative, `aria-hidden`, Anuphan, clamp 4–14rem, white/10 → subtle) spanning the width; then logo image, `blurb`, columns (`<h3>`s styled small... use `<p>` eyebrow-like labels, not headings — the footer must not add h3 noise: use `<p className="eyebrow">`), address in `<address>` (from `site.address[locale]`), phone, LINE, social links, legal links, copyright. |
| S12 | **Floating contact** | C2 | Appears after the hero (`scrollY > 100svh`, y/opacity 0.35s). One gold round button bottom-right (56px, `MessageCircle` icon, `aria-expanded`) → expands upward into two pills: Phone (`tel:`) and LINE (external). Esc / outside click closes. Hidden while the contact section is in view. |

## Acceptance

- 1440×900 top → bottom: every scene progresses continuously with the wheel; no pop-in except one-shot reveals.
- No horizontal scrollbar at 360 / 390 / 768 / 1366 / 1440.
- Anchors `#about #process #results #insights #contact` land correctly under the nav.
- Thai and English both look right (no broken Thai marks, no mid-word Thai line breaks).
- Reduced motion → static, fully readable page.
