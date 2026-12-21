import { Section } from "@/components/shared/section";
import type { SectionProps } from "@/content/types";

/** STUB — replaced by its ticket (see docs/engineering/PLAN.md). */
export function Insights({ t }: SectionProps<"insights">) {
  return (
    <Section id="insights" aria-labelledby="insights-title" className="min-h-[60svh] border-b border-line-dark">
      <h2 id="insights-title" className="text-3xl">{t.heading}</h2>
    </Section>
  );
}
