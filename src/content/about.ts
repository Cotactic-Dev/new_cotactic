import type { Img, Locale } from "./types";

/** About page content. Team roster mirrors cotactic.com/about-us (names, roles, photos). */
export type TeamMember = { name: string; role: string; photo: Img };
export type About = {
  meta: { title: string; description: string };
  hero: { lead: string; box: string; sub: string; crumbs: [string, string] };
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

const photo = (slug: string, name: string): Img => ({
  src: `/images/team/${slug}.webp`,
  width: 720,
  height: 720,
  alt: name,
});
const m = (slug: string, name: string, role: string): TeamMember => ({ name, role, photo: photo(slug, name) });

/** Same order as cotactic.com/about-us; the first `leads` people get the large row. */
const roster: TeamMember[] = [
  m("nc", "NC", "Chief Executive Officer"),
  m("jean", "Jean", "CEO Assistant"),
  m("beau", "Beau", "Sales Director"),
  m("ice", "Ice", "Marketing & Creative Lead"),
  m("ploy", "Ploy", "Senior SEO Specialist"),
  m("mac", "Mac", "Junior Back-End Developer"),
  m("zen", "Zen", "Junior Marketing Operations Specialist"),
  m("beem", "Beem", "Senior Marketing Operations Specialist"),
  m("boy", "Boy", "Junior Graphic Designer"),
  m("got", "Got", "Junior Marketing Operations Specialist"),
  m("pear", "Pear", "Junior Copywriter"),
  m("angie", "Angie", "Junior KOL & Influencer Coordinator"),
  m("breeze", "Breeze", "Junior Front-End Developer"),
  m("ken", "Ken", "Junior Marketing Operations Specialist"),
  m("tok", "Tok", "Sales Director Assistant"),
];

const th: About = {
  meta: {
    title: "เกี่ยวกับเรา | Cotactic Media Digital Marketing Agency",
    description: "รู้จัก Cotactic Media เอเจนซี่การตลาดออนไลน์ที่ดูแลธุรกิจคุณเหมือนทีมส่วนตัว และทีมงานผู้อยู่เบื้องหลังความสำเร็จ",
  },
  hero: {
    lead: "Digital Marketing",
    box: "Agency",
    sub: "ที่ดูแลธุรกิจคุณเหมือนทีมส่วนตัว เพื่อสร้างผลลัพธ์ที่มีความหมาย (Meaningful Result)",
    crumbs: ["หน้าแรก", "เกี่ยวกับเรา"],
  },
  intro: {
    company: "Cotactic Media Co., Ltd.",
    name: "COTACTIC",
    body: [
      "Cotactic Media คือ Digital Marketing Agency ที่ให้บริการการตลาดออนไลน์แบบครบวงจร เน้นดูแลธุรกิจของลูกค้าเสมือนเป็นทีมภายใน เพื่อสร้างผลลัพธ์ที่มีความหมาย (Meaningful Result)",
      "เราออกแบบกลยุทธ์ให้เหมาะกับงบประมาณและความท้าทายของลูกค้าแต่ละราย ตั้งแต่ธุรกิจครอบครัว SME ไปจนถึงองค์กรขนาดใหญ่",
    ],
  },
  beliefs: {
    eyebrow: "Our Belief",
    statement: "ผลลัพธ์ที่วัดได้จริง และโปร่งใสในทุกขั้นตอน",
    items: [
      { title: "Vision", body: "To be the leading marketing agency that crafts Five-Star Experiences; while unifying Marketing and Sales activities." },
      { title: "Mission", body: "To offer our partners Peace of Mind through our crafted marketing services and solutions." },
      { title: "Values", body: "Cleverness · Cordiality · Cultured คิดอย่างชาญฉลาด ทำงานด้วยใจ และมีมาตรฐานแบบมืออาชีพ" },
      { title: "จุดเริ่มต้น", body: "ก่อตั้งเมื่อ 17 มีนาคม 2559 จากประสบการณ์ของ CEO ที่เป็นเจ้าของธุรกิจ Startup และเคยเป็นลูกค้าเอเจนซี่มาก่อน จึงเห็นจุดบอดที่เราตั้งใจแก้" },
    ],
  },
  why: {
    heading: "ทำไมต้องเลือก Cotactic",
    sub: "สามจุดบอดของเอเจนซี่ทั่วไป คือสิ่งที่เราตั้งใจทำให้ต่าง",
    team: { title: "ดูแลเหมือนทีมส่วนตัว", body: "ทีมเดียวดูแลครบ ตั้งแต่กลยุทธ์ โฆษณา คอนเทนต์ SEO ไปจนถึงเว็บไซต์ ผูกทุกงานกับผลลัพธ์ทางธุรกิจ (End Result)" },
    metrics: { title: "ตัวชี้วัดที่จับต้องได้", body: "ทุกแคมเปญมีเป้าหมายและรายงานที่วัดผลได้จริง (Tangible Metrics) ไม่ใช่แค่ยอดคลิก" },
    years: { label: "Year of Exp.", value: 10, title: "ประสบการณ์ 10 ปี", body: "ดูแลธุรกิจมาตั้งแต่ปี 2559 ทั้ง SME และองค์กรชั้นนำ" },
    clear: { title: "โปร่งใส ไม่มีค่าแอบแฝง", body: "เห็นงบและค่าใช้จ่ายทุกบาท ให้มองเห็นภาพความสำเร็จชัดเจน และเติบโตไปด้วยกันอย่างมั่นใจ" },
  },
  gallery: { villa: "ทีม Cotactic ทริปบริษัท", beach: "ทีม Cotactic ริมทะเล", office: "งานปีใหม่ที่ออฟฟิศ Cotactic", kitchen: "ทีม Cotactic ทำกิจกรรมร่วมกัน" },
  focus: {
    eyebrow: "ความเชี่ยวชาญ",
    heading: "ความเชี่ยวชาญเฉพาะทางของ COTACTIC MEDIA",
    body: "บริการการตลาดออนไลน์ครบวงจรสำหรับธุรกิจทุกขนาด ทีมเดียวดูแลตั้งแต่วางกลยุทธ์จนวัดผล",
    clientsLabel: "ได้รับความไว้วางใจจาก",
    all: { label: "ดูบริการทั้งหมด", href: "/th#platforms" },
  },
  team: {
    eyebrow: "ทีมของเรา",
    heading: ["ทีมงานผู้อยู่เบื้องหลัง", "ความสำเร็จ"],
    blurb: "ผู้เชี่ยวชาญแต่ละด้านที่ทำงานร่วมกันเป็นทีมเดียว ตั้งแต่วางกลยุทธ์ ยิงโฆษณา ทำคอนเทนต์ ไปจนถึงพัฒนาเว็บไซต์",
    stats: [
      { value: "15", label: "ผู้เชี่ยวชาญ" },
      { value: "8", label: "บริการหลัก" },
      { value: "10", label: "ปีประสบการณ์" },
    ],
    members: roster,
    leads: 4,
  },
};

const en: About = {
  meta: {
    title: "About us | Cotactic Media Digital Marketing Agency",
    description: "Meet Cotactic Media, the digital marketing agency that works like your own team, and the people behind every result.",
  },
  hero: {
    lead: "Digital Marketing",
    box: "Agency",
    sub: "That works like your own team, to build Meaningful Results.",
    crumbs: ["Home", "About us"],
  },
  intro: {
    company: "Cotactic Media Co., Ltd.",
    name: "COTACTIC",
    body: [
      "Cotactic Media is a full-service digital marketing agency. We look after each client's business as if we were their in-house team, to build Meaningful Results.",
      "Every strategy is shaped around the client's budget and challenges, from family businesses and SMEs to large organisations.",
    ],
  },
  beliefs: {
    eyebrow: "Our Belief",
    statement: "Results you can measure, with nothing hidden along the way.",
    items: [
      { title: "Vision", body: "To be the leading marketing agency that crafts Five-Star Experiences; while unifying Marketing and Sales activities." },
      { title: "Mission", body: "To offer our partners Peace of Mind through our crafted marketing services and solutions." },
      { title: "Values", body: "Cleverness · Cordiality · Cultured. Think smart, work with heart, hold a professional standard." },
      { title: "Where we started", body: "Founded on 17 March 2016 by a startup founder who had been an agency client, and saw the blind spots we set out to fix." },
    ],
  },
  why: {
    heading: "Why Cotactic",
    sub: "Three blind spots of the typical agency, and what we do differently.",
    team: { title: "Your own team", body: "One team covers strategy, ads, content, SEO and websites, every piece tied to the business end result." },
    metrics: { title: "Tangible metrics", body: "Every campaign has goals and reporting you can actually measure, not just clicks." },
    years: { label: "Year of Exp.", value: 10, title: "10 years in", body: "Growing businesses since 2016, from SMEs to leading brands." },
    clear: { title: "No hidden costs", body: "See every baht of budget and fees, so success is clear and you grow with confidence." },
  },
  gallery: { villa: "The Cotactic team on a company trip", beach: "The Cotactic team by the sea", office: "New Year at the Cotactic office", kitchen: "The Cotactic team together" },
  focus: {
    eyebrow: "Expertise",
    heading: "What COTACTIC MEDIA does best",
    body: "Full-service online marketing for businesses of every size, one team from strategy to measurement.",
    clientsLabel: "Trusted by",
    all: { label: "All services", href: "/en#platforms" },
  },
  team: {
    eyebrow: "Our people",
    heading: ["The team behind", "every result"],
    blurb: "Specialists who work as one team, from strategy and paid media to content and web development.",
    stats: [
      { value: "15", label: "Specialists" },
      { value: "8", label: "Core services" },
      { value: "10", label: "Years" },
    ],
    members: roster,
    leads: 4,
  },
};

const dictionaries: Record<Locale, About> = { th, en };
export const getAbout = (locale: Locale): About => dictionaries[locale];
