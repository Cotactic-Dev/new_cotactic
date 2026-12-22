import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/shared/button-link";
import type { SectionProps } from "@/content/types";
import { ProcessSteps } from "./process/process-steps";

export function Process({ t, locale }: SectionProps<"process">) {
  return (
    <Section id="process" aria-labelledby="process-title" padded={false} className="bg-mist text-ink">
      <ProcessSteps steps={t.steps} locale={locale}>
        <SectionHeading
          id="process-title"
          eyebrow={t.eyebrow}
          heading={t.heading}
          tone="light"
          className="[&_h2]:text-[clamp(1.5rem,2.1vw,2rem)] [&_h2]:text-ink/85"
        />
      </ProcessSteps>
      {/* <div className="border-t border-line pt-10 pb-18 lg:pb-24 lg:text-center">
        <ButtonLink href={t.cta.href}>{t.cta.label}</ButtonLink>
      </div> */}
    </Section>
  );
}
