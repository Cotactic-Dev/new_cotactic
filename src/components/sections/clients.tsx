import { Section } from "@/components/shared/section";
import type { SectionProps } from "@/content/types";

/** STUB — replaced by its ticket (see docs/engineering/PLAN.md). */
export function Clients({ t }: SectionProps<"clients">) {
  return (
    <Section id="clients" aria-labelledby="clients-title" className="min-h-[60svh] border-b border-line-dark">
      <h2 id="clients-title" className="text-3xl">{t.heading}</h2>
    </Section>
  );
}
