/** Shared image assets (paths + intrinsic sizes). Lead-owned. Logo alts are brand names, same in TH/EN. */
import type { Img } from "./types";

export const logoWhite: Img = { src: "/images/brand/cotactic-logo-white.webp", alt: "Cotactic Media", width: 725, height: 161 };

export const heroPhoto = { src: "/images/hero/mascot.webp", width: 2560, height: 1440 };
/** Home hero: mascot on a beanbag (transparent) and the glass Cotactic mark (transparent), both Cotactic's own art. */
export const heroMascot = { src: "/images/hero/mascot-beanbag.webp", width: 1200, height: 1145 };
export const heroLogoGlass = { src: "/images/hero/logo-glass.webp", width: 1400, height: 1152 };

export const team = {
  hero: { src: "/images/team/team-hero.webp", width: 2400, height: 1544 },
  villa: { src: "/images/team/team-villa.webp", width: 1600, height: 900 },
  beach: { src: "/images/team/team-beach.webp", width: 1600, height: 900 },
  office: { src: "/images/team/team-office.webp", width: 1600, height: 1200 },
  kitchen: { src: "/images/team/team-kitchen.webp", width: 1600, height: 1200 },
};

/** Team portraits (720×720), keyed by slug. Alt text lives with the name in the messages. */
export const people = {
  nc: { src: "/images/team/nc.webp", width: 720, height: 720 },
  jean: { src: "/images/team/jean.webp", width: 720, height: 720 },
  beau: { src: "/images/team/beau.webp", width: 720, height: 720 },
  ice: { src: "/images/team/ice.webp", width: 720, height: 720 },
  ploy: { src: "/images/team/ploy.webp", width: 720, height: 720 },
  mac: { src: "/images/team/mac.webp", width: 720, height: 720 },
  zen: { src: "/images/team/zen.webp", width: 720, height: 720 },
  beem: { src: "/images/team/beem.webp", width: 720, height: 720 },
  boy: { src: "/images/team/boy.webp", width: 720, height: 720 },
  got: { src: "/images/team/got.webp", width: 720, height: 720 },
  pear: { src: "/images/team/pear.webp", width: 720, height: 720 },
  angie: { src: "/images/team/angie.webp", width: 720, height: 720 },
  breeze: { src: "/images/team/breeze.webp", width: 720, height: 720 },
  ken: { src: "/images/team/ken.webp", width: 720, height: 720 },
  tok: { src: "/images/team/tok.webp", width: 720, height: 720 },
};

export const media: Img[] = [
  { src: "/images/media/9.webp", alt: "Bangkok Post", width: 300, height: 300 },
  { src: "/images/media/5.webp", alt: "Thairath Online", width: 1600, height: 670 },
  { src: "/images/media/1.webp", alt: "Post Today", width: 452, height: 193 },
  { src: "/images/media/2.webp", alt: "MThai", width: 374, height: 138 },
  { src: "/images/media/8.webp", alt: "MGR Online", width: 63, height: 30 },
  { src: "/images/media/6.webp", alt: "MoneyHub", width: 173, height: 87 },
  { src: "/images/media/4.webp", alt: "Marketing Oops!", width: 192, height: 192 },
  { src: "/images/media/7.webp", alt: "Smart SME", width: 500, height: 508 },
  { src: "/images/media/10.webp", alt: "DesignRush — Top Digital Marketing Agencies", width: 202, height: 214 },
];

