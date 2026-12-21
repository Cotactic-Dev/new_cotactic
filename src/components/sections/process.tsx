import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/shared/button-link";
import type { SectionProps } from "@/content/types";
import { ProcessSteps } from "./process/process-steps";

export function Process({ t, locale }: SectionProps<"process">) {
  return (
    <Section id="process" aria-labelledby="process-title" padded={false} className="bg-navy-2 text-white">
      <ProcessSteps steps={t.steps} locale={locale}>
        <SectionHeading
          id="process-title"
          eyebrow={t.eyebrow}
          heading={t.heading}
          className="[&_h2]:text-[clamp(1.5rem,2.1vw,2rem)] [&_h2]:text-white/85"
        />
      </ProcessSteps>
      <div className="border-t border-line-dark pt-10 pb-18 lg:pb-24 lg:text-center">
        <ButtonLink href={t.cta.href}>{t.cta.label}</ButtonLink>
      </div>
    </Section>
  );
}
