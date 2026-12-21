import { en } from "./home.en";
import { th } from "./home.th";
import type { Home, Locale } from "./types";

export const locales = ["th", "en"] as const satisfies readonly Locale[];
export const defaultLocale: Locale = "th";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

const dictionaries: Record<Locale, Home> = { th, en };

export function getHome(locale: Locale): Home {
  return dictionaries[locale];
}

export type { Home, Locale } from "./types";
