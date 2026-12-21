import { Section } from "@/components/shared/section";
import type { SectionProps } from "@/content/types";

/** STUB — replaced by its ticket (see docs/engineering/PLAN.md). */
export function Beliefs({ t }: SectionProps<"beliefs">) {
  return (
    <Section id="why" aria-labelledby="why-title" className="min-h-[60svh] border-b border-line-dark">
      <h2 id="why-title" className="text-3xl">{t.heading}</h2>
    </Section>
  );
}
