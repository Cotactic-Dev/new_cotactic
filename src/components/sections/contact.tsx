import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import { Marquee } from "@/components/ui/marquee";
import { site } from "@/content/site";
import type { SectionProps } from "@/content/types";
import { ContactForm } from "./contact/contact-form";
import { ContactStage } from "./contact/contact-stage";
import { LetterDodge } from "@/components/text-fx/letter-dodge";

export function Contact({ t, locale }: SectionProps<"contact">) {
  const ticker = [t.display, site.phone.display, `LINE ${site.line.display}`, t.eyebrow];

  return (
    <Section id="contact" lang={locale} aria-labelledby="contact-title" contained={false} padded={false}
      className="bg-navy">
      <ContactStage
        marquee={
          <div aria-hidden className="border-b border-navy/15 py-5 lg:py-7">
            <Marquee repeat={3} className="[--duration:32s] [--gap:2.5rem] p-0">
              {ticker.map((item) => (
                <span key={item} className="flex items-center gap-10 font-display text-[clamp(2.5rem,6vw,6rem)] leading-none whitespace-nowrap">
                  {item}
                  <span className="text-[0.5em] text-navy/40">✦</span>
                </span>
              ))}
            </Marquee>
          </div>
        }
      >
        <div className="container-page grid w-full gap-10 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-5 lg:self-center">
            <p className="eyebrow inline-flex items-center gap-3 rounded-full border border-navy/20 px-4 py-2 text-navy">
              <span aria-hidden className="size-2 rounded-full bg-navy" />
              {t.eyebrow}
            </p>
            <h2 id="contact-title" className="mt-6 text-[clamp(2.25rem,4vw,4rem)] leading-[1.35]"><LetterDodge text={t.heading} /></h2>
            <p className="mt-5 max-w-[46ch] text-ink/75 lg:text-lg">{t.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink variant="ink" href={site.phone.href}>{t.phoneLabel} · {site.phone.display}</ButtonLink>
              <ButtonLink variant="ink" href={site.line.href}>{t.lineLabel}</ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactForm form={t.form} />
          </div>
        </div>
      </ContactStage>
    </Section>
  );
}
