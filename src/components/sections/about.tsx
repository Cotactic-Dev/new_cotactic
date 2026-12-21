import Image from "next/image";
import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { InlinePhotos } from "@/components/text-fx/inline-photos";
import { ScrollLit } from "@/components/text-fx/scroll-lit";
import type { SectionProps } from "@/content/types";

export function About({ t, locale }: SectionProps<"about">) {
  return (
    <Section id="about" aria-labelledby="about-title" lang={locale} className="bg-navy py-18 lg:py-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-14">
        <SectionHeading id="about-title" eyebrow={t.eyebrow} heading={t.heading} className="lg:col-span-5" />
        <InlinePhotos
          parts={t.statement}
          className="font-display text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.3] text-white lg:col-span-7"
        />
        <div className="space-y-8 border-t border-line-dark pt-10 lg:col-span-6 lg:col-start-6">
          {t.paragraphs.map((text) => (
            <ScrollLit key={text} text={text} highlights={t.highlights}
              className="text-[clamp(1.25rem,1.9vw,1.75rem)] leading-relaxed text-white/85" />
          ))}
          <ButtonLink variant="ghost" href={t.cta.href}>{t.cta.label}</ButtonLink>
        </div>
      </div>
      <div className="mt-16 rounded-lg bg-ivory px-6 py-9 lg:mt-24 lg:px-12 lg:py-12">
        <p className="eyebrow text-center text-stone">{t.mediaLabel}</p>
        <ul className="mt-8 grid grid-cols-2 items-center justify-items-center gap-6 lg:grid-cols-5 lg:gap-10">
          {t.media.map((logo) => (
            <li key={logo.src} className="w-full mix-blend-multiply">
              <Image {...logo} alt={logo.alt} sizes="(min-width: 400px) 144px, 36vw"
                className="mx-auto h-14 w-full max-w-36 object-contain grayscale hover:grayscale-0 motion-safe:transition-[filter] lg:h-16" />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
