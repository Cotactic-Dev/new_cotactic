import { Section } from "@/components/shared/section";
import type { SectionProps } from "@/content/types";

/** STUB — replaced by its ticket (see docs/engineering/PLAN.md). */
export function Platforms({ t }: SectionProps<"platforms">) {
  return (
    <Section id="platforms" aria-labelledby="platforms-title" className="min-h-[60svh] border-b border-line-dark">
      <h2 id="platforms-title" className="text-3xl">{t.heading}</h2>
    </Section>
  );
}
