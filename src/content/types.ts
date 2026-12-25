/**
 * Content contract for the home page (lead-owned, read-only for builders).
 *
 * SEO heading outline (the only one allowed on the page):
 *   h1  hero.h1                                  — exactly one per page
 *   h2  each section's `heading`
 *   h3  step titles, belief titles, case brands, article titles, testimonial names
 * Eyebrows / kickers / captions are <p>. Wordmarks + decorative copies are aria-hidden.
 *
 * Every visible string comes from here. Two dictionaries with the same shape: home.th.ts, home.en.ts.
 */

export type Locale = "th" | "en";

export type Img = { src: string; alt: string; width: number; height: number };
export type Link = { label: string; href: string };

/** A headline split into parts; `platform` parts render as inline icon pills (technique: inline pills). */
export type RichPart = { text: string; tone?: "gold" | "muted" } | { platform: PlatformKey };

export type Metric = {
  /** Rendered with the number-roll: prefix + rolling digits + suffix. `value` is the target number. */
  prefix?: string;
  value: number;
  /** decimals shown while rolling, e.g. 1 for 8.2 */
  decimals?: number;
  suffix?: string;
  /** use instead of a number when the metric is not numeric (e.g. "TOP 1") */
  text?: string;
  label: string;
  note: string;
};

