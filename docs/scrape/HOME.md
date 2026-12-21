# Scrape — Cotactic home (WordPress + Elementor in container `cotactic_app`, http://localhost:8045/), 2026-12-21

Assets were copied out of the container's `wp-content/uploads` into `public/images/**` (see `src/content/assets.ts`).
Brand font `Cotactic-Font.ttf` (uploads/2024/02) → `src/app/[lang]/Cotactic-Font.ttf` (static, 1 weight, Thai + Latin, no `fvar`).

## Tokens observed

- Fonts: "Cotactic Font" everywhere (headings 500–600, uppercase Latin). Theme also ships SukhumvitSet + Montserrat.
- Colors: navy `#041936` (bands, nav), `#14263F` (raised), yellow `#FED312` (CTA pill, h1, highlights), light `#F6F8FB` / `#EFF1F3`.
- Layout: fixed navy nav (logo left, links + TH/EN + yellow "รับกลยุทธ์" pill right), city-skyline SVG hero with two tiger mascots,
  yellow quote band, icon grids, tabs/carousels for case studies, logo walls, blog cards, testimonial cards, multi-step lead form.
- The body element is the scroller (html overflow hidden) — we will NOT copy that. A mourning popup opens on load.

## SEO notes

- One `<h1>` ("DIGITAL MARKETING AGENCY") — good. But several h2s are duplicated (responsive copies), the
  case-study carousel is cloned in the DOM (every case twice), and many images have alt "Cotactic" / "Cotactic Customer".

## Content, in page order (Thai; full strings live in `src/content/home.th.ts`)

1. **Nav** — เกี่ยวกับเรา · บริการ (SEO, Google, Facebook, E-Commerce, Lead Gen, Lead Combo, WordPress, Consultant) · เครื่องมือ · บทความ · TH/EN · CTA รับกลยุทธ์.
2. **Hero** — h1 DIGITAL MARKETING AGENCY / "เอเจนซี่โฆษณาออนไลน์ ที่จะช่วยคุณเพิ่มยอดขายอย่างยั่งยืน" + goal select (Credential / Quotation / บรีฟงาน) + "ปรึกษาเราวันนี้", phone / LINE.
3. **As seen on** — 10 media logos (Post Today, MThai, Brand Buffet, Marketeer, Thairath, Marketing Oops, Smart SME, MGR, Bangkok Post, DesignRush).
4. **COTACTIC MEDIA คือ?** — positioning + long paragraph; phone mockup with tiger + social icons.
5. **Quote band (yellow)** — "เราเป็นเอเจนซี่การตลาด ที่มีความเชี่ยวชาญ…" + ONLINE MARKETING PLATFORMS icon row.
6. **6-step process** — รับฟัง · วิเคราะห์ · วางแผน · ลงมือ · ติดตาม · รายงาน.
7. **COTACTIC เชื่อว่า…** — 3 criteria cards; "ให้ COTACTIC เป็น DIGITAL MARKETING ที่ดูแลธุรกิจเหมือนเป็นทีมภายในของคุณ!" + paragraph.
8. **ผลลัพธ์ของธุรกิจที่ไว้ใจให้เราดูแล** — case carousel: KLAAS, Jetts Fitness (×2), L.P.N., Ditto with metrics + graphs; CTA ติดต่อเราตอนนี้ / ให้เราติดต่อกลับ.
9. **ประสบการณ์ร่วมงานกับธุรกิจชั้นนำ** — 47 client logos; stats 70+ แบรนด์ · 500+ แคมเปญ · 4X ยอดขาย.
10. **SEO prose** — 4 long paragraphs + service list (dropped in the concept).
11. **บทความ** — 3 latest posts + อ่านเพิ่มเติม.
12. **Lead CTA + testimonials** — 5 client quotes (Jetts, LH Bank, Chubb Life, APRTECH, Siamchai Tent) + 2-step form.
13. **Footer** — blurb, latest articles, links, address 1211 BB Building 54, Soi Sukhumvit 21, Bangkok 10110, tel 065 095 9544, socials, © 2026.

Contacts: tel 065-095-9544 · LINE https://line.me/R/ti/p/@cotactic · FB /cotactic · IG /cotactic · LinkedIn /company/cotactic.
