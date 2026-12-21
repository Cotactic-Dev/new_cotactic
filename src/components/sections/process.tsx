import { Section } from "@/components/shared/section";
import type { SectionProps } from "@/content/types";

/** STUB — replaced by its ticket (see docs/engineering/PLAN.md). */
export function Process({ t }: SectionProps<"process">) {
  return (
    <Section id="process" aria-labelledby="process-title" className="min-h-[60svh] border-b border-line-dark">
      <h2 id="process-title" className="text-3xl">{t.heading}</h2>
    </Section>
  );
}
