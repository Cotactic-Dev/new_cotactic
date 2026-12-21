import { getMessages } from "@/i18n";
import type { About, Home, Locale, ServiceDetail, ServicesPage } from "./types";

export const locales = ["th", "en"] as const satisfies readonly Locale[];
export const defaultLocale: Locale = "th";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/**
 * Public URL for a page, matching the old cotactic.com scheme: Thai at the root, English under /en,
 * trailing slash. `path` is "/" or "/about-us/" (optionally with "#hash" after the slash).
 * Routes are still /[lang]/…; src/proxy.ts rewrites the unprefixed Thai URLs onto /th/….
 */
export const localePath = (locale: Locale, path = "/"): string => (locale === defaultLocale ? path : `/${locale}${path}`);

/** Page dictionaries, loaded from `src/i18n/messages/{locale}.json`. */
export const getHome = (locale: Locale): Home => getMessages(locale).home;
export const getAbout = (locale: Locale): About => getMessages(locale).about;
export const getServices = (locale: Locale): ServicesPage => getMessages(locale).services;
export const getServicePage = (locale: Locale): ServiceDetail => getMessages(locale).servicePage;

export type { About, Home, Locale, ServiceDetail, ServicesPage } from "./types";
