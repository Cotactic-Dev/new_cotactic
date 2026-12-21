import { Section } from "@/components/shared/section";
import type { SectionProps } from "@/content/types";
import { TestimonialDeck } from "./testimonials/deck";

export function Testimonials({ t, locale }: SectionProps<"testimonials">) {
  return (
    <Section id="testimonials" aria-labelledby="testimonials-title" className="bg-navy py-24 lg:py-40">
      <header className="text-center">
        <p className="eyebrow mb-4">{t.eyebrow}</p>
        <h2 id="testimonials-title" className="text-[clamp(2.25rem,6vw,6rem)] text-paper">
          {t.heading}
        </h2>
      </header>
      <TestimonialDeck t={t} locale={locale} />
    </Section>
  );
}
