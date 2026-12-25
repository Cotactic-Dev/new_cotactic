import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { OutlineFill } from "@/components/text-fx/outline-fill";
import { serviceImages, team } from "@/content/assets";
import type { SectionProps } from "@/content/types";
import { cn } from "@/lib/utils";

/** Fanned team photos beside the statement ("an agency that works like your own team"). */
const PHOTOS = [
  { img: team.office, className: "left-0 top-6 w-[62%] -rotate-6 z-10" },
  { img: team.kitchen, className: "right-0 top-0 w-[58%] rotate-[5deg] z-20" },
  { img: team.villa, className: "left-[14%] bottom-0 w-[70%] -rotate-1 z-30" },
];
const TILT = ["lg:-rotate-2", "lg:rotate-1 lg:translate-y-6", "lg:-rotate-1"];

/**
 * Why Cotactic: the scroll-filled statement next to a fan of real team photos, then the three reasons as
 * tilted white cards with big corner numbers, and a navy closing card with the mascot at its laptop.
 */
export function Beliefs({ t, locale }: SectionProps<"beliefs">) {
  return (
    <Section id="why" aria-labelledby="why-title" className="overflow-x-clip bg-paper py-18 text-ink lg:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="@container lg:col-span-7">
          <OutlineFill
            lines={t.statement}
            className={locale === "th"
              ? "text-[min(16cqw,clamp(3rem,7.5vw,7.5rem))] leading-[1.2]"
              : "text-[min(12cqw,clamp(3rem,7.5vw,7.5rem))] leading-[0.95] uppercase"}
          />
        </div>
        <Reveal className="relative mx-auto aspect-[5/4] w-full max-w-[34rem] lg:col-span-5">
          {PHOTOS.map(({ img, className }) => (
            <div
              key={img.src}
              className={cn(
                "absolute rounded-[20px] bg-white p-2 shadow-[0_24px_60px_-20px_rgb(4_25_54/0.45)] transition-transform duration-500 hover:z-40 hover:rotate-0 hover:scale-[1.04]",
                className,
              )}
            >
              <Image src={img.src} width={img.width} height={img.height} alt="" sizes="(min-width: 1024px) 22rem, 70vw" className="aspect-[4/3] w-full rounded-[14px] object-cover" />
            </div>
          ))}
        </Reveal>
      </div>

      <SectionHeading
        id="why-title"
        tone="light"
        eyebrow={t.eyebrow}
        heading={t.heading}
        className="mt-20 lg:mt-32 [&_h2]:max-w-[32ch] [&_h2]:text-[clamp(1.75rem,2.6vw,2.5rem)]"
      />
      <ol className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-6">
        {t.items.map(({ title, body }, i) => (
          <li key={title}>
            <Reveal delay={i * 0.1} className="h-full">
              <div
                className={cn(
                  "group relative h-full overflow-hidden rounded-[28px] bg-white p-8 shadow-[0_20px_50px_-24px_rgb(4_25_54/0.35)] ring-1 ring-line transition-transform duration-500 hover:-translate-y-1.5 hover:rotate-0 sm:p-10",
                  TILT[i % TILT.length],
                )}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-4 -right-2 font-display text-[7.5rem] leading-none text-transparent tabular-nums [-webkit-text-stroke:1.5px_var(--color-gold)] transition-colors duration-500 group-hover:text-gold/25"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span aria-hidden className="block h-1 w-10 rounded-full bg-gold" />
                <h3 className="relative mt-16 text-2xl text-balance lg:mt-24 lg:text-[1.75rem]">{title}</h3>
                <p className="relative mt-2 text-stone">{body}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-20 lg:mt-28">
        <div className="relative isolate overflow-hidden rounded-[32px] bg-navy p-8 text-white sm:p-12 lg:grid lg:min-h-[22rem] lg:grid-cols-12 lg:items-center lg:p-16">
          <div aria-hidden className="absolute -top-24 -left-20 -z-10 size-80 rounded-full bg-gold/20 blur-[100px]" />
          <div className="lg:col-span-7">
            <p className="max-w-[16ch] font-display text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.2] text-balance">{t.closingHeading}</p>
            <p className="mt-6 max-w-[56ch] text-white/75 lg:text-[1.0625rem]">{t.closingBody}</p>
          </div>
          <Image
            src={serviceImages.consultant.src}
            width={serviceImages.consultant.width}
            height={serviceImages.consultant.height}
            alt=""
            sizes="(min-width: 1024px) 32rem, 80vw"
            className="mx-auto mt-8 w-full max-w-[26rem] drop-shadow-[0_30px_40px_rgb(0_0_0/0.4)] lg:absolute lg:right-6 lg:bottom-0 lg:mt-0 lg:w-[40%] lg:max-w-[34rem]"
          />
        </div>
      </Reveal>
    </Section>
  );
}
