import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { TextPressure } from "@/components/text-fx/text-pressure";
import { site } from "@/content/site";
import type { SectionProps } from "@/content/types";
import { ContactForm } from "./contact/contact-form";

export function Contact({ t, locale }: SectionProps<"contact">) {
  return (
    <Section id="contact" lang={locale} aria-labelledby="contact-title" className="bg-gold py-18 text-ink lg:py-24">
      <div aria-hidden className="mb-12 border-b border-ink/25 pb-10 lg:mb-16 lg:pb-16">
        <TextPressure text={t.display} className="text-[clamp(4rem,15vw,13rem)] leading-none tracking-[-0.045em]" />
      </div>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5 lg:pt-8">
          <SectionHeading id="contact-title" eyebrow={t.eyebrow} heading={t.heading} tone="light"
            className="[&>p]:text-ink/70" />
          <p className="mt-6 max-w-[48ch] text-ink/70">{t.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink variant="ink" href={site.phone.href} className="focus-visible:outline-ink">
              {t.phoneLabel}
            </ButtonLink>
            <ButtonLink variant="ink" href={site.line.href} className="focus-visible:outline-ink">
              {t.lineLabel}
            </ButtonLink>
          </div>
        </div>
        <ContactForm form={t.form} />
      </div>
    </Section>
  );
}
