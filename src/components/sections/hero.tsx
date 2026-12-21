import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import { tunnelImages } from "@/content/assets";
import type { SectionProps } from "@/content/types";
import { PhotoScene } from "./hero/photo-scene";
import { ReviewTunnel } from "./hero/review-tunnel";

export function Hero({ t, locale }: SectionProps<"hero">) {
  return (
    <Section id="top" aria-labelledby="top-title" contained={false} padded={false} className="bg-navy text-white">
      {/* Opening: headline + WebGL review tunnel on the Cotactic hero background. */}
      <div className="relative isolate flex h-svh min-h-[36rem] flex-col overflow-hidden pt-[clamp(7rem,20svh,10rem)] pb-[clamp(3rem,9svh,6rem)]">
        {/* Cotactic hero background (from cotactic.com, Hero_Form_Page_1). */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-[url(/images/hero/hero-bg.svg)] bg-cover bg-center bg-no-repeat" />

        <div className="container-page relative z-10 text-center">
          <h1 id="top-title" className="mx-auto max-w-[20ch] font-display text-[clamp(2rem,min(4.4vw,7svh),4.5rem)] leading-[1.05] uppercase">
            {t.h1}
          </h1>
        </div>

        <div className="my-[clamp(0.5rem,2svh,1.5rem)] min-h-0 flex-1">
          <ReviewTunnel images={tunnelImages} />
        </div>

        <div className="container-page relative z-10 text-center">
          <p lang={locale} className="mx-auto max-w-[44ch] text-balance text-white/80 lg:text-lg">{t.sub}</p>
          <div className="mt-6 flex justify-center">
            <ButtonLink href={t.cta.href}>{t.cta.label}</ButtonLink>
          </div>
        </div>
      </div>

      {/* Brand reveal: a solid gold→white fill contracts into the COTACTIC wordmark (no photo). */}
      <PhotoScene
        kicker={t.kicker}
        photo={<div className="size-full bg-[linear-gradient(115deg,var(--gold)_0%,var(--gold)_35%,var(--paper)_100%)]" />}
        reveal={
          <div className="container-page">
            <p className="eyebrow text-white/85">{t.revealEyebrow}</p>
            <p className="mt-3 max-w-[24ch] font-display text-[clamp(2rem,4.5vw,5rem)] leading-tight text-balance">
              {t.revealLine}
            </p>
          </div>
        }
      >
        <p className="eyebrow text-current/70">{t.intro.eyebrow}</p>
        <p className="mx-auto mt-5 max-w-[20ch] font-display text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.15] text-balance">
          {t.intro.line}
        </p>
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {t.intro.points.map((point) => (
            <li key={point} className="rounded-full border border-current/25 px-5 py-2.5 text-sm lg:text-base">{point}</li>
          ))}
        </ul>
      </PhotoScene>
    </Section>
  );
}
