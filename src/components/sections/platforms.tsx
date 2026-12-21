import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import type { SectionProps } from "@/content/types";
import { ServiceRow } from "./platforms/service-row";
import styles from "./platforms/services.module.css";

export function Platforms({ t, locale }: SectionProps<"platforms">) {
  return (
    <Section id="platforms" aria-labelledby="platforms-title" lang={locale} className="bg-navy py-24 lg:py-40">
      <SectionHeading id="platforms-title" eyebrow={t.eyebrow} heading={t.heading} align="center" />
      <p className="mx-auto mt-5 max-w-[60ch] text-center text-balance text-fog lg:text-lg">{t.quote}</p>

      <ol className="mt-14 border-b border-line-dark lg:mt-24">
        {t.services.map(({ title, body, tags, href }, index) => (
          <ServiceRow key={title} index={index}>
            <a
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
              className={`${styles.row} relative isolate grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3 gap-y-4 py-8 text-paper lg:grid-cols-[4rem_minmax(0,1fr)_auto_auto] lg:items-center lg:gap-x-8 lg:px-6 lg:py-10`}
            >
              <span aria-hidden className={`${styles.number} mt-1 font-display text-lg text-gold tabular-nums lg:mt-0 lg:text-2xl`}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-[clamp(1.6rem,3vw,2.8rem)] text-balance">{title}</h3>
                <div className={`${styles.description} grid`}>
                  <div className="overflow-hidden">
                    <p className="mt-3 line-clamp-2 max-w-[60ch] text-fog lg:line-clamp-none">{body}</p>
                  </div>
                </div>
              </div>
              <div className="col-span-2 col-start-2 flex flex-wrap gap-2 lg:col-auto">
                {tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-current/25 px-3 py-1 text-sm">{tag}</span>
                ))}
              </div>
              <ArrowRight aria-hidden strokeWidth={1.5} className="col-start-3 row-start-1 mt-1 size-6 lg:col-start-4 lg:mt-0 lg:size-9" />
            </a>
          </ServiceRow>
        ))}
      </ol>

      <div className="mt-12 text-center lg:mt-16">
        <ButtonLink href={t.servicesCta.href}>{t.servicesCta.label}</ButtonLink>
      </div>
    </Section>
  );
}
