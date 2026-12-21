import type { Img, Locale } from "./types";

/** About page content. Team roster mirrors cotactic.com/about-us (names, roles, photos). */
export type TeamMember = { name: string; role: string; photo: Img };
export type About = {
  meta: { title: string; description: string };
  intro: { eyebrow: string; heading: [string, string]; body: string };
  /** Rich line: `[plain, highlighted, plain, …]` alternate, odd indexes render gold. */
  pillars: { eyebrow: string; heading: string; items: { label: string; line: string[] }[]; values: string[] };
  story: {
    eyebrow: string;
    heading: [string, string];
    founded: { day: string; year: string };
    lead: string;
    painsLabel: string;
    pains: string[];
    answer: string;
  };
  expertise: { eyebrow: string; heading: [string, string]; body: string; more: string; all: { label: string; href: string } };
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
  intro: {
    eyebrow: "เกี่ยวกับเรา",
    heading: ["Digital Marketing Agency", "ที่ดูแลธุรกิจคุณเหมือนทีมส่วนตัว"],
    body: "Cotactic Media ให้บริการการตลาดออนไลน์แบบครบวงจร ดูแลธุรกิจของลูกค้าเสมือนเป็นทีมภายใน เพื่อสร้างผลลัพธ์ที่มีความหมาย (Meaningful Result) ด้วยกลยุทธ์ที่ออกแบบให้เหมาะกับงบประมาณและความท้าทายของแต่ละธุรกิจ",
  },
  pillars: {
    eyebrow: "สิ่งที่เรายึดถือ",
    heading: "Vision, Mission & Values",
    items: [
      { label: "Vision", line: ["To be the leading marketing agency that crafts ", "Five-Star Experiences", "; while ", "unifying Marketing and Sales activities", "."] },
      { label: "Mission", line: ["To offer our partners ", "Peace of Mind", " through our crafted marketing services and solutions."] },
    ],
    values: ["Cleverness", "Cordiality", "Cultured"],
  },
  story: {
    eyebrow: "ความเป็นมาของ COTACTIC",
    heading: ["เริ่มจากเจ้าของธุรกิจ", "ที่เคยเป็นลูกค้าเอเจนซี่มาก่อน"],
    founded: { day: "17 มีนาคม", year: "2559" },
    lead: "จุดเริ่มต้นของ Cotactic ไม่ได้มาจากนักการตลาดโดยตรง แต่มาจากประสบการณ์ของ CEO ที่เป็นเจ้าของธุรกิจ Startup และเคยใช้บริการด้านการตลาดดิจิทัลมาก่อน ทำให้เราเห็นจุดบอดของ Digital Marketing Agency ทั่วไป",
    painsLabel: "จุดบอดที่เราตั้งใจแก้",
    pains: [
      "ขาดการเชื่อมโยงกับผลลัพธ์ทางธุรกิจ (End Result) ที่ผู้ประกอบการต้องการ",
      "ไม่สามารถส่งมอบตัวชี้วัดที่จับต้องได้และวัดผลได้จริง (Tangible Metrics)",
      "มีค่าใช้จ่ายแอบแฝงที่ไม่โปร่งใส",
    ],
    answer: "Cotactic จึงถือกำเนิดขึ้นเพื่อเป็นเอเจนซี่ที่มุ่งส่งมอบผลลัพธ์ที่วัดผลได้จริง โปร่งใสทุกขั้นตอน ไม่มีค่าใช้จ่ายแอบแฝง ให้ลูกค้ามองเห็นภาพความสำเร็จชัดเจน และเติบโตไปกับเราอย่างมั่นใจ",
  },
  expertise: {
    eyebrow: "ความเชี่ยวชาญ",
    heading: ["ความเชี่ยวชาญเฉพาะทางของ", "COTACTIC MEDIA"],
    body: "บริการการตลาดออนไลน์ครบวงจรสำหรับธุรกิจทุกขนาด โดยมีบริการหลักที่ครอบคลุมหลายด้าน",
    more: "ดูรายละเอียดบริการ",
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
  intro: {
    eyebrow: "About us",
    heading: ["The digital marketing agency", "that works like your own team"],
    body: "Cotactic Media is a full-service online marketing agency. We look after each client's business as if we were their in-house team, building Meaningful Results with strategies shaped around every budget and challenge.",
  },
  pillars: {
    eyebrow: "What we stand for",
    heading: "Vision, Mission & Values",
    items: [
      { label: "Vision", line: ["To be the leading marketing agency that crafts ", "Five-Star Experiences", "; while ", "unifying Marketing and Sales activities", "."] },
      { label: "Mission", line: ["To offer our partners ", "Peace of Mind", " through our crafted marketing services and solutions."] },
    ],
    values: ["Cleverness", "Cordiality", "Cultured"],
  },
  story: {
    eyebrow: "Our story",
    heading: ["Started by a business owner", "who used to hire agencies"],
    founded: { day: "17 March", year: "2016" },
    lead: "Cotactic didn't start with marketers. It started with our CEO, a startup founder who had been an agency client and kept running into the same blind spots.",
    painsLabel: "The blind spots we set out to fix",
    pains: [
      "Work that never connects to the business end result owners actually need",
      "No tangible, measurable metrics to show for the spend",
      "Hidden costs and fees that aren't transparent",
    ],
    answer: "So Cotactic was built to deliver measurable results with full transparency and no hidden costs, so clients see exactly what success looks like and grow with us confidently.",
  },
  expertise: {
    eyebrow: "Expertise",
    heading: ["What", "COTACTIC MEDIA does best"],
    body: "Full-service online marketing for businesses of every size, built around these core services.",
    more: "View service",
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
