import { Section } from "@/components/shared/section";
import type { SectionProps } from "@/content/types";

/** STUB — replaced by its ticket (see docs/engineering/PLAN.md). */
export function Results({ t }: SectionProps<"results">) {
  return (
    <Section id="results" aria-labelledby="results-title" className="min-h-[60svh] border-b border-line-dark">
      <h2 id="results-title" className="text-3xl">{t.heading}</h2>
    </Section>
  );
}
