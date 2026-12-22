import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import { tunnelImages } from "@/content/assets";
import type { SectionProps } from "@/content/types";
import { BrandScene } from "./hero/brand-scene";
import { ReviewTunnel } from "./hero/review-tunnel";

export function Hero({ t, locale }: SectionProps<"hero">) {
  return (
    <Section id="top" aria-labelledby="top-title" contained={false} padded={false} className="bg-navy text-white">
      {/* Opening: headline + WebGL review tunnel on the Cotactic hero background. */}
      <div className="relative isolate flex h-svh min-h-[36rem] flex-col overflow-hidden bg-[linear-gradient(180deg,#041936_0%,#163E71_100%)] pt-[clamp(7rem,20svh,10rem)] pb-[clamp(3rem,9svh,6rem)]">
        {/* Navy stage with a fading 64px grid. */}
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute -left-[15%] top-[30%] h-[60%] w-[50%] rounded-full bg-[radial-gradient(closest-side,var(--navy-2),transparent)]" />
          <div className="absolute -right-[15%] top-[20%] h-[60%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgb(239_241_243/.09),transparent)]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.05)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_at_50%_40%,#000_20%,transparent_70%)]" />
        </div>

        <div className="container-page relative z-10 text-center">
          <h1 id="top-title" className="mx-auto max-w-[20ch] font-display text-[clamp(2rem,min(4.4vw,7svh),4.5rem)] leading-[1.05] uppercase sm:max-w-none sm:text-[clamp(1.75rem,min(4.2vw,8svh),4.25rem)] sm:whitespace-nowrap">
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

      {/* Brand scene: a gold card grows to full screen, the intro lights up word by word, then the closing line. */}
      <BrandScene
        kicker={t.kicker}
        intro={{ eyebrow: t.intro.eyebrow, line: t.intro.line }}
        reveal={{ eyebrow: t.revealEyebrow, line: t.revealLine }}
        locale={locale}
      />
    </Section>
  );
}
