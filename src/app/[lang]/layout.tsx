import type { Metadata, Viewport } from "next";
import { Anuphan } from "next/font/google";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { SmoothScroll } from "@/components/shared/smooth-scroll";
import { getHome, hasLocale, localePath, locales } from "@/content";
import { site } from "@/content/site";
import "./globals.css";

const sans = Anuphan({ variable: "--font-anuphan", subsets: ["thai", "latin"], display: "swap" });
const display = localFont({ src: "./Cotactic-Font.ttf", variable: "--font-cotactic", display: "swap" });

export const dynamicParams = false;
// Re-render daily so the years-in-business count (site.founded) rolls over without a deploy.
export const revalidate = 86400;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getHome(lang);
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? site.url),
    title: meta.title,
    description: meta.description,
    applicationName: site.name,
    // Concept build: keep it out of search results (it would duplicate cotactic.com) unless explicitly allowed.
    robots: process.env.NEXT_PUBLIC_ALLOW_INDEX === "true" ? undefined : { index: false, follow: false },
    alternates: { canonical: localePath(lang), languages: { th: "/", en: "/en/", "x-default": "/" } },
    openGraph: {
      type: "website",
      locale: meta.ogLocale,
      siteName: site.name,
      title: meta.title,
      description: meta.description,
      images: [{ url: "/images/hero/mascot.webp", width: 2560, height: 1440 }],
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

export const viewport: Viewport = { themeColor: "#041936", colorScheme: "dark" };

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-svh">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
