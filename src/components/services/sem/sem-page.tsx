import { ArrowLeft, ArrowRight, ImageIcon, Search, Video } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SeoHeading } from "@/components/services/seo/parts";
import { Reveal } from "@/components/shared/reveal";
import { Marquee } from "@/components/ui/marquee";
import { semPage } from "@/content/assets";
import type { SemContent } from "@/content/types";
import { cn } from "@/lib/utils";
import { SemWhyWheel } from "./why-wheel";

const pad = (n: number) => String(n).padStart(2, "0");
const FORMAT_ICONS = [Search, Video, ImageIcon];

/**
 * SEM page hero: same frame as the SEO hero (navy gradient, back link, eyebrow, h1, sub, CTA). The mascot card carries
 * the three ad formats named in the live description as floating chips (no figures); press logos sit underneath.
 */
export function SemHero({
  back, eyebrow, heading, body, formats, cta,
}: {
  back: { label: string; href: string };
  eyebrow: string;
  heading: string;
  body: string;
  formats: string[];
  cta: string;
}) {
  const spots = ["-left-4 top-[10%] sm:-left-10", "-right-3 top-[42%] sm:-right-8", "left-[8%] -bottom-4"];
  return (
    <section aria-labelledby="service-title" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#041936_0%,#163E71_100%)] text-white">
      <div aria-hidden className="absolute top-1/3 right-[-10%] -z-10 size-[42rem] rounded-full bg-gold/10 blur-[120px]" />
      <div className="container-page grid items-center gap-14 pt-36 pb-14 lg:grid-cols-12 lg:pt-44 lg:pb-20">
        <div className="lg:col-span-7">
          <Reveal>
            <Link href={back.href} className="mb-8 inline-flex items-center gap-2 text-sm text-fog transition-colors hover:text-gold">
              <ArrowLeft aria-hidden className="size-4" />{back.label}
            </Link>
          </Reveal>
          <Reveal delay={0.05}><p className="eyebrow mb-5">{eyebrow}</p></Reveal>
          <Reveal delay={0.1}>
            <h1 id="service-title" className="max-w-[18ch] font-display text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.15] text-balance">{heading}</h1>
          </Reveal>
          <Reveal delay={0.16}><p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-fog">{body}</p></Reveal>
          <Reveal delay={0.22}><a href="#contact" className="btn-cotactic mt-10">{cta}</a></Reveal>
        </div>
        <Reveal delay={0.15} className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-square rounded-[28px] bg-paper p-8 shadow-2xl shadow-black/30">
              <Image {...semPage.hero} alt={semPage.hero.alt} sizes="(min-width: 1024px) 28rem, 80vw" priority className="size-full object-contain" />
            </div>
            {formats.map((f, i) => {
              const Icon = FORMAT_ICONS[i % FORMAT_ICONS.length];
              return (
                <div
                  key={f}
                  className={cn(
                    "absolute flex items-center gap-2.5 rounded-full bg-white/95 py-2 pr-5 pl-2 text-navy shadow-xl shadow-black/25 backdrop-blur motion-safe:animate-[seo-float_7s_ease-in-out_infinite]",
                    spots[i],
                  )}
                  style={{ animationDelay: `${i * -2.3}s` }}
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy text-gold"><Icon aria-hidden className="size-4" /></span>
                  <span className="font-semibold whitespace-nowrap">{f}</span>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
      <div className="container-page pb-16 lg:pb-20">
        <Reveal delay={0.25}>
          <ul className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            {semPage.press.map((logo) => (
              <li key={logo.src} className="grid h-12 place-items-center rounded-xl bg-white px-4">
                <Image {...logo} alt={logo.alt} sizes="140px" className="h-7 w-auto object-contain" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/** Everything between the hero and the testimonials of /our-services/sem/ (live wording, docs/scrape/SEM.md). */
export function SemSections({ t, seoHref }: { t: SemContent; seoHref: string }) {
  return (
    <>
      {/* Clients: logo marquee on mist. */}
      <section aria-labelledby="sem-clients-title" className="bg-mist py-14 text-ink lg:py-16">
        <div className="container-page">
          <Reveal><h2 id="sem-clients-title" className="text-center text-lg font-semibold text-stone lg:text-xl">{t.clients.heading}</h2></Reveal>
        </div>
        <Marquee pauseOnHover repeat={3} className="mt-8 [--duration:40s] [--gap:1rem]">
          {semPage.clients.map((logo) => (
            <span key={logo.src} className="grid size-24 place-items-center rounded-full bg-white p-3 shadow-sm">
              <Image {...logo} alt={logo.alt} sizes="96px" className="size-full object-contain" />
            </span>
          ))}
        </Marquee>
      </section>

      {/* Why Cotactic: scroll dial (stacked list below lg / reduced motion). */}
      <section aria-labelledby="sem-why-title" className="relative overflow-x-clip bg-navy text-white">
        <SemWhyWheel t={t.why} counter={t.wheel.counter} />
      </section>

      {/* Channels. */}
      <section aria-labelledby="sem-channels-title" className="bg-paper py-20 text-ink lg:py-28">
        <div className="container-page">
          <SeoHeading id="sem-channels-title" heading={t.channels.heading} body={t.channels.sub} tone="light" align="center" />
          <Reveal delay={0.1}>
            <ul className="mx-auto mt-12 grid w-fit grid-cols-4 gap-4 sm:gap-6 lg:grid-cols-8">
              {semPage.channels.map((logo) => (
                <li key={logo.src} className="grid size-16 place-items-center rounded-full bg-white p-3.5 shadow-lg shadow-navy/10 transition-transform duration-500 ease-[var(--ease-expo)] hover:-translate-y-1.5 sm:size-24 sm:p-4">
                  <Image {...logo} alt={logo.alt} sizes="96px" className="size-full object-contain" />
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-10 flex flex-wrap justify-center gap-2.5">
              {t.channels.services.map((s) => (
                <li key={s} className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy">{s}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* What SEM is + the Google Ads service + industries. */}
      <section aria-labelledby="sem-intro-title" className="bg-navy-2 py-20 text-white lg:py-28">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SeoHeading id="sem-intro-title" heading={t.intro.heading} body={t.intro.body} />
              <Reveal delay={0.12}>
                <div className="mt-10 flex gap-5 rounded-[24px] border border-line-dark bg-white/[0.04] p-6 sm:p-8">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold">
                    <Image {...semPage.up} alt="" sizes="30px" className="size-6" />
                  </span>
                  <div>
                    <h3 className="text-xl text-white">{t.intro.serviceTitle}</h3>
                    <p className="mt-3 leading-relaxed text-pretty text-fog">{t.intro.serviceBody}</p>
                  </div>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[28px] bg-paper shadow-2xl shadow-black/30">
                <Image {...semPage.intro} alt={semPage.intro.alt} sizes="(min-width: 1024px) 28rem, 90vw" className="size-full object-cover" />
              </div>
            </Reveal>
          </div>

          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.intro.industries.map((ind, i) => (
              <Reveal key={ind.name} delay={i * 0.06}>
                <li className="flex h-full flex-col rounded-[24px] bg-paper p-6 text-ink transition-transform duration-500 ease-[var(--ease-expo)] hover:-translate-y-1.5">
                  <Image {...semPage.industries[i]} alt="" sizes="56px" className="size-14 rounded-2xl" />
                  <p lang="en" className="eyebrow mt-6 text-stone">{ind.name}</p>
                  <h3 className="mt-2 text-xl text-navy">{ind.label}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-pretty text-stone">{ind.body}</p>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.1}>
            <div className="mt-12 flex justify-center"><a href="#contact" className="btn-cotactic">{t.intro.cta}</a></div>
          </Reveal>
        </div>
      </section>

      {/* Cross-link to the SEO page. */}
      <Link href={seoHref} className="group block bg-gold text-navy">
        <span className="container-page flex items-center justify-between gap-6 py-7 lg:py-9">
          <span className="font-display text-[clamp(1.15rem,2.2vw,1.75rem)] leading-snug text-balance">{t.seo.text}</span>
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-navy text-gold transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-1.5">
            <ArrowRight aria-hidden className="size-5" />
          </span>
        </span>
      </Link>

      {/* Google Ads benefits. */}
      <section aria-labelledby="sem-benefits-title" className="bg-paper py-20 text-ink lg:py-28">
        <div className="container-page">
          <SeoHeading id="sem-benefits-title" heading={t.benefits.heading} tone="light" />
          <ol className="mt-12 grid border-t border-line sm:grid-cols-2">
            {t.benefits.items.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 0.08}>
                <li className={cn("flex h-full gap-5 border-b border-line py-10 sm:px-8", i % 2 === 0 ? "sm:border-r sm:pl-0" : "sm:pr-0")}>
                  <div className="flex shrink-0 flex-col items-center gap-4">
                    <span aria-hidden className="font-display text-4xl text-navy/25 tabular-nums">{pad(i + 1)}</span>
                    <Image {...semPage.benefits[i]} alt="" sizes="48px" className="size-12 rounded-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl leading-snug text-navy lg:text-2xl">{item.title}</h3>
                    <p className="mt-3 leading-relaxed text-pretty text-stone">{item.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
