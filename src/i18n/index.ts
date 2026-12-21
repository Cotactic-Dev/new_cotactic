import * as assets from "@/content/assets";
import type { About, Home, Img, Locale } from "@/content/types";
import en from "./messages/en.json";
import th from "./messages/th.json";

/**
 * i18n: every translatable string lives in `messages/{locale}.json` (`home` + `about` pages).
 * Images stay in `content/assets.ts` (paths, sizes, default alt); the JSON points at them:
 *   { "$img": "serviceImages.seo", "alt": "…" }  → that asset, alt overridden when given
 *   { "$imgs": "clients" }                       → the whole asset array
 * Keep th.json and en.json key-for-key in step: `npm run i18n:check`.
 */
type Messages = { home: Home; about: About };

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

const messages: Record<Locale, Messages> = {
  th: resolve(th) as Messages,
  en: resolve(en) as Messages,
};

export const getMessages = (locale: Locale): Messages => messages[locale];
