import { getMessages } from "@/i18n";
import type { About, Home, Locale } from "./types";

export const locales = ["th", "en"] as const satisfies readonly Locale[];
export const defaultLocale: Locale = "th";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Page dictionaries, loaded from `src/i18n/messages/{locale}.json`. */
export const getHome = (locale: Locale): Home => getMessages(locale).home;
export const getAbout = (locale: Locale): About => getMessages(locale).about;

export type { About, Home, Locale } from "./types";
