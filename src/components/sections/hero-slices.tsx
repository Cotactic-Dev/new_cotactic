import { ArrowDownRight } from "lucide-react";
import { Section } from "@/components/shared/section";
import { heroPhoto } from "@/content/assets";
import type { SectionProps } from "@/content/types";
import { MascotSlices, type SliceFit } from "./hero/mascot-slices";

// The big mascot is ≈49% across the artwork. Desktop: artwork 92% of the hero height, bottom-aligned, mascot
// centred (head clear of the nav, headline over its lower half). Phones: upper part of the screen, text below.
const DESKTOP: SliceFit = { height: 0.92, focusX: 0.49, targetX: 0.5 };
const MOBILE: SliceFit = { height: 0.5, focusX: 0.49, targetX: 0.5, top: 0.1 };

/**
 * Home hero: full-screen navy stage, the Cotactic mascot artwork redrawn as rippling horizontal slices
 * (slit-scan, follows the pointer), and the headline set large bottom-left with its
 * last word outlined. Previous hero (Three.js review tunnel) is kept in ./hero-tunnel.tsx.
 */
/**
 * BACKUP of the slit-scan mascot hero. To use it: in src/app/[lang]/page.tsx
 * import { HeroSlices as Hero } from "@/components/sections/hero-slices".
 */
export function HeroSlices({ t, locale }: SectionProps<"hero">) {
  const words = t.h1.trim().split(/\s+/);
  const tail = words.length > 1 ? words.pop()! : "";
  const lead = words.join(" ");

  return (
    <Section id="top" aria-labelledby="top-title" contained={false} padded={false} className="bg-navy text-white">
      <div className="relative isolate flex h-svh min-h-[36rem] flex-col justify-end overflow-hidden bg-navy pb-[clamp(2.5rem,8svh,5rem)]">
        <MascotSlices
          src={heroPhoto.src}
          width={heroPhoto.width}
          height={heroPhoto.height}
          desktop={DESKTOP}
          mobile={MOBILE}
          className="absolute inset-0 -z-20"
        />
        {/* Legibility: navy wash from the left (desktop) and from the bottom (all sizes). */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(4_25_54/0.7)_0%,rgb(4_25_54/0.25)_30%,transparent_50%)] max-lg:hidden" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#041936_0%,rgb(4_25_54/0.85)_22%,transparent_55%)] max-lg:bg-[linear-gradient(0deg,#041936_0%,#041936_38%,transparent_62%)]" />
        {/* Soften the artwork's top edge into the navy. */}
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[22%] bg-[linear-gradient(180deg,#041936_0%,transparent_100%)]" />
        <div className="container-page relative">
          <p className="eyebrow text-gold!">Cotactic Media</p>
          <h1 id="top-title" className="mt-4 font-display text-[clamp(2.5rem,min(7vw,11svh),7.5rem)] leading-[0.95] uppercase">
            {lead}
            {tail && (
              <>
                {" "}
                <span className="text-transparent [-webkit-text-stroke:1.5px_var(--color-white)] lg:[-webkit-text-stroke-width:2px]">{tail}</span>
              </>
            )}
          </h1>
          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mt-8">
            <p lang={locale} className="max-w-[38ch] text-balance text-white/80 lg:text-lg">{t.sub}</p>
            <a
              href={t.cta.href}
              className="group inline-flex w-fit items-center gap-2 border-b border-gold pb-1.5 font-display text-sm tracking-[0.14em] text-white uppercase transition-colors hover:text-gold lg:text-base"
            >
              {t.cta.label}
              <ArrowDownRight aria-hidden className="size-4 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
