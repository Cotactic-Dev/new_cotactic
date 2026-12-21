import { ButtonLink } from "@/components/shared/button-link";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { LetterDodge } from "@/components/text-fx/letter-dodge";
import type { SectionProps } from "@/content/types";
import { Accordion } from "./faq/accordion";

/** "We are your private agency team": sticky heading left, accordion right (SEO copy from the live site). */
export function Faq({ t, locale }: SectionProps<"faq">) {
  return (
    <Section id="faq" aria-labelledby="faq-title" lang={locale} className="bg-navy py-24 text-white lg:py-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal><p className="eyebrow mb-4">{t.eyebrow}</p></Reveal>
            <Reveal delay={0.08}>
              <h2 id="faq-title" className="max-w-[18ch] text-[clamp(1.875rem,3.2vw,3rem)] leading-[1.3] text-white">
                <LetterDodge text={t.heading} />
              </h2>
            </Reveal>
            <Reveal delay={0.16} className="mt-8">
              <ButtonLink href={t.cta.href}>{t.cta.label}</ButtonLink>
            </Reveal>
          </div>
        </div>
        <Reveal delay={0.12} className="lg:col-span-7">
          <Accordion items={t.items} />
        </Reveal>
      </div>
    </Section>
  );
}
