import { ArrowLeft, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { wordpressPage } from "@/content/assets";
import type { WordpressContent } from "@/content/types";

/**
 * WordPress page hero: navy gradient (same as the other service pages), heading + live tagline + sub + CTA left;
 * the WordPress mascot artwork right with two floating glass cards (starting price, SEO/AEO/GEO) — the
 * stacked info-card idea from the decorear headless-cms hero, filled only with live copy.
 */
export function WpHero({
  back, eyebrow, heading, t, cta,
}: {
  back: { label: string; href: string };
  eyebrow: string;
  heading: string;
  t: WordpressContent;
  cta: string;
}) {
  return (
    <section aria-labelledby="service-title" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#041936_0%,#163E71_100%)] text-white">
      <div aria-hidden className="absolute top-1/4 right-[-12%] -z-10 size-[44rem] rounded-full bg-gold/10 blur-[120px]" />
      <div className="container-page grid items-center gap-14 pt-32 pb-20 lg:grid-cols-12 lg:pt-36 lg:pb-24">
        <div className="lg:col-span-6">
          <Reveal>
            <Link href={back.href} className="mb-6 inline-flex items-center gap-2 text-sm text-fog transition-colors hover:text-gold">
              <ArrowLeft aria-hidden className="size-4" />{back.label}
            </Link>
          </Reveal>
          <Reveal delay={0.05}><p className="eyebrow mb-5">{eyebrow}</p></Reveal>
          <Reveal delay={0.1}>
            <h1 id="service-title" className="max-w-[16ch] font-display text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.15] text-balance">{heading}</h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 font-display text-[clamp(1.125rem,1.8vw,1.5rem)] leading-snug text-balance text-gold">{t.tagline}</p>
          </Reveal>
          <Reveal delay={0.18}><p className="mt-5 max-w-xl text-lg leading-relaxed text-fog">{t.sub}</p></Reveal>
          <Reveal delay={0.24}>
            <a href="#contact" className="btn-cotactic mt-8">{cta}</a>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-6">
          <div className="relative mx-auto w-full max-w-[34rem] pb-6 sm:pb-0">
            <Image
              {...wordpressPage.hero}
              alt={wordpressPage.hero.alt}
              sizes="(min-width: 1024px) 34rem, 88vw"
              priority
              className="relative h-auto w-full drop-shadow-2xl"
            />
            {/* Starting price. */}
            <div
              className="absolute top-[6%] right-0 rounded-2xl border border-white/15 bg-navy/85 px-5 py-4 shadow-xl shadow-black/30 backdrop-blur-md motion-safe:animate-[seo-float_7s_ease-in-out_infinite] sm:-right-6"
            >
              <p className="text-xs text-white/80">{t.price.label}</p>
              <p className="mt-1 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] leading-none whitespace-nowrap text-white tabular-nums">{t.price.value}</p>
            </div>
            {/* Search-readiness badges. */}
            <ul
              className="absolute bottom-0 left-0 flex gap-2 rounded-2xl border border-white/15 bg-navy/85 p-2.5 shadow-xl shadow-black/30 backdrop-blur-md motion-safe:animate-[seo-float_7s_ease-in-out_infinite] sm:-bottom-4 sm:left-[16%]"
              style={{ animationDelay: "-3.5s" }}
            >
              {t.badges.map((b) => (
                <li key={b} className="flex items-center gap-1.5 rounded-xl bg-navy-2 py-2 pr-3 pl-2 font-display text-sm text-white">
                  <span className="grid size-5 place-items-center rounded-full bg-gold text-navy"><Check aria-hidden className="size-3.5" strokeWidth={3} /></span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
