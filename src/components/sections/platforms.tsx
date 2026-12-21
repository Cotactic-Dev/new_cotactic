import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import type { SectionProps } from "@/content/types";
import { splitWords } from "@/lib/split-text";
import { ServicePanel, serviceLink } from "./platforms/service-panel";
import { HeadingUnderline, ServiceRow } from "./platforms/service-row";

export function Platforms({ t, locale }: SectionProps<"platforms">) {
  const words = splitWords(t.heading, locale);
  const pause = words.findIndex(({ text, space }) => locale === "th" ? space : text.endsWith(","));
  const firstLine = words.slice(0, pause + 1).map(({ text }) => text).join("");
  const lastLine = words.slice(pause + 1).map(({ text }) => text).join("").trim();

  return (
    <Section id="platforms" aria-labelledby="platforms-title" lang={locale} className="bg-navy py-24 lg:py-40">
      <header className="text-center">
        <p className="eyebrow inline-block rounded-full border border-line-dark px-5 py-2">{t.eyebrow}</p>
        <h2 id="platforms-title" className="mt-6 text-[clamp(1.875rem,3.4vw,3.25rem)] text-balance text-white">
          <span className="sr-only">{t.heading}</span>
          <span aria-hidden className="block">{firstLine}</span>
          <span aria-hidden className="relative inline-block">
            {lastLine}
            <HeadingUnderline />
          </span>
        </h2>
        <p className="mx-auto mt-8 max-w-[60ch] text-sm text-balance text-fog lg:text-base">{t.quote}</p>
      </header>

      <ol className="mt-16 space-y-24 lg:mt-24 lg:space-y-32">
        {t.groups.map(({ lead, rest, blurb, services }, index) => {
          const items = services.map((id) => t.services[id]);
          return (
            <ServiceRow key={lead} index={index}>
              <div className={index % 2 ? "lg:order-last" : undefined}>
                <h3 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] text-balance text-white">
                  <span className="-my-[0.2em] inline-block bg-linear-to-r from-gold to-white bg-clip-text py-[0.2em] text-transparent">{lead}</span>{" "}
                  <span className="block">{rest}</span>
                </h3>
                <p className="mt-5 max-w-[45ch] text-fog lg:text-lg">{blurb}</p>
                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white">
                  {items.map(({ title, href }) => (
                    <li key={title}>
                      <a {...serviceLink(href)} className="inline-flex items-center gap-1 border-b border-line-dark py-1 hover:border-gold">
                        {title}
                        <ArrowUpRight aria-hidden className="size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <ServicePanel services={items} />
            </ServiceRow>
          );
        })}
      </ol>

      <div className="mt-16 text-center lg:mt-24">
        <ButtonLink variant="ghost" href={t.servicesCta.href}>{t.servicesCta.label}</ButtonLink>
      </div>
    </Section>
  );
}
