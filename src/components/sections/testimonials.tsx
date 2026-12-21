import { Section } from "@/components/shared/section";
import type { SectionProps } from "@/content/types";

/** STUB — replaced by its ticket (see docs/engineering/PLAN.md). */
export function Testimonials({ t }: SectionProps<"testimonials">) {
  return (
    <Section id="testimonials" aria-labelledby="testimonials-title" className="min-h-[60svh] border-b border-line-dark">
      <h2 id="testimonials-title" className="text-3xl">{t.heading}</h2>
    </Section>
  );
}
