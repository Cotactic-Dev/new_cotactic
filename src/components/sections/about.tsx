import Image from "next/image";
import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import { InlinePlatformPills } from "@/components/text-fx/inline-photos";
import { Marquee } from "@/components/ui/marquee";
import type { SectionProps } from "@/content/types";
import { AboutBadge } from "./about/badge";

import { Reveal } from "@/components/shared/reveal";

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
          {/* Highlights as editorial rows: a gold fill sweeps in from the left on hover and the label slides along. */}
          <ul className="mt-8 border-t border-line">
            {t.highlights.map((label, i) => (
              <li key={label} className="group relative overflow-hidden border-b border-line">
                <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-x-100" />
                <div className="relative flex items-baseline gap-5 px-1 py-4 transition-[padding] duration-500 ease-[var(--ease-expo)] group-hover:px-5 sm:gap-8">
                  <span className="w-8 shrink-0 text-sm text-stone tabular-nums transition-colors group-hover:text-navy">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[1.75rem] leading-tight sm:text-[2.25rem] lg:text-[2.75rem]">{label}</span>
                </div>
              </li>
            ))}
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
