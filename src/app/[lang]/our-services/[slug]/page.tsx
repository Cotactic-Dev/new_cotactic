import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Contact } from "@/components/sections/contact";
import { FloatingContact } from "@/components/sections/floating-contact";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteNav } from "@/components/sections/site-nav";
import { Testimonials } from "@/components/sections/testimonials";
import { ServiceHero, ServiceOutline } from "@/components/services/detail";
import { SemHero, SemSections } from "@/components/services/sem/sem-page";
import { SeoHero } from "@/components/services/seo/hero";
import { SeoSections } from "@/components/services/seo/seo-page";
import { WpHero } from "@/components/services/wordpress/hero";
import { WordpressSections } from "@/components/services/wordpress/wordpress-page";
import { getHome, getServicePage, hasLocale, localePath, locales } from "@/content";
import { getPosts, summarise } from "@/lib/wp";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => Object.keys(getServicePage(lang).pages).map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/our-services/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const page = getServicePage(lang).pages[slug];
  if (!page) return {};
  const service = getHome(lang).platforms.services[page.service];
  const path = `/our-services/${slug}/`;
  return {
    title: `${service.title} | Cotactic Media`,
    description: service.body,
    alternates: {
      canonical: localePath(lang, path),
      languages: { th: path, en: `/en${path}`, "x-default": path },
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps<"/[lang]/our-services/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getServicePage(lang);
  const page = t.pages[slug];
  if (!page) notFound();
  const home = getHome(lang);
  const service = home.platforms.services[page.service];
  const p = { locale: lang };
  const nav = {
    ...home.nav,
    links: home.nav.links.map((link) => (link.href.startsWith("#") ? { ...link, href: localePath(lang, `/${link.href}`) } : link)),
    cta: { ...home.nav.cta, href: "#contact" },
  };

  return (
    <>
      <SiteNav t={nav} services={home.platforms} page={`/our-services/${slug}/`} {...p} />
      <main className="relative z-10 bg-navy">
        {page.content ? (
          <>
            <SeoHero
              back={{ label: t.back, href: localePath(lang, "/our-services/") }}
              eyebrow={service.title}
              heading={page.heading}
              body={page.content.sub}
              image={service.image}
              cta={home.nav.cta.label}
              metrics={[0, 1, 3].map((i) => ({ name: page.content!.cases.items[i].name, ...page.content!.cases.items[i].metrics[0] }))}
            />
            <SeoSections
              t={page.content}
              posts={(await getPosts(lang, { category: "seo" })).slice(0, 4).map((post) => summarise(post, lang))}
              blogHref={localePath(lang, "/blog/category/seo/")}
              // The cotactic-form plugin's SEO questions, asked while the free check runs.
              questions={home.contact.form.steps.flatMap((s) => s.questions).filter((q) => q.key === "avg_order_value" || q.key === "seo_monthly_budget")}
            />
          </>
        ) : page.sem ? (
          <>
            <SemHero
              back={{ label: t.back, href: localePath(lang, "/our-services/") }}
              eyebrow={service.title}
              heading={page.heading}
              body={page.sem.sub}
              formats={page.sem.formats}
              cta={home.nav.cta.label}
            />
            <SemSections t={page.sem} seoHref={localePath(lang, page.sem.seo.href)} />
            <Testimonials t={home.testimonials} {...p} />
          </>
        ) : page.wordpress ? (
          <>
            <WpHero
              back={{ label: t.back, href: localePath(lang, "/our-services/") }}
              eyebrow={service.title}
              heading={page.heading}
              t={page.wordpress}
              cta={home.nav.cta.label}
            />
            <WordpressSections t={page.wordpress} cta={home.nav.cta.label} />
            <Testimonials t={home.testimonials} {...p} />
          </>
        ) : (
          <>
            <ServiceHero
              back={{ label: t.back, href: localePath(lang, "/our-services/") }}
              eyebrow={service.title}
              heading={page.heading}
              body={service.body}
              image={service.image}
              cta={home.nav.cta.label}
            />
            <ServiceOutline label={t.structure} placeholder={t.placeholder} sections={page.sections} />
          </>
        )}
        <Contact t={home.contact} {...p} />
      </main>
      <SiteFooter t={home.footer} {...p} />
      <FloatingContact t={home.floating} {...p} />
    </>
  );
}
