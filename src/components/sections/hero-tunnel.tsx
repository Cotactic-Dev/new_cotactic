import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import { tunnelImages } from "@/content/assets";
import type { SectionProps } from "@/content/types";
import { ReviewTunnel } from "./hero/review-tunnel";

/**
 * BACKUP of the previous home hero (headline + Three.js review tunnel), kept so it can come back.
 * To switch back: in src/app/[lang]/page.tsx import { HeroTunnel as Hero } from "@/components/sections/hero-tunnel".
 */
export function HeroTunnel({ t, locale }: SectionProps<"hero">) {
  return (
    <Section id="top" aria-labelledby="top-title" contained={false} padded={false} className="bg-navy text-white">
      {/* Opening: headline + WebGL review tunnel on the Cotactic hero background. */}
      <div className="relative isolate flex h-svh min-h-[36rem] flex-col overflow-hidden bg-[linear-gradient(180deg,#041936_0%,#163E71_100%)] pt-[clamp(7rem,20svh,10rem)] pb-[clamp(3rem,9svh,6rem)]">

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
    </Section>
  );
}