export const clients: Img[] = [
  { src: "/images/clients/01-dayly.webp", alt: "Dayly", width: 144, height: 144 },
  { src: "/images/clients/02-dld.webp", alt: "DLD", width: 145, height: 145 },
  { src: "/images/clients/03-ctek.webp", alt: "CTEK", width: 159, height: 158 },
  { src: "/images/clients/04-drive-car-rental.webp", alt: "Drive Car Rental", width: 145, height: 144 },
  { src: "/images/clients/05-egg.webp", alt: "EGG Digital", width: 145, height: 145 },
  { src: "/images/clients/06-globish.webp", alt: "Globish", width: 159, height: 158 },
  { src: "/images/clients/07-gb-kids.webp", alt: "GB Kids", width: 145, height: 145 },
  { src: "/images/clients/08-live-healthy.webp", alt: "Live Healthy", width: 145, height: 145 },
  { src: "/images/clients/09-ditto.webp", alt: "Ditto", width: 158, height: 158 },
  { src: "/images/clients/10-aira.webp", alt: "AIRA", width: 148, height: 74 },
  { src: "/images/clients/11-mercedes-benz.webp", alt: "Mercedes-Benz", width: 163, height: 163 },
  { src: "/images/clients/12-klass.webp", alt: "KLAAS", width: 174, height: 174 },
  { src: "/images/clients/13-bigo-live.webp", alt: "BIGO LIVE", width: 109, height: 109 },
  { src: "/images/clients/14-chococard.webp", alt: "Chococard", width: 145, height: 145 },
  { src: "/images/clients/15-puentae.webp", alt: "Puentae", width: 159, height: 158 },
  { src: "/images/clients/16-fdg_logo.webp", alt: "FDG", width: 145, height: 94 },
  { src: "/images/clients/17-digital-ventures.webp", alt: "Digital Ventures", width: 144, height: 145 },
  { src: "/images/clients/18-hatari-wireless.webp", alt: "Hatari Wireless", width: 173, height: 174 },
  { src: "/images/clients/19-kooup.webp", alt: "Kooup", width: 127, height: 127 },
  { src: "/images/clients/20-logo_spa_rgb_big_oficina.webp", alt: "Oficina SPA", width: 145, height: 87 },
  { src: "/images/clients/21-central.webp", alt: "Central", width: 174, height: 174 },
  { src: "/images/clients/22-pada.webp", alt: "PADA", width: 127, height: 126 },
  { src: "/images/clients/23-ncr.webp", alt: "NCR", width: 145, height: 145 },
  { src: "/images/clients/24-krungsri.webp", alt: "Krungsri", width: 158, height: 158 },
  { src: "/images/clients/25-siamchaitent.webp", alt: "Siamchai Tent", width: 145, height: 145 },
  { src: "/images/clients/26-preeda.webp", alt: "Preeda", width: 109, height: 109 },
  { src: "/images/clients/27-ktc_logo.webp", alt: "KTC", width: 221, height: 174 },
  { src: "/images/clients/28-rim-ping.webp", alt: "Rimping", width: 145, height: 144 },
  { src: "/images/clients/29-smt.webp", alt: "SMT", width: 127, height: 127 },
  { src: "/images/clients/30-holiday-inn.webp", alt: "Holiday Inn", width: 174, height: 174 },
  { src: "/images/clients/31-tma.webp", alt: "TMA", width: 163, height: 163 },
  { src: "/images/clients/32-tycoon.webp", alt: "Tycoon", width: 181, height: 181 },
  { src: "/images/clients/33-pimalai.webp", alt: "Pimalai", width: 221, height: 221 },
  { src: "/images/clients/34-weco.webp", alt: "WECO", width: 109, height: 108 },
  { src: "/images/clients/35-unmelt.webp", alt: "Unmelt", width: 145, height: 145 },
  { src: "/images/clients/37-worldibuy.webp", alt: "WORLDiBUY", width: 109, height: 109 },
  { src: "/images/clients/39-sp.webp", alt: "SP", width: 143, height: 142 },
  { src: "/images/clients/40-nissan.webp", alt: "Nissan", width: 174, height: 174 },
  { src: "/images/clients/42-go-krabi.webp", alt: "Go Krabi", width: 556, height: 295 },
  { src: "/images/clients/43-hypoxi.webp", alt: "HYPOXI", width: 578, height: 285 },
  { src: "/images/clients/44-jetts-fitness.webp", alt: "Jetts Fitness", width: 463, height: 241 },
  { src: "/images/clients/45-monowheel.webp", alt: "Monowheel", width: 578, height: 167 },
  { src: "/images/clients/46-leandelish-2.webp", alt: "LeanDelish", width: 1464, height: 560 },
];

export const caseLogos = {
  lpn: { src: "/images/cases/Group-1519-1.webp", alt: "L.P.N. Development", width: 320, height: 320 },
  ditto: { src: "/images/cases/Group-1519-2.webp", alt: "Ditto", width: 320, height: 320 },
  klaas: { src: "/images/cases/Group-1519-3.webp", alt: "KLAAS", width: 320, height: 321 },
  jetts: { src: "/images/cases/Group-1519.webp", alt: "Jetts Fitness", width: 320, height: 320 },
};

export const testimonialLogos = {
  "jetts-fitness": { src: "/images/testimonials/jetts-fitness.png", alt: "Jetts Fitness", width: 110, height: 110 },
  "lh-bank": { src: "/images/testimonials/lh-bank.png", alt: "LH Bank", width: 190, height: 190 },
  "chubb-life": { src: "/images/testimonials/chubb-life.png", alt: "Chubb Life", width: 189, height: 189 },
  "aprtech": { src: "/images/testimonials/aprtech.png", alt: "APRTECH", width: 189, height: 189 },
  "siamchai-tent": { src: "/images/testimonials/siamchai-tent.png", alt: "Siamchai Tent", width: 189, height: 189 },
};

export const articleImages = {
  "marketing-kpi": { src: "/images/articles/marketing-kpi.webp", width: 1190, height: 630 },
  "live-commerce": { src: "/images/articles/live-commerce.webp", width: 1200, height: 630 },
  "mega-sale": { src: "/images/articles/mega-sale.webp", width: 1190, height: 630 },
};

