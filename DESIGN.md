---
name: Cotactic Media — home (premium motion concept)
description: Quiet, dark, premium agency site. Deep navy + a disciplined touch of brand gold. Big type does the talking; motion is typographic (18-text-animations reference) and scroll-scrubbed, never bouncy.
---

# DESIGN.md — Cotactic home

Brand facts from the live site (`docs/scrape/HOME.md`). Motion language from the "18 text animations"
reference video (`docs/reference/*.jpg`, one sheet per technique). The user asked for **luxury / premium**:
restraint, space, hairlines, one accent — and it must be *stunning*: this is an agency selling marketing; the site is the portfolio.
- **Glass nav:** floating liquid-glass pill (reference: horizonx.so) — see ticket R2-H. Not the live site's busy yellow bands and cartoon mascots.

## 1. Color — Cotactic CI only (user rule, round 2: no off-CI backgrounds such as near-black or warm ivory)

Tokens live in `src/app/[lang]/globals.css`. Never hard-code hex; never use Tailwind's default palette.

| Token | Hex | Role |
|---|---|---|
| `navy` | `#041936` | **brand navy** — page base, hero, services, results, testimonials, footer |
| `navy-2` | `#14263F` | CI raised navy — process, insights bands; cards on navy |
| `gold` | `#FED312` | **brand yellow** — CTAs, highlights (as marker background on light), active markers, contact band, one card per stack |
| `gold-soft` | gold 14% | chip tint on navy |
| `paper` | `#F6F8FB` | CI light — about, beliefs |
| `mist` | `#EFF1F3` | CI light 2 — clients |
| `ink` | `#0A1424` | text on light / gold |
| `fog` | `#8D9BB0` | secondary text on navy |
| `stone` | `#5A6577` | secondary text on light |
| `line-dark` / `line` | white 12% / `#DDE2E9` | hairlines |

Gold text only on navy (≥ 18px or highlights). On paper/mist, highlight with a gold *background* (marker) and navy text — never gold text on light.

Section rhythm: hero `navy` → about `paper` → services `navy` → process `navy-2` → beliefs `paper` → results `navy` →
clients `mist` → insights `navy-2` → testimonials `navy` → contact `gold` → footer `navy`.

## 2. Typography

- **Display — "Cotactic Font"** (`font-display`, brand face, one static weight, Thai + Latin). All h1/h2/h3,
  big numbers, kinetic rows. Uppercase for Latin display words (COTACTIC, platform rows, metrics labels).
  - H1 (hero): clamp(2.5rem, 6vw, 5.5rem). H2: clamp(1.875rem, 3.4vw, 3.25rem). Mega display (mask word,
    outline-fill, kinetic rows, contact display): clamp(4rem, 14vw, 13rem), line-height 0.9 (Latin) / 1.2 (Thai).
- **Text — Anuphan** (`font-sans`, variable 100–700, Thai + Latin). Body 16–17px / 1.7, weight 300–400 on dark.
  Weight-wave and text-pressure effects animate **Anuphan's `wght`** (the brand face is static).
- **Eyebrow** utility: 12px, 500, tracking 0.22em, uppercase, `fog` — always a `<p>`.
- Numbers: `tabular-nums` everywhere they roll.
- Thai: never letter-space Thai body text; never split Thai by code point (see `src/lib/split-text.ts`).

## 3. Layout & shape

- `container-page`: max 1320px, px 20 / 40 (lg).
- Sections: py 96–144px desktop / 72px mobile. Generous; premium = space.
- Radius: 0 for full-bleed photos; 20px (`rounded-lg`) for cards; pills `rounded-full` for buttons, chips and
  inline photos. Hairline borders (`border-line-dark`) instead of shadows on dark.
- Grid: 12 columns lg; most text blocks ≤ 60ch.
- Buttons: `ButtonLink` (`src/components/shared/button-link.tsx`) — gold pill (primary), ghost pill (secondary),
  ink pill (on gold/ivory). Arrow nudges on hover.

## 4. Imagery

- next/image everywhere with `sizes`. Hero photo `preload`. No staff/team photos on the home page (user, round 2).
- Logos (media, clients) are colored JPG-on-white → only on `paper`/`mist` bands, `grayscale` + `mix-blend-multiply`,
  color on hover. Case-study logos are round badges (320²) → show at 56–72px on dark.

## 5. Accessibility / SEO

- One `<h1>` (hero). Each section: `<section id aria-labelledby="<id>-title">` + one `<h2 id="<id>-title">`.
  Cards/steps/cases/articles/testimonials use `<h3>`. Eyebrows are `<p>`.
- Split-text effects: parent gets the full string (`aria-label` on a non-heading wrapper, or an `sr-only`
  copy inside the heading); animated pieces `aria-hidden`. Screen readers must read normal words.
- Focus ring: 2px gold, offset 3px. Contrast AA on every band, including text over photos.
- `prefers-reduced-motion` → every effect shows its final, readable state, no pinning, no scrub.
- `<html lang>` is the route locale; content comes only from `src/content/`.
