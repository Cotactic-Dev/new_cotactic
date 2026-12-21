"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef, type CSSProperties } from "react";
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

function Card({
  item, index, count, image, more, progress,
}: {
  item: ServicesPage["list"]["items"][number];
  index: number;
  count: number;
  image: Home["platforms"]["services"][number]["image"];
  more: string;
  progress: MotionValue<number>;
}) {
  // Each card shrinks and dims a little as the following cards slide over it.
  const start = index / count;
  const scale = useTransform(progress, [start, 1], [1, 1 - (count - index) * 0.025]);
  const shade = useTransform(progress, [start, Math.min(1, start + 1.5 / count)], [0, 0.35]);
  const tone = index % 3 === 1 ? "gold" : index % 3 === 2 ? "navy" : "paper";

  return (
    <div
      id={slug(item.title)}
      className="scroll-mt-28 lg:sticky lg:top-(--stack-top) lg:h-[min(34rem,calc(100svh-9rem-var(--stack-step)*8))]"
      // Each card parks a step lower than the last, so the stack shows every card's top edge.
      style={{ zIndex: index, "--stack-top": `calc(7rem + ${index} * var(--stack-step))`, "--stack-step": "0.875rem" } as CSSProperties}
    >
      <motion.article
        style={{ scale }}
        className={cn(
          "relative grid h-full origin-top overflow-hidden rounded-[2rem] shadow-[0_-12px_40px_rgb(4_25_54/.1)] lg:grid-cols-2",
          tone === "paper" && "bg-paper text-ink",
          tone === "gold" && "bg-gold text-navy",
          tone === "navy" && "bg-navy text-white",
        )}
      >
        <div className="flex flex-col p-8 lg:p-12">
          <p className="font-display text-sm tabular-nums opacity-60">
            {pad(index + 1)} / {pad(count)}
          </p>
          <h3 className="mt-6 font-display text-[clamp(2rem,3.6vw,3.5rem)] leading-none uppercase">{item.title}</h3>
          <p className="mt-6 max-w-md leading-relaxed opacity-80 lg:text-lg">{item.body}</p>
          <a href={item.href} className="group mt-auto inline-flex items-center gap-2 pt-10 font-semibold">
            <span className="border-b border-current pb-0.5">{more}</span>
            <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
        <div className={cn("relative min-h-64", tone === "navy" ? "bg-white/5" : tone === "gold" ? "bg-white/30" : "bg-mist")}>
          <Image {...image} alt={image.alt} sizes="(min-width: 1024px) 45vw, 90vw" className="absolute inset-0 size-full object-contain p-8 lg:p-12" />
        </div>
        <motion.div aria-hidden style={{ opacity: shade }} className="pointer-events-none absolute inset-0 hidden bg-navy lg:block" />
      </motion.article>
    </div>
  );
}

/** All services as full-width cards that stack on scroll (lg+); a plain column on small screens. */
export function ServiceStack({ t, services }: { t: ServicesPage["list"]; services: Home["platforms"]["services"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const still = useTransform(scrollYProgress, () => 0);

  return (
    <section aria-labelledby="list-title" className="bg-mist py-24 lg:py-32">
      <div className="container-page">
        <Reveal><p className="eyebrow mb-4 text-stone">{t.eyebrow}</p></Reveal>
        <Reveal delay={0.08}>
          <h2 id="list-title" className="text-[clamp(2rem,4.4vw,4rem)] leading-[1.1] text-ink">
            <span className="uppercase">{t.heading[0]}</span> <span className="text-stone">{t.heading[1]}</span>
          </h2>
        </Reveal>
        <div ref={ref} className="mt-14 flex flex-col gap-5 lg:gap-[18svh]">
          {t.items.map((item, i) => (
            <Card
              key={item.title}
              item={item}
              index={i}
              count={t.items.length}
              image={services[item.service].image}
              more={t.more}
              progress={reduce ? still : scrollYProgress}
            />
          ))}
        </div>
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
