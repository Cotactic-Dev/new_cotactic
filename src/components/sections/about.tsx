import { Building2, Magnet, Megaphone } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import { InlinePlatformPills } from "@/components/text-fx/inline-photos";
import { Marquee } from "@/components/ui/marquee";
import type { SectionProps } from "@/content/types";
import { AboutBadge } from "./about/badge";
import { Reveal } from "@/components/shared/reveal";

/** Icons for the three highlights, in order (Brand Awareness, Lead Generation, B2B Marketing). */
const HIGHLIGHT_ICONS = [Megaphone, Magnet, Building2];

export function About({ t, locale }: SectionProps<"about">) {
  const logos = t.media.map((logo) => (
    <Image
      key={logo.src}
      {...logo}
      alt={logo.alt}
      sizes="112px"
      className="h-10 w-auto max-w-28 shrink-0 object-contain grayscale hover:grayscale-0 motion-safe:transition-[filter]"
    />
  ));

  return (
    <Section id="about" aria-labelledby="about-title" lang={locale} contained={false} padded={false} className="bg-paper text-ink">
      <div className="container-page grid gap-10 py-24 lg:grid-cols-12 lg:gap-6 lg:py-40">
        <div className="flex items-center justify-between gap-5 lg:col-span-3 lg:flex-col lg:items-start lg:justify-start lg:gap-14 lg:pt-4">
          <p className="eyebrow text-stone">{t.eyebrow}</p>
          <h2 id="about-title" className="sr-only">{t.heading}</h2>
          <AboutBadge text={t.badge} />
        </div>
        <div className="min-w-0 lg:col-span-9">
          <Reveal>
          <InlinePlatformPills
            parts={t.statement}
            className="font-display text-[2rem] leading-[1.35] text-balance sm:text-[2.5rem] lg:text-[clamp(2.5rem,3.9vw,4.5rem)]"
          />
          </Reveal>
          <Reveal delay={0.1}><p className="mt-8 text-lg leading-relaxed text-stone">{t.paragraphs[0]}</p></Reveal>
          <Reveal delay={0.18}>
          {/* Highlights as tiles: index, icon chip and label; hover turns the tile navy and the chip gold. */}
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {t.highlights.map((label, i) => {
              const Icon = HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length];
              return (
                <li
                  key={label}
                  className="group relative flex items-center gap-4 overflow-hidden rounded-2xl bg-white p-4 ring-1 ring-line transition-colors duration-500 hover:bg-navy hover:text-white sm:flex-col sm:items-start sm:gap-8 sm:p-5"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist text-navy transition-[background-color,transform] duration-500 group-hover:-rotate-12 group-hover:bg-gold">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span className="font-display text-lg leading-tight lg:text-xl">{label}</span>
                  <span aria-hidden className="absolute top-4 right-5 font-display text-xs tracking-[0.2em] text-stone tabular-nums transition-colors duration-500 group-hover:text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </li>
              );
            })}
          </ul>
          </Reveal>
          <Reveal delay={0.26}><ButtonLink href={t.cta.href} className="mt-10">{t.cta.label}</ButtonLink></Reveal>
        </div>
      </div>
      <div className="bg-mist py-6">
        <div className="container-page flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
          <p className="eyebrow shrink-0 text-stone">{t.mediaLabel}</p>
          <Marquee
            aria-hidden
            pauseOnHover
            className="min-w-0 p-0 mix-blend-multiply [--duration:48s] [--gap:3rem] motion-reduce:hidden"
          >
            {logos}
          </Marquee>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5 mix-blend-multiply motion-safe:sr-only">
            {logos}
          </div>
        </div>
      </div>
    </Section>
  );
}
