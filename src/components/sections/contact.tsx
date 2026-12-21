import { Section } from "@/components/shared/section";
import type { SectionProps } from "@/content/types";

/** STUB — replaced by its ticket (see docs/engineering/PLAN.md). */
export function Contact({ t }: SectionProps<"contact">) {
  return (
    <Section id="contact" aria-labelledby="contact-title" className="min-h-[60svh] border-b border-line-dark">
      <h2 id="contact-title" className="text-3xl">{t.heading}</h2>
    </Section>
  );
}