export const serviceImages = {
  seo: { src: "/images/services/seo.webp", width: 396, height: 328 },
  googleAds: { src: "/images/services/google-ads.webp", width: 520, height: 344 },
  facebookAds: { src: "/images/services/facebook-ads.webp", width: 520, height: 348 },
  tiktok: { src: "/images/services/tiktok.webp", width: 1000, height: 1000 },
  ecommerce: { src: "/images/services/ecommerce.webp", width: 520, height: 330 },
  leadGen: { src: "/images/services/lead-gen.webp", width: 520, height: 328 },
  leadCombo: { src: "/images/services/lead-combo.webp", width: 520, height: 312 },
  creative: { src: "/images/services/creative.webp", width: 520, height: 328 },
  wordpress: { src: "/images/services/wordpress.webp", width: 520, height: 328 },
  consultant: { src: "/images/services/consultant.webp", width: 830, height: 618 },
};

/** SEO service page (Cotactic's own images from cotactic.com/our-services/seo/). */
const seoImg = (name: string, width: number, height: number, alt = "") => ({ src: `/images/seo/${name}.webp`, alt, width, height });
export const seoPage = {
  clients: [
    seoImg("client-1", 84, 84, "Winnerlight"), seoImg("client-2", 123, 69), seoImg("client-3", 82, 82, "Siamchai"), seoImg("client-4", 121, 89),
    seoImg("client-5", 197, 67), seoImg("client-6", 362, 80, "Drive Sure"), seoImg("client-7", 118, 80, "Navella"), seoImg("client-8", 330, 80, "LH Bank"),
    seoImg("client-9", 312, 80, "Frog Genius"), seoImg("client-10", 215, 80, "DuangLive"), seoImg("client-11", 169, 42, "Siamchai Tent"),
    seoImg("client-12", 85, 80), seoImg("client-13", 115, 115, "KJL"),
  ],
  /** One per case, same order as the copy: logo + Average Position chart. */
  cases: [
    { logo: seoImg("case-kjl-logo", 115, 115, "KJL"), chart: seoImg("case-g5437", 698, 400) },
    { logo: seoImg("case-ctek-logo", 115, 115, "CTEK"), chart: seoImg("case-g5437-2", 698, 400) },
    { logo: seoImg("case-logo-1", 76, 76, "Winnerlight"), chart: seoImg("case-winnerlight-rank", 698, 400) },
    { logo: seoImg("case-siamchai-logo", 115, 115, "Siamchai"), chart: seoImg("case-siamchai-rank", 698, 400) },
    { logo: seoImg("case-drivecar-logo", 115, 115, "Drive Car Rental"), chart: seoImg("case-drivecar-rank", 698, 400) },
  ],
  industries: ["consumer", "realestate", "beauty", "education", "auto", "travel", "gadget", "food", "other"].map((n) => seoImg(`ind-${n}`, 120, 120)),
  services: ["on-page", "off-page", "report", "technical", "audit", "e-commerce", "local", "cro", "ai"].map((n) => seoImg(`svc-${n}`, 1000, 1000)),
  steps: [1, 2, 3, 4, 5].map((n) => seoImg(`step-${n}`, 121, 121)),
  prepare: seoImg("prepare", 1134, 806),
};

/** Hero tunnel: Cotactic website-template screenshots (dark / luxury mood), 16:10 at height 720. */
const semImg = (name: string, width: number, height: number, alt = "") => ({ src: `/images/sem/${name}.webp`, alt, width, height });
/** SEM / Google Ads page images (Cotactic's own, from the WordPress site). */
export const semPage = {
  hero: semImg("hero", 500, 500, "มาสคอต Cotactic กับหน้าค้นหา Google"),
  intro: semImg("intro", 1000, 1000, "บริการ SEM สร้างผลลัพธ์จากโฆษณา Google"),
  up: semImg("up", 30, 30),
  press: [
    semImg("press-matichon-weekly", 411, 62, "มติชนสุดสัปดาห์"),
    semImg("press-prachachat", 301, 60, "ประชาชาติธุรกิจ"),
    semImg("press-khaosod", 265, 80, "ข่าวสด"),
    semImg("press-post-today", 260, 100, "Post Today"),
  ],
  industries: [semImg("ind-finance", 60, 60), semImg("ind-realestate", 60, 60), semImg("ind-auto", 60, 60), semImg("ind-other", 60, 61)],
  benefits: [semImg("why-1", 60, 60), semImg("why-2", 60, 60), semImg("why-3", 60, 60), semImg("why-4", 60, 60)],
  channels: [
    semImg("pf-facebook", 137, 136, "Facebook"),
    semImg("pf-instagram", 137, 136, "Instagram"),
    semImg("pf-google-ads", 96, 96, "Google Ads"),
    semImg("pf-linkedin", 137, 136, "LinkedIn"),
    semImg("pf-line", 512, 512, "LINE"),
    semImg("pf-x", 96, 96, "X"),
    semImg("pf-youtube", 96, 96, "YouTube"),
    semImg("pf-tiktok", 96, 96, "TikTok"),
  ],
  clients: [
    ["LPN"], ["Live Healthy"], ["Elephant Go Go (Hop-On Hop-Off)"], ["National Car Rental"], ["Holiday Inn Express"], ["Pimalai"],
    ["Jetts Fitness"], ["BAM"], ["Siamchai"], ["The Next Tycoon"], ["AIRA"], ["SMT"],
  ].map(([alt], i) => semImg(`client-${i + 1}`, 110, 110, alt)),
};

