"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Reveal } from "@/components/shared/reveal";
import { LetterDodge } from "@/components/text-fx/letter-dodge";
import type { Home, ServicesPage } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");
const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Navy hero: oversized title, subline, and a chip index that jumps to each service card. */
export function ServicesHero({ t, items }: { t: ServicesPage["hero"]; items: ServicesPage["list"]["items"] }) {
  return (
    <section aria-labelledby="services-title" className="relative isolate overflow-hidden bg-navy text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.05)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_at_50%_30%,#000_15%,transparent_70%)]" />
      <div aria-hidden className="absolute -right-[10%] top-[10%] -z-10 size-[40vw] rounded-full bg-[radial-gradient(closest-side,rgb(254_211_18/.12),transparent)]" />
      <div className="container-page pt-40 pb-20 lg:pt-48 lg:pb-28">
        <Reveal><p className="eyebrow mb-5">{t.eyebrow}</p></Reveal>
        <Reveal delay={0.08}>
          <h1 id="services-title" className="max-w-[14ch] font-display text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.98] uppercase">
            <LetterDodge text={t.heading} />
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-6 text-[clamp(1.25rem,2.2vw,1.875rem)] text-fog">
            {t.sub[0]} <span className="text-gold">{t.sub[1]}</span>
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <nav aria-label={t.jump} className="mt-14 flex flex-wrap items-center gap-2">
            <span className="mr-2 inline-flex items-center gap-2 text-sm text-fog">
              <ArrowDown aria-hidden className="size-4" />{t.jump}
            </span>
            {items.map((item) => (
              <a
                key={item.title}
                href={`#${slug(item.title)}`}
                className="rounded-full px-4 py-2 text-sm text-white/80 shadow-[inset_0_0_0_1px_var(--line-dark)] transition-colors duration-300 hover:bg-gold hover:text-navy hover:shadow-none"
              >
                {item.title}
              </a>
            ))}
          </nav>
        </Reveal>
      </div>
    </section>
  );
}

function Word({ word, range, progress, gold }: { word: string; range: [number, number]; progress: MotionValue<number>; gold: boolean }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className={cn(gold && "text-gold")}>
      {word}{" "}
    </motion.span>
  );
}

/** "Why us": the statement lights up word by word as it scrolls through the viewport. */
export function WhyUs({ t }: { t: ServicesPage["why"] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = t.text.split(" ");

  return (
    <section aria-label={t.eyebrow} className="bg-navy pb-28 text-white lg:pb-40">
      <div className="container-page border-t border-line-dark pt-20 lg:pt-28">
        <p className="eyebrow mb-8">{t.eyebrow}</p>
        <p ref={ref} className="max-w-[26ch] font-display text-[clamp(1.75rem,4.2vw,4rem)] leading-[1.25]">
          {reduce
            ? t.text
            : words.map((word, i) => (
                <Word
                  key={i}
                  word={word}
                  progress={scrollYProgress}
                  range={[i / words.length, (i + 1) / words.length]}
                  gold={t.highlight.some((h) => word.includes(h))}
                />
              ))}
        </p>
      </div>
    </section>
  );
}

/** All services in a clean card grid: 3 columns on desktop, 2 on tablet, 1 on phones. */
export function ServiceGrid({ t, services }: { t: ServicesPage["list"]; services: Home["platforms"]["services"] }) {
  return (
    <section aria-labelledby="list-title" className="bg-mist py-24 lg:py-32">
      <div className="container-page">
        <Reveal><p className="eyebrow mb-4 text-stone">{t.eyebrow}</p></Reveal>
        <Reveal delay={0.08}>
          <h2 id="list-title" className="text-[clamp(2rem,4.4vw,4rem)] leading-[1.1] text-ink">
            <span className="uppercase">{t.heading[0]}</span> <span className="text-stone">{t.heading[1]}</span>
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, i) => {
            const image = services[item.service].image;
            return (
              <li key={item.title} id={slug(item.title)} className="scroll-mt-28">
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <a
                    href={item.href}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white text-ink transition-[translate,box-shadow] duration-500 ease-[var(--ease-expo)] hover:-translate-y-1 hover:shadow-[0_30px_60px_rgb(4_25_54/.12)]"
                  >
                    <div className="relative aspect-4/3 overflow-hidden bg-paper">
                      <Image
                        {...image}
                        alt={image.alt}
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                        className="size-full object-contain p-7 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.05]"
                      />
                      <span className="absolute top-5 left-6 font-display text-sm text-stone tabular-nums">{pad(i + 1)}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <h3 className="font-display text-2xl leading-tight uppercase">{item.title}</h3>
                      <p className="mt-3 leading-relaxed text-ink/70">{item.body}</p>
                      <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-navy">
                        <span className="border-b border-current pb-0.5">{t.more}</span>
                        <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Closing CTA band that hands off to the contact form below. */
export function ServicesCta({ t }: { t: ServicesPage["cta"] }) {
  return (
    <section aria-labelledby="cta-title" className="bg-mist pb-24 lg:pb-32">
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col items-start gap-8 rounded-[2rem] bg-navy p-10 text-white lg:flex-row lg:items-center lg:justify-between lg:p-16">
            <div>
              <h2 id="cta-title" className="font-display text-[clamp(1.875rem,3.6vw,3.25rem)] leading-tight uppercase">{t.heading}</h2>
              <p className="mt-3 text-fog lg:text-lg">{t.body}</p>
            </div>
            <a href="#contact" className="btn-cotactic shrink-0 whitespace-nowrap">{t.button}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
