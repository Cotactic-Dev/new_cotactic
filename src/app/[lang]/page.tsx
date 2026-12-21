import { notFound } from "next/navigation";
import { About } from "@/components/sections/about";
import { Beliefs } from "@/components/sections/beliefs";
import { Clients } from "@/components/sections/clients";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { FloatingContact } from "@/components/sections/floating-contact";
import { Hero } from "@/components/sections/hero";
import { Insights } from "@/components/sections/insights";
import { Platforms } from "@/components/sections/platforms";
import { Process } from "@/components/sections/process";
import { Results } from "@/components/sections/results";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteNav } from "@/components/sections/site-nav";
import { Testimonials } from "@/components/sections/testimonials";
import { JsonLd } from "@/components/shared/json-ld";
import { getHome, hasLocale } from "@/content";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getHome(lang);
  const p = { locale: lang };

  return (
    <>
      <JsonLd locale={lang} />
      <SiteNav t={t.nav} services={t.platforms} {...p} />
      <main className="relative z-10 bg-navy">
        <Hero t={t.hero} {...p} />
        <About t={t.about} {...p} />
        <Platforms t={t.platforms} {...p} />
        <Process t={t.process} {...p} />
        <Beliefs t={t.beliefs} {...p} />
        <Results t={t.results} {...p} />
        <Clients t={t.clients} {...p} />
        <Faq t={t.faq} {...p} />
        <Insights t={t.insights} {...p} />
        <Testimonials t={t.testimonials} {...p} />
        <Contact t={t.contact} {...p} />
      </main>
      <SiteFooter t={t.footer} {...p} />
      <FloatingContact t={t.floating} {...p} />
    </>
  );
}
