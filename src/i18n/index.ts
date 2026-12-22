import * as assets from "@/content/assets";
import { yearsInBusiness } from "@/content/site";
import type { About, BlogCopy, Home, Img, Locale, ServiceDetail, ServicesPage } from "@/content/types";
import en from "./messages/en.json";
import th from "./messages/th.json";

/**
 * i18n: every translatable string lives in `messages/{locale}.json` (`home`, `about`, `services` pages).
 * Images stay in `content/assets.ts` (paths, sizes, default alt); the JSON points at them:
 *   { "$img": "serviceImages.seo", "alt": "…" }  → that asset, alt overridden when given
 *   { "$imgs": "clients" }                       → the whole asset array
 * Thai is the source language. Anything missing (or "") in another locale falls back to the Thai
 * value, key by key, so a half-translated en.json still renders. `npm run i18n:check` lists the gaps.
 */
type Messages = { home: Home; about: About; services: ServicesPage; servicePage: ServiceDetail; blog: BlogCopy };

const lookup = (path: string): unknown =>
  path.split(".").reduce<unknown>((node, key) => (node as Record<string, unknown> | undefined)?.[key], assets);

function resolve(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(resolve);
  if (!node || typeof node !== "object") return node;
  const record = node as Record<string, unknown>;
  if (typeof record.$img === "string") {
    const img = lookup(record.$img) as Img | undefined;
    if (!img) throw new Error(`i18n: unknown image "${record.$img}"`);
    return { ...img, ...(typeof record.alt === "string" ? { alt: record.alt } : {}) };
  }
  if (typeof record.$imgs === "string") {
    const imgs = lookup(record.$imgs);
    if (!Array.isArray(imgs)) throw new Error(`i18n: unknown image list "${record.$imgs}"`);
    return imgs;
  }
  return Object.fromEntries(Object.entries(record).map(([key, value]) => [key, resolve(value)]));
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === "object" && !Array.isArray(value);
const missing = (value: unknown) => value === undefined || value === null || value === "";

/** `translated` over `source`: objects merge per key, arrays per index (length from the translation). */
function fallback(source: unknown, translated: unknown): unknown {
  if (missing(translated)) return source;
  if (Array.isArray(source) && Array.isArray(translated)) {
    return translated.map((item, i) => fallback(source[i], item));
  }
  if (isRecord(source) && isRecord(translated)) {
    // Image refs merge as a unit: the same image keeps the Thai alt when the English one is missing; a different image never inherits it.
    if ("$img" in translated || "$imgs" in translated) return { ...("$img" in source && translated.$img === source.$img ? source : {}), ...translated };
    const keys = new Set([...Object.keys(source), ...Object.keys(translated)]);
    return Object.fromEntries([...keys].map((key) => [key, fallback(source[key], translated[key])]));
  }
  return translated;
}

const messages: Record<Locale, Messages> = {
  th: resolve(th) as Messages,
  en: resolve(fallback(th, en)) as Messages,
};

/**
 * Years in business, filled in at render time: "$years" (whole value) → the number, "{years}" inside
 * any string → the number as text. Pages revalidate daily, so the count rolls over on its own.
 */
function fillYears(node: unknown, years: number): unknown {
  if (node === "$years") return years;
  if (typeof node === "string") return node.includes("{years}") ? node.replaceAll("{years}", String(years)) : node;
  if (Array.isArray(node)) return node.map((item) => fillYears(item, years));
  if (isRecord(node)) return Object.fromEntries(Object.entries(node).map(([key, value]) => [key, fillYears(value, years)]));
  return node;
}

const filled = new Map<string, Messages>();
export const getMessages = (locale: Locale): Messages => {
  const years = yearsInBusiness();
  const key = `${locale}:${years}`;
  if (!filled.has(key)) filled.set(key, fillYears(messages[locale], years) as Messages);
  return filled.get(key)!;
};
