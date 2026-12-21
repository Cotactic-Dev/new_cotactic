import Image from "next/image";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import type { SectionProps } from "@/content/types";
import { Testimonial } from "./testimonials/testimonial";

export function Testimonials({ t, locale }: SectionProps<"testimonials">) {
  return (
    <Section id="testimonials" aria-labelledby="testimonials-title" className="bg-night">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
        <SectionHeading
          id="testimonials-title"
          eyebrow={t.eyebrow}
          heading={t.heading}
          className="self-start lg:sticky lg:top-28 lg:col-span-4"
        />
        <div className="divide-y divide-line-dark lg:col-span-7 lg:col-start-6">
          {t.items.map(({ name, quote, logo }) => (
            <Testimonial key={name} quote={quote} locale={locale}>
              <Image {...logo} alt={logo.alt} sizes="48px" className="size-12 rounded-full bg-white object-contain" />
              <h3 className="text-xl text-white">{name}</h3>
            </Testimonial>
          ))}
        </div>
      </div>
    </Section>
  );
}
