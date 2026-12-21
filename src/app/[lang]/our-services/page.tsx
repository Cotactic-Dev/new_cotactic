import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Contact } from "@/components/sections/contact";
import { FloatingContact } from "@/components/sections/floating-contact";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteNav } from "@/components/sections/site-nav";
import { ServiceGrid, ServicesCta, ServicesHero, WhyUs } from "@/components/services/sections";
import { getHome, getServices, hasLocale, localePath } from "@/content";

export async function generateMetadata({ params }: PageProps<"/[lang]/our-services">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getServices(lang);
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: localePath(lang, "/our-services/"),
      languages: { th: "/our-services/", en: "/en/our-services/", "x-default": "/our-services/" },
    },
  };
}

export default async function OurServicesPage({ params }: PageProps<"/[lang]/our-services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const home = getHome(lang);
  const t = getServices(lang);
  const p = { locale: lang };
  // Home-page anchors (#results, …) point back to the home page from here.
  const nav = {
    ...home.nav,
    links: home.nav.links.map((link) => (link.href.startsWith("#") ? { ...link, href: localePath(lang, `/${link.href}`) } : link)),
    cta: { ...home.nav.cta, href: "#contact" },
  };

  return (
    <>
      <SiteNav t={nav} services={home.platforms} page="/our-services/" {...p} />
      <main className="relative z-10 bg-navy">
        <ServicesHero t={t.hero} images={t.list.items.map((item) => home.platforms.services[item.service].image)} />
        <WhyUs t={t.why} />
        <ServiceGrid t={t.list} services={home.platforms.services} />
        <ServicesCta t={t.cta} />
        <Contact t={home.contact} {...p} />
      </main>
      <SiteFooter t={home.footer} {...p} />
      <FloatingContact t={home.floating} {...p} />
    </>
  );
}
