import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import type { Home, SectionProps } from "@/content/types";
import { PhotoScene } from "./hero/photo-scene";
import { ReviewTunnel } from "./hero/review-tunnel";

type Props = SectionProps<"hero"> & { reviews: Home["testimonials"]["items"] };

export function Hero({ t, locale, reviews }: Props) {
  return (
    <Section id="top" aria-labelledby="top-title" contained={false} padded={false} className="bg-navy text-white">
      {/* Opening: headline + concave review tunnel on a lit navy stage (reference: horizonx.so). */}
      <div className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden pt-24 pb-10">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-x-0 top-[-20%] mx-auto h-[70%] w-[80%] rounded-full bg-[radial-gradient(closest-side,rgb(254_211_18/.22),transparent)] blur-2xl" />
          <div className="absolute -left-[15%] top-[30%] h-[60%] w-[50%] rounded-full bg-[radial-gradient(closest-side,var(--navy-2),transparent)]" />
          <div className="absolute -right-[15%] top-[20%] h-[60%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgb(239_241_243/.09),transparent)]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.05)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_at_50%_40%,#000_20%,transparent_70%)]" />
        </div>

        <div className="container-page text-center">
          <p className="eyebrow inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-white/85 backdrop-blur">
            <span aria-hidden className="size-2 rounded-full bg-gold" />
            {t.kicker}
          </p>
          <h1 id="top-title" className="mx-auto mt-6 max-w-[16ch] font-display text-[clamp(2.25rem,min(6vw,9svh),6rem)] leading-[1.05] uppercase">
            {t.h1}
          </h1>
        </div>

        <div className="mt-[clamp(1.5rem,4svh,3rem)]">
          <ReviewTunnel reviews={reviews} />
        </div>

        <div className="container-page mt-[clamp(1.5rem,4svh,3rem)] text-center">
          <p lang={locale} className="mx-auto max-w-[44ch] text-balance text-white/80 lg:text-lg">{t.sub}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <ButtonLink href={t.cta.href}>{t.cta.label}</ButtonLink>
            <p className="flex items-center gap-2 text-sm text-fog">
              <ArrowDown aria-hidden className="size-4" />{t.scrollHint}
            </p>
          </div>
        </div>
      </div>

      {/* Brand reveal: the photo contracts into the COTACTIC wordmark. */}
      <PhotoScene
        kicker={t.kicker}
        photo={<Image src={t.image.src} alt={t.image.alt} fill sizes="100vw" className="object-cover" />}
        reveal={
          <div className="container-page">
            <p className="eyebrow text-white/85">{t.revealEyebrow}</p>
            <p className="mt-3 max-w-[24ch] font-display text-[clamp(2rem,4.5vw,5rem)] leading-tight text-balance">
              {t.revealLine}
            </p>
          </div>
        }
      >
        {null}
      </PhotoScene>
    </Section>
  );
}
