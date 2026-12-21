import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutHero, Beliefs, Focus, Gallery, Intro, Why } from "@/components/about/sections";
import { Team } from "@/components/about/team";
import { Contact } from "@/components/sections/contact";
import { FloatingContact } from "@/components/sections/floating-contact";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteNav } from "@/components/sections/site-nav";
import { getHome, hasLocale } from "@/content";
import { getAbout } from "@/content/about";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getAbout(lang);
  return { title: meta.title, description: meta.description, alternates: { canonical: `/${lang}/about` } };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const home = getHome(lang);
  const t = getAbout(lang);
  const p = { locale: lang };
  // Home-page anchors (#platforms, …) point back to the home page from here.
  const nav = {
    ...home.nav,
    links: home.nav.links.map((link) => (link.href.startsWith("#") ? { ...link, href: `/${lang}${link.href}` } : link)),
    cta: { ...home.nav.cta, href: "#contact" },
  };

  return (
    <>
      <SiteNav t={nav} services={home.platforms} page="/about" {...p} />
      <main className="relative z-10 bg-navy">
        <AboutHero t={t.hero} {...p} />
        <Intro t={t.intro} />
        <Beliefs t={t.beliefs} />
        <Why t={t.why} gallery={t.gallery} />
        <Gallery t={t.gallery} />
        <Team t={t.team} />
        <Focus t={t.focus} services={home.nav.servicesMenu.items.map((i) => home.platforms.services[i].title)} logos={home.clients.logos} />
        <Contact t={home.contact} {...p} />
      </main>
      <SiteFooter t={home.footer} {...p} />
      <FloatingContact t={home.floating} {...p} />
    </>
  );
}
