/** Locale-independent facts (lead-owned). Internal pages that are not built yet link to "#". */
export const site = {
  name: "Cotactic Media",
  legalName: "Cotactic Media Co., Ltd.",
  url: "https://www.cotactic.com",
  phone: { display: "065 095 9544", href: "tel:0650959544" },
  line: { display: "@cotactic", href: "https://line.me/R/ti/p/@cotactic" },
  social: [
    { label: "Facebook", href: "https://www.facebook.com/cotactic" },
    { label: "Instagram", href: "https://www.instagram.com/cotactic/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/cotactic/about/" },
    { label: "X", href: "https://x.com/cotactic" },
  ],
  address: {
    th: ["1211 BB Building 54", "ซอยสุขุมวิท 21 แขวงคลองเตยเหนือ", "เขตวัฒนา กรุงเทพมหานคร 10110"],
    en: ["1211 BB Building 54", "Soi Sukhumvit 21, Khlong Toei Nuea", "Watthana, Bangkok 10110"],
    street: "1211 BB Building 54, Soi Sukhumvit 21",
    locality: "Bangkok",
    postalCode: "10110",
    country: "TH",
  },
} as const;
