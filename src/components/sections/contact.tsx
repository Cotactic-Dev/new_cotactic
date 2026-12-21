import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import { serviceImages } from "@/content/assets";
import { site } from "@/content/site";
import type { SectionProps } from "@/content/types";
import { ContactForm } from "./contact/contact-form";
import { ContactStage } from "./contact/contact-stage";

export function Contact({ t, locale }: SectionProps<"contact">) {
  return (
    <Section id="contact" lang={locale} aria-labelledby="contact-title" contained={false} padded={false}
      className="bg-gold text-navy">
      <ContactStage
        eyebrow={t.eyebrow}
        display={t.display}
        images={[
          serviceImages.seo, serviceImages.creative, serviceImages.googleAds,
          serviceImages.facebookAds, serviceImages.ecommerce, serviceImages.leadGen,
        ]}
      >
        <div className="mx-auto max-w-3xl px-5 text-center lg:w-[56vw]">
          <p className="eyebrow inline-flex items-center gap-3 rounded-full border border-line-dark px-5 py-2 text-white">
            <span aria-hidden className="size-2 rounded-full bg-gold" />
            {t.eyebrow}
          </p>
          <h2 id="contact-title" className="my-6 text-[clamp(2.25rem,min(5vw,9svh),5.5rem)] text-white">
            {t.heading}
          </h2>
          <p className="mx-auto max-w-[60ch] text-balance text-fog lg:text-lg">{t.body}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href={site.phone.href}>{t.phoneLabel}</ButtonLink>
            <ButtonLink variant="ghost" href={site.line.href}>{t.lineLabel}</ButtonLink>
          </div>
        </div>
      </ContactStage>
      <div className="container-page grid gap-10 py-24 lg:grid-cols-12 lg:gap-6 lg:pt-12 lg:pb-32">
        <div className="lg:col-span-5 lg:pt-8">
          <h3 className="text-[clamp(1.875rem,3.4vw,3.25rem)]">{t.heading}</h3>
          <p className="mt-6 max-w-[48ch] text-ink/75">{t.body}</p>
        </div>
        <ContactForm form={t.form} />
      </div>
    </Section>
  );
}
