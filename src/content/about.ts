import type { Img, Locale } from "./types";

/** About page content. Team roster mirrors cotactic.com/about-us (names, roles, photos). */
export type TeamMember = { name: string; role: string; photo: Img };
export type TeamGroup = { name: string; members: TeamMember[] };
export type About = {
  meta: { title: string; description: string };
  intro: { eyebrow: string; heading: [string, string]; body: string };
  team: {
    eyebrow: string;
    heading: [string, string];
    blurb: string;
    all: string;
    filterLabel: string;
    stats: { value: string; label: string }[];
    groups: TeamGroup[];
  };
};

const photo = (slug: string, name: string): Img => ({
  src: `/images/team/${slug}.webp`,
  width: 720,
  height: 720,
  alt: name,
});
const m = (slug: string, name: string, role: string): TeamMember => ({ name, role, photo: photo(slug, name) });

const roster = {
  leadership: [m("nc", "NC", "Chief Executive Officer"), m("jean", "Jean", "CEO Assistant")],
  sales: [m("beau", "Beau", "Sales Director"), m("tok", "Tok", "Sales Director Assistant")],
  creative: [
    m("ice", "Ice", "Marketing & Creative Lead"),
    m("boy", "Boy", "Junior Graphic Designer"),
    m("pear", "Pear", "Junior Copywriter"),
    m("angie", "Angie", "Junior KOL & Influencer Coordinator"),
  ],
  operations: [
    m("beem", "Beem", "Senior Marketing Operations Specialist"),
    m("zen", "Zen", "Junior Marketing Operations Specialist"),
    m("got", "Got", "Junior Marketing Operations Specialist"),
    m("ken", "Ken", "Junior Marketing Operations Specialist"),
  ],
  seo: [m("ploy", "Ploy", "Senior SEO Specialist")],
  tech: [m("mac", "Mac", "Junior Back-End Developer"), m("breeze", "Breeze", "Junior Front-End Developer")],
};

const th: About = {
  meta: {
    title: "เกี่ยวกับเรา | Cotactic Media Digital Marketing Agency",
    description: "รู้จัก Cotactic Media เอเจนซี่การตลาดออนไลน์ที่ดูแลธุรกิจคุณเหมือนทีมส่วนตัว และทีมงานผู้อยู่เบื้องหลังความสำเร็จ",
  },
  intro: {
    eyebrow: "เกี่ยวกับเรา",
    heading: ["Digital Marketing Agency", "ที่ดูแลธุรกิจคุณเหมือนทีมส่วนตัว"],
    body: "Cotactic Media ให้บริการการตลาดออนไลน์แบบครบวงจร ดูแลธุรกิจของลูกค้าเสมือนเป็นทีมภายใน เพื่อสร้างผลลัพธ์ที่มีความหมาย (Meaningful Result) ด้วยกลยุทธ์ที่ออกแบบให้เหมาะกับงบประมาณและความท้าทายของแต่ละธุรกิจ",
  },
  team: {
    eyebrow: "ทีมของเรา",
    heading: ["ทีมงานผู้อยู่เบื้องหลัง", "ความสำเร็จ"],
    blurb: "ผู้เชี่ยวชาญแต่ละด้านที่ทำงานร่วมกันเป็นทีมเดียว ตั้งแต่วางกลยุทธ์ ยิงโฆษณา ทำคอนเทนต์ ไปจนถึงพัฒนาเว็บไซต์",
    all: "ทั้งหมด",
    filterLabel: "เลือกทีม",
    stats: [
      { value: "15", label: "ผู้เชี่ยวชาญ" },
      { value: "6", label: "ทีม" },
      { value: "10", label: "ปีประสบการณ์" },
    ],
    groups: [
      { name: "ผู้บริหาร", members: roster.leadership },
      { name: "ฝ่ายขาย", members: roster.sales },
      { name: "การตลาดและครีเอทีฟ", members: roster.creative },
      { name: "Marketing Operations", members: roster.operations },
      { name: "SEO", members: roster.seo },
      { name: "เทคโนโลยี", members: roster.tech },
    ],
  },
};

const en: About = {
  meta: {
    title: "About us | Cotactic Media Digital Marketing Agency",
    description: "Meet Cotactic Media, the digital marketing agency that works like your own team, and the people behind every result.",
  },
  intro: {
    eyebrow: "About us",
    heading: ["The digital marketing agency", "that works like your own team"],
    body: "Cotactic Media is a full-service online marketing agency. We look after each client's business as if we were their in-house team, building Meaningful Results with strategies shaped around every budget and challenge.",
  },
  team: {
    eyebrow: "Our people",
    heading: ["The team behind", "every result"],
    blurb: "Specialists who work as one team, from strategy and paid media to content and web development.",
    all: "Everyone",
    filterLabel: "Filter by team",
    stats: [
      { value: "15", label: "Specialists" },
      { value: "6", label: "Teams" },
      { value: "10", label: "Years" },
    ],
    groups: [
      { name: "Leadership", members: roster.leadership },
      { name: "Sales", members: roster.sales },
      { name: "Marketing & Creative", members: roster.creative },
      { name: "Marketing Operations", members: roster.operations },
      { name: "SEO", members: roster.seo },
      { name: "Technology", members: roster.tech },
    ],
  },
};

const dictionaries: Record<Locale, About> = { th, en };
export const getAbout = (locale: Locale): About => dictionaries[locale];