/** WordPress website service page images (Cotactic's own, from the WordPress site; docs/scrape/WORDPRESS.md). */
const wpImg = (name: string, width: number, height: number, alt = "") => ({ src: `/images/wordpress/${name}.webp`, alt, width, height });
export const wordpressPage = {
  hero: wpImg("hero", 1046, 962, "มาสคอต Cotactic กับหน้าเว็บไซต์ WordPress"),
  what: wpImg("what", 780, 706, "WordPress คือ"),
  pro: wpImg("pro", 780, 706, "Cotactic มืออาชีพรับทำเว็บไซต์ WordPress"),
  /** Pairs with `wordpress.services.items`. */
  services: [
    wpImg("svc-wordpress", 161, 161), wpImg("svc-ecommerce", 161, 161), wpImg("svc-redesign", 160, 161),
    wpImg("svc-speed", 400, 400), wpImg("svc-marketing", 400, 400), wpImg("svc-maintenance", 160, 161),
  ],
  good: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => wpImg(`good-${n}`, 120, 121)),
  /** Pairs with `wordpress.works.items`: logo + website screenshot (transparent composites). */
  works: [
    { logo: wpImg("work-winnerlight-logo", 100, 100, "Winlight"), shot: wpImg("work-winnerlight", 1756, 1280) },
    { logo: wpImg("work-kjl-logo", 100, 100, "KJL"), shot: wpImg("work-kjl", 1756, 1280) },
    { logo: wpImg("work-khk-logo", 100, 100, "KHK Shoes"), shot: wpImg("work-khk", 1756, 1280) },
    { logo: wpImg("work-freshour-logo", 100, 100, "Freshour"), shot: wpImg("work-freshour", 1756, 1280) },
    { logo: wpImg("work-drivesure-logo", 100, 100, "Drive Sure"), shot: wpImg("work-drivesure", 1756, 1280) },
    { logo: wpImg("work-wings-logo", 36, 26, "Wings Infinity"), shot: wpImg("work-wings", 878, 780) },
    { logo: wpImg("work-aira-logo", 138, 67, "AIRA"), shot: wpImg("work-aira", 878, 640) },
    { logo: wpImg("client-6", 110, 110, "Right Invites"), shot: wpImg("work-rightinvites", 879, 640) },
    { logo: wpImg("client-5", 110, 110, "Grene"), shot: wpImg("work-grene", 878, 640) },
  ],
  /** Live reuses the e-commerce icon for Lead Generation (4th). */
  functions: [wpImg("fn-1", 61, 61), wpImg("fn-2", 61, 61), wpImg("fn-3", 61, 61), wpImg("fn-3", 61, 61)],
  /** Pictures for the sticky "functions" list (own artwork + a site we built); swap for dedicated art when it exists. */
  functionVisuals: [
    { ...wpImg("pro", 780, 706), fit: "contain" as const },
    { ...wpImg("what", 780, 706), fit: "contain" as const },
    { ...wpImg("work-khk", 1756, 1280), fit: "screen" as const },
    { ...wpImg("hero", 1046, 962), fit: "contain" as const },
  ],
  trust: [1, 2, 3, 4].map((n) => wpImg(`trust-${n}`, 60, 61)),
  clients: ["PSS — Pattana Supply Service", "Best Express", "Evrynet", "Cogistics", "Grene", "Right Invites"].map((alt, i) => wpImg(`client-${i + 1}`, 110, 110, alt)),
  steps: [1, 2, 3, 4].map((n) => wpImg(`step-${n}`, 121, 121)),
};

export const tunnelImages = [
  { src: "/images/tunnel/w01.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w02.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w03.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w04.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w05.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w06.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w07.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w08.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w09.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w10.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w11.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w12.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w13.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w14.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w15.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w16.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w17.webp", width: 1152, height: 720 },
  { src: "/images/tunnel/w18.webp", width: 1152, height: 720 },
];
