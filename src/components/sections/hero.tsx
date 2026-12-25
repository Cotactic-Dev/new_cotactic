import { ArrowDown } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Section } from "@/components/shared/section";
import { heroLogoGlass, heroMascot } from "@/content/assets";
import type { SectionProps } from "@/content/types";
import { cn } from "@/lib/utils";
import s from "./hero/hero-oval.module.css";
import { PointerVars } from "./hero/pointer-vars";

/** Final sideways position of each headline line (first word left, later words further right). */
const SHIFT = ["clamp(-9rem,-9vw,-1rem)", "clamp(0.5rem,3vw,3rem)", "clamp(3rem,15vw,15rem)"];

/**
 * Home hero: navy stage, the mascot on a beanbag sitting in a tall oval at the centre (spilling over its sides),
 * glass Cotactic marks floating at the sides (pointer parallax), the headline set huge across it.
 * On load (CSS only) the oval opens from a slit, each word rises out of a mask with the lines stacked flush
 * left, then the lines glide sideways to staggered positions around the oval. Reduced motion: final layout.
 * Earlier heroes are kept in ./hero-slices.tsx (slit-scan mascot) and ./hero-tunnel.tsx (Three.js tunnel).
 */
export function Hero({ t, locale }: SectionProps<"hero">) {
  const words = t.h1.trim().split(/\s+/);
  const last = words.length - 1;

  return (
    <Section id="top" aria-labelledby="top-title" contained={false} padded={false} className="bg-navy text-white">
      <PointerVars className="relative isolate flex h-svh min-h-[36rem] flex-col items-center justify-center overflow-hidden bg-[radial-gradient(55%_60%_at_50%_48%,#163E71_0%,#041936_72%)]">
        {/* Behind the oval: a soft halo and a ghost oval tilted off-axis (no outlines). */}
        <div aria-hidden className={cn(s.fade, "absolute top-1/2 max-sm:top-[54%] left-1/2 -z-20 size-[min(90svh,52rem)] -translate-x-1/2 -translate-y-[46%] rounded-full bg-[radial-gradient(closest-side,rgb(22_62_113/0.9),rgb(22_62_113/0.35)_55%,transparent)] blur-2xl")} />
        <div aria-hidden className={cn(s.fade, "absolute top-1/2 max-sm:top-[54%] left-1/2 -z-10 aspect-[3/4.2] h-[min(68svh,40rem)] -translate-x-[38%] -translate-y-[44%] rotate-[9deg] rounded-full bg-[linear-gradient(160deg,rgb(199_210_219/0.16),rgb(22_62_113/0.25)_45%,transparent_85%)] max-sm:h-[42svh]")} />
        {/* Oval backdrop: opens from a slit. */}
        <div
          aria-hidden
          className={cn(
            s.oval,
            "absolute top-1/2 max-sm:top-[54%] left-1/2 -z-10 aspect-[3/4.2] h-[min(68svh,40rem)] -translate-x-1/2 -translate-y-[46%] overflow-hidden rounded-full bg-[linear-gradient(170deg,#163E71_0%,#14263F_60%,#041936_100%)] shadow-[0_50px_120px_-30px_rgb(0_0_0/0.75)] max-sm:h-[42svh]",
          )}
        >
          <div className="absolute inset-0 rounded-full shadow-[inset_0_2px_0_rgb(255_255_255/0.18)]" />
          <div className="absolute inset-x-[15%] top-[18%] h-1/2 rounded-full bg-gold/25 blur-3xl" />
        </div>

        {/* Mascot on its beanbag, sitting in the oval and spilling over its sides. */}
        <div
          className={cn(
            s.mascot,
            "pointer-events-none absolute top-1/2 max-sm:top-[54%] left-1/2 z-10 w-[min(60svh,35rem)] [translate:calc(-50%+var(--px,0)*-8px)_calc(min(68svh,40rem)*0.45-100%+var(--py,0)*-6px)] max-sm:w-[37svh] max-sm:[translate:-50%_calc(42svh*0.6-100%)]",
          )}
        >
          <Image src={heroMascot.src} width={heroMascot.width} height={heroMascot.height} alt="" priority sizes="(min-width: 640px) 29rem, 70vw" className="h-auto w-full drop-shadow-[0_30px_40px_rgb(0_0_0/0.45)]" />
        </div>

        {/* Glass Cotactic mark: a big one low left , a small one high right; both float and
            drift against the pointer at different depths. */}
        <div aria-hidden className={cn(s.fade, "pointer-events-none absolute bottom-[22%] left-[3%] -z-10 w-[clamp(9rem,18vw,18rem)] [translate:calc(var(--px,0)*28px)_calc(var(--py,0)*20px)] max-sm:bottom-[22%] max-sm:-left-10")}>
          <Image src={heroLogoGlass.src} width={heroLogoGlass.width} height={heroLogoGlass.height} alt="" sizes="(min-width: 640px) 18vw, 40vw" className={cn(s.float, "h-auto w-full -rotate-12")} />
        </div>
        <div aria-hidden className={cn(s.fade, "pointer-events-none absolute top-[16%] right-[7%] -z-10 w-[clamp(5rem,9vw,9rem)] [translate:calc(var(--px,0)*-40px)_calc(var(--py,0)*-28px)] max-sm:top-[34%] max-sm:right-1")}>
          <Image src={heroLogoGlass.src} width={heroLogoGlass.width} height={heroLogoGlass.height} alt="" sizes="(min-width: 640px) 9vw, 25vw" className={cn(s.float, "h-auto w-full rotate-[18deg] [animation-delay:-3s]")} />
        </div>

        <h1
          id="top-title"
          className="pointer-events-none mt-[4svh] font-display max-sm:absolute max-sm:top-[13%] max-sm:left-10 max-sm:mt-0 text-[clamp(2.5rem,11vw,9.5rem)] leading-[0.92] uppercase [text-shadow:0_2px_4px_rgb(4_25_54/0.55),0_6px_24px_rgb(4_25_54/0.65),0_12px_60px_rgb(0_0_0/0.45)]"
        >
          {words.map((w, i) => (
            <span key={i} className={cn(s.line, "relative", i === last ? "z-20" : "z-0")} style={{ "--i": i, "--to": SHIFT[Math.min(i, SHIFT.length - 1)] } as CSSProperties}>
              <span className={s.mask}>
                <span
                  className={cn(
                    s.word,
                    i === last && last > 0 && "text-transparent [-webkit-text-stroke:1.5px_var(--color-white)] lg:[-webkit-text-stroke-width:2px]",
                  )}
                >
                  {w}
                </span>
              </span>
              {i < last && " "}
            </span>
          ))}
        </h1>

        {/* Bottom bar: sub left, circular CTA right. */}
        <div className={cn(s.fade, "container-page absolute inset-x-0 bottom-[clamp(1.5rem,5svh,3rem)] flex max-lg:bottom-[calc(5.25rem+env(safe-area-inset-bottom))] items-end justify-between gap-6")}>
          <p lang={locale} className="max-w-[30ch] text-sm text-balance text-white/80 lg:text-base">{t.sub}</p>
          <a
            href={t.cta.href}
            aria-label={t.cta.label}
            className="group relative grid size-28 shrink-0 max-lg:hidden place-items-center rounded-full text-white transition-colors hover:text-gold lg:size-32"
          >
            <svg aria-hidden viewBox="0 0 100 100" className={cn(s.spin, "absolute inset-0 size-full")}>
              <defs>
                <path id="hero-cta-ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text className="fill-current text-[9.5px] tracking-[0.18em]">
                <textPath href="#hero-cta-ring">{`${t.cta.label} • ${t.cta.label} • `}</textPath>
              </text>
            </svg>
            <span className="grid size-11 place-items-center rounded-full bg-gold text-navy transition-transform duration-300 group-hover:scale-110">
              <ArrowDown aria-hidden className="size-5" />
            </span>
          </a>
        </div>
      </PointerVars>
    </Section>
  );
}