export type Home = {
  meta: { title: string; description: string; ogLocale: string };
  nav: {
    /** `menu: true` turns that link into the services mega-menu trigger (desktop). */
    links: (Link & { menu?: true })[];
    /** `items` = indexes into platforms.services, in menu order (the 8 services cotactic.com lists). */
    servicesMenu: { items: number[]; view: string; featured: string; channels: string; all: Link };
    cta: Link;
    langLabel: string; // aria-label for the TH/EN switch
    menuLabel: string;
    closeLabel: string;
    /** Mobile bottom tab bar: nav landmark label and the two tabs that are not nav links. */
    tabs: { label: string; home: string; more: string };
  };
  hero: {
    h1: string;
    sub: string;
    cta: Link;
  };
  about: {
    eyebrow: string;
    heading: string;
    /** Big statement with inline platform-icon pills. */
    statement: RichPart[];
    /** Text that runs around the rotating circular badge (text on a path). */
    badge: string;
    /** Read with the scroll-lit effect (word by word). */
    paragraphs: string[];
    /** Phrases inside `paragraphs` to tint gold when lit (matched as substrings). */
    highlights: string[];
    cta: Link;
    mediaLabel: string;
    media: Img[];
  };
  platforms: {
    eyebrow: string;
    heading: string;
    quote: string;
    /** The full service index — every service must be visible. */
    services: { title: string; body: string; tags: string[]; href: string; image: Img }[];
    /** Services grouped for the "selected work"-style zig-zag. `services` = indexes into `services`. */
    groups: { lead: string; rest: string; blurb: string; services: number[] }[];
    servicesCta: Link;
    /** Kinetic rows. Each row is a list of platform keys + words. */
    rows: { items: ({ word: string } | { platform: PlatformKey })[]; direction: 1 | -1; outlineIndex?: number }[];
  };
  process: {
    eyebrow: string;
    heading: string;
    steps: { title: string; body: string; latin: string }[];
    cta: Link;
  };
  beliefs: {
    eyebrow: string;
    heading: string;
    /** Outline-fill statement lines (fills as you scroll). */
    statement: string[];
    items: { title: string; body: string }[];
    closingHeading: string;
    closingBody: string;
  };
  results: {
    eyebrow: string;
    heading: string;
    tag: string;
    objectiveLabel: string;
    channelLabel: string;
    cases: { brand: string; logo: Img; objective: string; channels: string; metrics: Metric[] }[];
    stats: Metric[];
    pull: { line1: string; line2: string };
    ctaPrimary: Link;
    ctaSecondary: Link;
  };
  clients: {
    eyebrow: string;
    heading: string;
    logos: Img[];
  };
  /** "We are your private agency team" accordion (SEO copy from the live site). */
  faq: {
    eyebrow: string;
    heading: string;
    items: { title: string; body: string }[];
    cta: Link;
  };
  insights: {
    eyebrow: string;
    heading: string;
    sub: string;
    posts: { title: string; excerpt: string; date: string; category: string; readTime: string; href: string; image: Img }[];
    more: Link;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    items: { name: string; quote: string; logo: Img }[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    /** Big variable-weight line (weight-wave / text-pressure). */
    display: string;
    body: string;
    /** Multi-step lead form, data from the WordPress plugin "cotactic-form" (default-config.php / -en.php). */
    form: {
      steps: LeadStep[];
      start: string; // next-button label on step 1
      next: string;
      back: string;
      submit: string;
      stepLabel: string; // "{n}" / "{total}"
      required: string;
      phoneError: string;
      emailError: string;
      consent: string;
      policyLink: string;
      policyHref: string;
      consentError: string;
      success: string; // plugin success message (shown once submissions are wired)
      privacy: string;
      demoNote: string; // shown after the (UI-only) submit
      /** Links under the form (live site): reveal-the-number button, "or", LINE chat. */
      revealPhone: string;
      or: string;
      line: string;
    };
    phoneLabel: string;
    lineLabel: string;
  };
  footer: {
    /** Two-line sign-off: bold line, then light line. */
    headline: [string, string];
    /** Text beside the pulsing dot next to the LINE button. */
    status: string;
    blurb: string;
    columns: { heading: string; links: Link[] }[];
    addressHeading: string;
    copyright: string;
    legal: Link[];
  };
  floating: { label: string; phone: string; line: string; title: string };
};

export type PlatformKey = "facebook" | "instagram" | "google" | "youtube" | "tiktok" | "line" | "linkedin" | "x";

/** Props every section component receives. */
export type SectionProps<K extends keyof Home> = { t: Home[K]; locale: Locale };

/** About page content. Team roster mirrors cotactic.com/about-us (names, roles, photos). */
export type TeamMember = { name: string; role: string; photo: Img };
export type About = {
  meta: { title: string; description: string };
  /** `sub` phrases never break internally; lines wrap only between them. */
  hero: { lead: string; box: string; sub: string[]; photoAlt: string };
  intro: { company: string; name: string; body: string[] };
  beliefs: { eyebrow: string; statement: string; items: { title: string; body: string }[] };
  why: {
    heading: string;
    sub: string;
    team: { title: string; body: string };
    metrics: { title: string; body: string };
    years: { label: string; value: number; title: string; body: string };
    clear: { title: string; body: string };
  };
  gallery: { villa: string; beach: string; office: string; kitchen: string };
  focus: { eyebrow: string; heading: string; body: string; clientsLabel: string; all: { label: string; href: string } };
  team: {
    eyebrow: string;
    heading: [string, string];
    blurb: string;
    stats: { value: string; label: string }[];
    members: TeamMember[];
    leads: number;
  };
};

/** Services overview page (/our-services/). `service` indexes home.platforms.services for the image. */
export type ServicesPage = {
  meta: { title: string; description: string };
  hero: { eyebrow: string; heading: string; sub: [string, string]; cta: string; browse: string; count: string };
  /** heading = [lead, gold highlight, tail] */
  why: { eyebrow: string; heading: [string, string, string]; body: string; stats: { value: number; suffix: string; label: string; body: string }[] };
  list: {
    eyebrow: string;
    heading: [string, string];
    more: string;
    items: { service: number; title: string; body: string; href: string }[];
  };
  cta: { heading: string; body: string; button: string };
};

/** Service detail pages (/our-services/{slug}/): placeholders that outline each page's sections. */
export type ServiceDetail = {
  back: string;
  structure: string;
  placeholder: string;
  pages: Record<string, { service: number; heading: string; sections: string[]; content?: SeoContent; sem?: SemContent; wordpress?: WordpressContent }>;
};

type Stat = { value: string; label: string };
type ArticleLink = { label: string; href: string };

/** Full content of the SEO service page (live cotactic.com wording, docs/scrape/SEO.md). Images: assets `seoPage`. */
export type SeoContent = {
  /** Free SEO check (mockup: sample result, no real audit yet). Draft copy, not from the live site. */
  checker: {
    eyebrow: string; heading: string; body: string; label: string; placeholder: string; start: string; invalid: string;
    promises: string[]; checking: string; categories: string[]; score: string; issues: string; pass: string;
    sample: string; findingsTitle: string; findings: string[]; cta: string; again: string;
    questionsIntro: string; questionCount: string; skip: string; waiting: string;
  };
  sub: string;
  clients: string;
  cases: { heading: string; prev: string; next: string; chart: string; items: { name: string; tagline: string; body: string; metrics: Stat[] }[] };
  industries: { heading: string; intro: string; result: string; items: { name: string; body: string; highlight: Stat; stats: Stat[] }[] };
  services: { heading: string; more: string; cta: string; items: { title: string; body: string; href: string }[] };
  reasons: { heading: string; cta: string; items: { title: string; body: string; link: ArticleLink }[] };
  pricing: {
    heading: string; cta: string; popular: string; included: string; excluded: string;
    packages: { name: string; term: string; popular: boolean; rows: { text: string; ok: boolean }[] }[];
  };
  eeat: { heading: string; body: string; items: string[]; cta: string };
  process: { heading: string; cta: string; items: { title: string; body: string; link: ArticleLink }[] };
  measure: { heading: string; body: string; items: { title: string; body: string; metrics: string[] }[] };
  prepare: { heading: string; body: string; items: string[]; cta: string };
  insights: { heading: string; more: string };
  faq: { heading: string; items: { title: string; body: string }[] };
};

/** Blog chrome (the articles themselves come from WordPress, see src/lib/wp.ts). `{n}` is replaced. */
export type BlogCopy = {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: { lead: string; box: string; tail: string }; sub: string };
  all: string; latest: string; read: string; minutes: string; toc: string; share: string; copy: string; copied: string;
  related: string; back: string; empty: string; by: string; count: string;
  /** Accessible name of the animated consult banner beside an article (its wording, from the live site). */
  cta: { title: string; sub: string };
};

