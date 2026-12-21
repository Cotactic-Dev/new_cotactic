import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import type { SectionProps } from "@/content/types";
import { Cases, Stats } from "./results/cases";
import { Reveal } from "@/components/shared/reveal";

export function Results({ t, locale }: SectionProps<"results">) {
  return (
    <Section id="results" contained={false} lang={locale} aria-labelledby="results-title" className="bg-navy py-24 text-paper lg:py-40">
      <SectionHeading id="results-title" eyebrow={t.eyebrow} heading={t.heading} align="center" className="container-page" />
      <Cases cases={t.cases} tag={t.tag} objectiveLabel={t.objectiveLabel} channelLabel={t.channelLabel} />
      <div className="container-page text-center">
        <Stats metrics={t.stats} />
        <blockquote className="mt-24 lg:mt-40">
          <Reveal><p className="mb-5 text-lg text-fog">{t.pull.line1}</p></Reveal>
          <Reveal delay={0.1}>
          <p className="mx-auto max-w-[28ch] font-display text-[clamp(2rem,4.5vw,4.5rem)] leading-snug text-balance">
            {t.pull.line2}
          </p>
          </Reveal>
        </blockquote>
        <Reveal delay={0.18} className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href={t.ctaPrimary.href}>{t.ctaPrimary.label}</ButtonLink>
          <ButtonLink href={t.ctaSecondary.href} variant="ghost">{t.ctaSecondary.label}</ButtonLink>
        </Reveal>
      </div>
    </Section>
  );
}
