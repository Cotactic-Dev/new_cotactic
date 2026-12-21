import { Section } from "@/components/shared/section";
import type { SectionProps } from "@/content/types";
import { TestimonialDeck } from "./testimonials/deck";
import { Reveal } from "@/components/shared/reveal";
import { LetterDodge } from "@/components/text-fx/letter-dodge";

export function Testimonials({ t, locale }: SectionProps<"testimonials">) {
  return (
    <Section id="testimonials" aria-labelledby="testimonials-title" className="bg-navy py-24 lg:py-40">
      <header className="text-center">
        <Reveal><p className="eyebrow mb-4">{t.eyebrow}</p></Reveal>
        <Reveal delay={0.08}>
        <h2 id="testimonials-title" className="text-[clamp(2.25rem,6vw,6rem)] text-paper">
          <LetterDodge text={t.heading} />
        </h2>
        </Reveal>
      </header>
      <TestimonialDeck t={t} locale={locale} />
    </Section>
  );
}
