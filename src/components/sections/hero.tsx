import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import type { SectionProps } from "@/content/types";
import { PhotoScene } from "./hero/photo-scene";

export function Hero({ t, locale }: SectionProps<"hero">) {
  return (
    <Section id="top" aria-labelledby="top-title" contained={false} padded={false} className="bg-night text-white">
      <PhotoScene
        kicker={t.kicker}
        photo={
          <>
            <span aria-hidden="true" className="sr-only">{t.maskWord}</span>
            <Image src={t.image.src} alt={t.image.alt} fill preload sizes="100vw" className="object-cover" />
          </>
        }
        reveal={
          <div className="container-page">
            <p className="eyebrow text-white/85">{t.revealEyebrow}</p>
            <p className="mt-3 max-w-[24ch] font-display text-[clamp(2rem,4.5vw,5rem)] leading-tight text-balance">
              {t.revealLine}
            </p>
          </div>
        }
      >
        <h1 id="top-title" className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.1] uppercase">
          {t.h1}
        </h1>
        <p lang={locale} className="mt-2 text-balance text-white/85 lg:text-lg">{t.sub}</p>
        <div className="mt-[clamp(1rem,3svh,2rem)] flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <ButtonLink href={t.cta.href}>{t.cta.label}</ButtonLink>
          <p className="flex items-center gap-2 text-sm text-fog">
            <ArrowDown aria-hidden className="size-4" />{t.scrollHint}
          </p>
        </div>
      </PhotoScene>
    </Section>
  );
}
