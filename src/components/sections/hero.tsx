import { Section } from "@/components/shared/section";
import type { SectionProps } from "@/content/types";

/** STUB — replaced by its ticket (see docs/engineering/PLAN.md). */
export function Hero({ t }: SectionProps<"hero">) {
  return (
    <Section id="top" className="min-h-[60svh] border-b border-line-dark">
      <h1 className="text-5xl">{t.h1}</h1>
    </Section>
  );
}
