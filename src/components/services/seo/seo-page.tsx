import { ArrowRight, Check, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CompactPost } from "@/components/blog/cards";
import { Accordion } from "@/components/sections/faq/accordion";
import { Reveal } from "@/components/shared/reveal";
import { Marquee } from "@/components/ui/marquee";
import { seoPage } from "@/content/assets";
import type { LeadQuestion, SeoContent } from "@/content/types";
import type { PostSummary } from "@/lib/blog-format";
import { cn } from "@/lib/utils";
import { SeoCases } from "./cases";
import { SeoChecker } from "./checker";
import { SeoIndustries } from "./industries";
import { SeoMeasure } from "./measure";
import { ArticleLink, SeoHeading } from "./parts";
import { SeoServicesRail } from "./services-rail";

/** Everything between the hero and the contact section of /our-services/seo/ (live cotactic.com content). */
export function SeoSections({ t, posts, blogHref, questions }: { t: SeoContent; posts: PostSummary[]; blogHref: string; questions: LeadQuestion[] }) {
  const arrows = { prev: t.cases.prev, next: t.cases.next };
  return (
    <>
      {/* Clients: logo marquee on mist (logos are colour-on-white, so only on a light band). */}
      <section aria-labelledby="seo-clients-title" className="bg-mist py-14 text-ink lg:py-16">
        <div className="container-page">
          <Reveal><h2 id="seo-clients-title" className="text-center text-lg font-semibold text-stone lg:text-xl">{t.clients}</h2></Reveal>
        </div>
        <Marquee pauseOnHover repeat={3} className="mt-8 [--duration:45s] [--gap:1rem]">
          {seoPage.clients.map((logo) => (
            <span key={logo.src} className="grid h-20 w-44 place-items-center rounded-2xl bg-white px-5">
              <Image {...logo} alt={logo.alt} sizes="160px" className="max-h-12 w-auto object-contain grayscale transition-[filter] duration-300 hover:grayscale-0" />
            </span>
          ))}
        </Marquee>
      </section>

      {/* Free SEO check (mockup: sample result, clearly labelled). */}
      <section aria-labelledby="seo-check-title" className="bg-mist pb-20 text-ink lg:pb-28">
        <div className="container-page"><Reveal><SeoChecker t={t.checker} questions={questions} /></Reveal></div>
      </section>

      {/* Case results: slider. */}
      <section aria-labelledby="seo-cases-title" className="bg-navy py-20 text-white lg:py-28">
        <div className="container-page">
          <SeoHeading id="seo-cases-title" heading={t.cases.heading} />
          <div className="mt-6 lg:-mt-12"><SeoCases t={t.cases} images={seoPage.cases} /></div>
        </div>
      </section>

      {/* Industries: tabs. */}
      <section aria-labelledby="seo-industries-title" className="bg-paper py-20 text-ink lg:py-28">
        <div className="container-page">
          <SeoHeading id="seo-industries-title" heading={t.industries.heading} body={t.industries.intro} tone="light" />
          <div className="mt-12"><SeoIndustries t={t.industries} icons={seoPage.industries} /></div>
        </div>
      </section>

      {/* Services: horizontal rail. */}
      <section aria-labelledby="seo-services-title" className="overflow-hidden bg-navy-2 py-20 text-white lg:py-28">
        <div className="container-page">
          <SeoHeading id="seo-services-title" heading={t.services.heading} />
        </div>
        <div className="mt-6 lg:-mt-12"><SeoServicesRail t={t.services} images={seoPage.services} labels={arrows} /></div>
        <div className="container-page mt-10">
          <a href="#contact" className="btn-cotactic">{t.services.cta}</a>
        </div>
      </section>

      {/* Reasons: sticky heading left, numbered reasons right. */}
      <section aria-labelledby="seo-reasons-title" className="bg-paper py-20 text-ink lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SeoHeading id="seo-reasons-title" heading={t.reasons.heading} tone="light" />
              <Reveal delay={0.12}><a href="#contact" className="btn-ink mt-8">{t.reasons.cta}</a></Reveal>
            </div>
          </div>
          <ol className="grid gap-4 lg:col-span-7">
            {t.reasons.items.map((r, i) => (
              <li key={r.title}>
                <Reveal delay={0.04 * i} className="h-full">
                  <article className="flex gap-5 rounded-[24px] border border-line bg-white p-6 sm:p-8">
                    <span className="font-display text-3xl leading-none text-navy/25 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-xl font-semibold text-ink">{r.title}</h3>
                      <p className="mt-3 leading-relaxed text-stone">{r.body}</p>
                      <ArticleLink {...r.link} tone="light" />
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pricing: 4 packages, rows aligned for comparison, Popular highlighted. No prices (none on live). */}
      <section aria-labelledby="seo-pricing-title" className="bg-navy py-20 text-white lg:py-28">
        <div className="container-page">
          <SeoHeading id="seo-pricing-title" heading={t.pricing.heading} align="center" />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {t.pricing.packages.map((p, i) => (
              <li key={p.name}>
                <Reveal delay={0.06 * i} className="h-full">
                  <article className={cn("relative flex h-full flex-col rounded-[24px] p-6", p.popular ? "bg-gold text-navy shadow-2xl shadow-gold/20 xl:-translate-y-3" : "border border-line-dark bg-navy-2 text-white")}>
                    {p.popular && <span className="absolute -top-3 right-6 rounded-full bg-navy px-3 py-1 text-xs font-semibold tracking-wide text-gold uppercase">{t.pricing.popular}</span>}
                    <h3 className="font-display text-xl">{p.name}</h3>
                    <p className={cn("mt-1 text-sm", p.popular ? "text-navy/70" : "text-fog")}>{p.term}</p>
                    <ul className={cn("mt-6 grid flex-1 content-start gap-3 border-t pt-6 text-sm", p.popular ? "border-navy/15" : "border-line-dark")}>
                      {p.rows.map((row) => (
                        <li key={row.text} className={cn("flex items-start gap-2.5 leading-snug", !row.ok && (p.popular ? "text-navy/40" : "text-white/35"))}>
                          <span className="sr-only">{row.ok ? t.pricing.included : t.pricing.excluded}:</span>
                          {row.ok ? (
                            <Check aria-hidden className={cn("mt-0.5 size-4 shrink-0", p.popular ? "text-navy" : "text-gold")} strokeWidth={3} />
                          ) : (
                            <X aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} />
                          )}
                          <span className={cn(!row.ok && "line-through decoration-1")}>{row.text}</span>
                        </li>
                      ))}
                    </ul>
                    <a href="#contact" className={cn("mt-8 justify-center px-4 text-sm whitespace-nowrap", p.popular ? "btn-ink" : "btn-cotactic")}>{t.pricing.cta}</a>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* White-hat SEO / E-E-A-T benefits on gold. */}
      <section aria-labelledby="seo-eeat-title" className="bg-gold py-20 text-ink lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SeoHeading id="seo-eeat-title" heading={t.eeat.heading} body={t.eeat.body} tone="light" />
            <Reveal delay={0.12}><a href="#contact" className="btn-ink mt-8">{t.eeat.cta}</a></Reveal>
          </div>
          <ul className="grid content-center gap-3 sm:grid-cols-2 lg:col-span-7">
            {t.eeat.items.map((item, i) => (
              <li key={item}>
                <Reveal delay={0.05 * i} className="h-full">
                  <div className="flex h-full items-center gap-4 rounded-2xl bg-white/70 p-5 backdrop-blur">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-navy text-gold"><Check aria-hidden className="size-5" strokeWidth={3} /></span>
                    <span className="font-semibold leading-snug">{item}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process: 5 numbered steps. */}
      <section aria-labelledby="seo-process-title" className="bg-navy py-20 text-white lg:py-28">
        <div className="container-page">
          <SeoHeading id="seo-process-title" heading={t.process.heading} />
          <ol className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {t.process.items.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={0.06 * i} className="h-full">
                  <article className="group flex h-full flex-col rounded-[24px] border border-line-dark p-6 transition-colors hover:border-gold/60">
                    <div className="flex items-center justify-between">
                      <Image {...seoPage.steps[i]} alt="" sizes="56px" className="size-14 rounded-2xl" />
                      <span className="font-display text-4xl text-white/15 tabular-nums transition-colors group-hover:text-gold">{i + 1}</span>
                    </div>
                    <h3 className="mt-6 text-xl font-semibold text-white">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-fog">{step.body}</p>
                    <div className="mt-auto"><ArticleLink {...step.link} /></div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal className="mt-10"><a href="#contact" className="btn-cotactic">{t.process.cta}</a></Reveal>
        </div>
      </section>

      {/* Measurement: 3 pillars + report-style panel (metric names only). */}
      <section aria-labelledby="seo-measure-title" className="bg-navy-2 py-20 text-white lg:py-28">
        <div className="container-page">
          <SeoHeading id="seo-measure-title" heading={t.measure.heading} body={t.measure.body} />
          <div className="mt-12"><SeoMeasure t={t.measure} /></div>
        </div>
      </section>

      {/* Getting ready. */}
      <section aria-labelledby="seo-prepare-title" className="bg-paper py-20 text-ink lg:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <Image {...seoPage.prepare} alt="" sizes="(min-width: 1024px) 600px, 92vw" className="h-auto w-full rounded-[28px]" />
          </Reveal>
          <div className="lg:col-span-6">
            <SeoHeading id="seo-prepare-title" heading={t.prepare.heading} body={t.prepare.body} tone="light" />
            <ol className="mt-8 grid gap-3">
              {t.prepare.items.map((item, i) => (
                <li key={item}>
                  <Reveal delay={0.05 * i}>
                    <div className="flex items-center gap-4 rounded-2xl bg-white p-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold font-display text-navy tabular-nums">{i + 1}</span>
                      <span className="font-semibold">{item}</span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Reveal delay={0.15}><a href="#contact" className="btn-ink mt-8">{t.prepare.cta}</a></Reveal>
          </div>
        </div>
      </section>

      {/* SEO articles from the blog. */}
      {posts.length > 0 && (
        <section aria-labelledby="seo-insights-title" className="bg-mist py-20 text-ink lg:py-28">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SeoHeading id="seo-insights-title" heading={t.insights.heading} tone="light" />
              <Link href={blogHref} className="group inline-flex items-center gap-2 font-semibold text-navy">
                {t.insights.more}<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <ul className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {posts.map((post) => <li key={post.id}><CompactPost post={post} /></li>)}
            </ul>
          </div>
        </section>
      )}

      {/* FAQ. */}
      <section aria-labelledby="seo-faq-title" className="bg-navy py-20 text-white lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32"><SeoHeading id="seo-faq-title" heading={t.faq.heading} /></div>
          </div>
          <Reveal delay={0.1} className="lg:col-span-7"><Accordion items={t.faq.items} /></Reveal>
        </div>
      </section>
    </>
  );
}