/** One question of the lead form. `when`: shown only if the answer to `field` is one of `values`. */
export type LeadQuestion = {
  key: string;
  label: string;
  type: "choice" | "text" | "phone" | "email";
  required?: boolean;
  choices?: string[];
  when?: { field: string; values: string[] };
};
export type LeadStep = { title: string; questions: LeadQuestion[] };

type TitledText = { title: string; body: string };

/**
 * Full content of the SEM / Google Ads page (live wording from the WordPress site, docs/scrape/SEM.md). Images: assets
 * `semPage`. `why` items are the staggered cards (01-04); `benefits` items pair with `semPage.benefits` icons.
 */
export type SemContent = {
  sub: string;
  /** Ad formats named in the live description; shown as tags in the hero (no figures). */
  formats: string[];
  why: { heading: string; items: TitledText[] };
  channels: { heading: string; sub: string; services: string[] };
  intro: {
    heading: string;
    body: string;
    serviceTitle: string;
    serviceBody: string;
    industries: { name: string; label: string; body: string }[];
    cta: string;
  };
  benefits: { heading: string; items: TitledText[] };
  /** Cross-link banner to the SEO page; href is a site path (build with localePath). */
  seo: { text: string; href: string };
  clients: { heading: string };
};

/**
 * Full content of the WordPress website service page (live wording from the WordPress site, docs/scrape/WORDPRESS.md).
 * Images: assets `wordpressPage`; item arrays pair by index with its icon/image arrays. Two-part headings are
 * [lead, tail] (tail set in a muted tone). `\n` in FAQ answers = line break.
 */
export type WordpressContent = {
  sub: string;
  /** Line under the h1 + the chips built from it (live copy). */
  tagline: string;
  badges: string[];
  price: { label: string; value: string };
  press: string;
  what: { heading: string; body: string[]; stat: { prefix: string; value: number; suffix: string; label: string; source: { label: string; href: string } } };
  services: { heading: [string, string]; items: TitledText[]; cta: string };
  good: { heading: [string, string]; items: TitledText[] };
  /** "{n}" / "{total}" in counter. */
  works: { heading: string; counter: string; prev: string; next: string; items: { company: string; title: string }[]; cta: string };
  functions: { heading: [string, string]; items: TitledText[] };
  pro: { heading: [string, string]; body: string; items: TitledText[]; cta: string };
  trust: { heading: [string, string]; items: TitledText[] };
  clients: { heading: string };
  process: { heading: string; items: { title: string; body: string; time: { label?: string; value: string }[] }[] };
  faq: { heading: [string, string]; items: TitledText[] };
};
