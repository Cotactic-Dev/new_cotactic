import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import type { SectionProps } from "@/content/types";
import { splitWords } from "@/lib/split-text";
import { ServicePanel, serviceLink } from "./platforms/service-panel";
import { HeadingUnderline, ServiceRow, ServiceStack } from "./platforms/service-row";
import { SweepHeading } from "./platforms/sweep-heading";
import { Reveal } from "@/components/shared/reveal";

export function Platforms({ t, locale }: SectionProps<"platforms">) {
  const words = splitWords(t.heading, locale);
  const pause = words.findIndex(({ text, space }) => locale === "th" ? space : text.endsWith(","));
  const firstLine = words.slice(0, pause + 1).map(({ text }) => text).join("");
  const lastLine = words.slice(pause + 1).map(({ text }) => text).join("").trim();

  return (
    <Section id="platforms" aria-labelledby="platforms-title" lang={locale} contained={false} className="bg-navy py-24 lg:pt-40 lg:pb-0">
      <header className="container-page text-center">
        <Reveal><p className="eyebrow inline-block rounded-full border border-line-dark px-5 py-2">{t.eyebrow}</p></Reveal>
        <Reveal delay={0.08}>
        <h2 id="platforms-title" className="mt-6 text-[clamp(1.875rem,3.4vw,3.25rem)] text-balance text-white">
          <span className="sr-only">{t.heading}</span>
          <span aria-hidden className="block">{firstLine}</span>
          <span aria-hidden className="relative inline-block">
            {lastLine}
            <HeadingUnderline />
          </span>
        </h2>
        </Reveal>
        <Reveal delay={0.16}><p className="mx-auto mt-8 max-w-[60ch] text-sm text-balance text-fog lg:text-base">{t.quote}</p></Reveal>
      </header>

      <ServiceStack>
        {t.groups.map(({ lead, rest, blurb, services }, index) => {
          const items = services.map((id) => t.services[id]);
          return (
            <ServiceRow key={lead} index={index}>
              <div className={index % 2 ? "lg:order-last" : undefined}>
                <Reveal><SweepHeading lead={lead} rest={rest} /></Reveal>
                <Reveal delay={0.1}><p className="mt-5 max-w-[45ch] text-fog lg:text-lg lg:text-stone">{blurb}</p></Reveal>
                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white lg:text-ink">
                  {items.map(({ title, href }, j) => (
                    <li key={title}>
                      <Reveal delay={0.25 + j * 0.08} y={16}>
                      <a {...serviceLink(href)} className="inline-flex items-center gap-1 border-b border-line-dark py-1 hover:border-gold lg:border-line">
                        {title}
                        <ArrowUpRight aria-hidden className="size-4" />
                      </a>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
              <Reveal delay={0.15} y={48} className="w-full">
                <ServicePanel services={items} />
              </Reveal>
            </ServiceRow>
          );
        })}
      </ServiceStack>

      <Reveal className="container-page mt-16 text-center lg:mt-0 lg:py-24">
        <ButtonLink variant="ghost" href={t.servicesCta.href}>{t.servicesCta.label}</ButtonLink>
      </Reveal>
    </Section>
  );
}
