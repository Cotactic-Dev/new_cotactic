import Image from "next/image";
import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { NumberRoll } from "@/components/text-fx/number-roll";
import type { Metric, SectionProps } from "@/content/types";
import { cn } from "@/lib/utils";
import { Cases } from "./results/cases";
import styles from "./results/cases.module.css";

function Figures({ metrics, summary = false }: { metrics: Metric[]; summary?: boolean }) {
  return (
    <ul className={cn(
      "grid gap-y-8 text-center",
      summary
        ? "my-14 grid-cols-3 divide-x divide-line-dark lg:my-24"
        : "grid-cols-2 border-t border-line-dark pt-8",
      metrics.length === 3 && "sm:grid-cols-3",
      metrics.length === 4 && "sm:grid-cols-4",
    )}>
      {metrics.map((metric) => (
        <li key={metric.label} className="px-1 sm:px-4">
          <div className={cn(
            "font-display leading-none text-white",
            summary ? "text-[clamp(2rem,8vw,7rem)]" : "text-[clamp(2rem,5vw,4.5rem)]",
          )}>
            {metric.text ? <span className={styles.textMetric}>{metric.text}</span> : <NumberRoll {...metric} />}
          </div>
          <p className="mt-3 text-sm font-medium text-white/85 uppercase sm:text-lg">{metric.label}</p>
          <p className="mt-1 text-sm text-fog sm:text-base">{metric.note}</p>
        </li>
      ))}
    </ul>
  );
}

export function Results({ t, locale }: SectionProps<"results">) {
  return (
    <Section id="results" lang={locale} aria-labelledby="results-title" className="bg-navy py-18 lg:py-28">
      <SectionHeading id="results-title" eyebrow={t.eyebrow} heading={t.heading} align="center" />
      <Figures metrics={t.stats} summary />
      <p className="eyebrow">{t.tag}</p>
      <Cases label={t.tag} brands={t.cases.map(({ brand }) => brand)}>
        {t.cases.map(({ brand, logo, objective, channels, metrics }) => (
          <article key={brand} className="rounded-lg border border-line-dark bg-navy-2 px-4 py-8 sm:px-10 lg:min-h-96 lg:py-12">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <Image {...logo} alt={logo.alt} sizes="64px" className="size-16 shrink-0 rounded-full object-cover" />
                <h3 className="text-2xl text-white sm:text-3xl">{brand}</h3>
              </div>
              <dl className="flex flex-wrap gap-4 sm:gap-8">
                {[[t.objectiveLabel, objective], [t.channelLabel, channels]].map(([label, value]) => (
                  <div key={label}>
                    <dt className="mb-1 text-sm text-fog">{label}</dt>
                    <dd className="rounded-full bg-gold-soft px-4 py-1 text-lg text-gold">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Figures metrics={metrics} />
          </article>
        ))}
      </Cases>
      <div className="mt-16 text-center lg:mt-24">
        <blockquote className="mx-auto max-w-[34ch] font-display text-[clamp(1.75rem,3.2vw,3rem)] leading-snug text-balance text-white">
          <p>{t.pull.line1}</p>
          <p>{t.pull.line2}</p>
        </blockquote>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href={t.ctaPrimary.href}>{t.ctaPrimary.label}</ButtonLink>
          <ButtonLink href={t.ctaSecondary.href} variant="ghost">{t.ctaSecondary.label}</ButtonLink>
        </div>
      </div>
    </Section>
  );
}
