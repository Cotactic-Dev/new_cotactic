import type { Locale } from "@/content/types";

/** What a card needs; serialisable, so client lists can filter and page without the article HTML. */
export type PostSummary = {
  id: number;
  href: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  dateLabel: string;
  readMinutes: number;
  category: { slug: string; name: string } | null;
  cover: { src: string; width: number; height: number; alt: string } | null;
};

export function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "th" ? "th-TH" : "en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));
}

export const fill = (template: string, n: number) => template.replace("{n}", String(n));
