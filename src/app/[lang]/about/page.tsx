import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Expertise, Pillars, Story } from "@/components/about/sections";
import { Team } from "@/components/about/team";
import { Contact } from "@/components/sections/contact";
import { FloatingContact } from "@/components/sections/floating-contact";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteNav } from "@/components/sections/site-nav";
import { Testimonials } from "@/components/sections/testimonials";
import { Reveal } from "@/components/shared/reveal";
import { LetterDodge } from "@/components/text-fx/letter-dodge";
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
        <section aria-labelledby="about-title" className="container-page pt-40 pb-8 text-white lg:pt-48">
          <Reveal><p className="eyebrow mb-5">{t.intro.eyebrow}</p></Reveal>
          <Reveal delay={0.08}>
            <h1 id="about-title" className="max-w-[18ch] text-[clamp(2.25rem,5.6vw,5.5rem)] leading-[1.05] uppercase text-balance">
              <LetterDodge text={t.intro.heading[0]} />{" "}
              <span className="text-gold normal-case"><LetterDodge text={t.intro.heading[1]} /></span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}><p className="mt-8 max-w-2xl text-fog lg:text-lg">{t.intro.body}</p></Reveal>
        </section>
        <Pillars t={t.pillars} />
        <Story t={t.story} />
        <Expertise t={t.expertise} services={home.platforms.services.slice(0, 3)} />
        <Team t={t.team} />
        <Testimonials t={home.testimonials} {...p} />
        <Contact t={home.contact} {...p} />
      </main>
      <SiteFooter t={home.footer} {...p} />
      <FloatingContact t={home.floating} {...p} />
    </>
  );
}
