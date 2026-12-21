"use client";

import { ArrowUpRight, Compass, Gem, Target } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { LetterDodge } from "@/components/text-fx/letter-dodge";
import type { About } from "@/content/about";
import type { Home } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const ease = [0.16, 1, 0.3, 1] as const;

/** Gold marker that sweeps under a highlighted phrase once it scrolls into view (wraps across lines). */
function Mark({ children, delay = 0 }: { children: string; delay?: number }) {
  const reduce = usePrefersReducedMotion();
  return (
    <motion.span
      className="bg-[linear-gradient(var(--gold),var(--gold))] bg-no-repeat bg-position-[0_88%] box-decoration-clone text-navy"
      initial={reduce ? { backgroundSize: "100% 0.4em" } : { backgroundSize: "0% 0.4em" }}
      whileInView={{ backgroundSize: "100% 0.4em" }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.span>
  );
}

/** Vision / Mission cards + the three values. Light section between navy ones. */
export function Pillars({ t }: { t: About["pillars"] }) {
  const icons = [Compass, Target];
  return (
    <Section id="pillars" aria-labelledby="pillars-title" className="bg-paper py-24 text-ink lg:py-36">
      <Reveal><p className="eyebrow mb-4 text-stone">{t.eyebrow}</p></Reveal>
      <Reveal delay={0.08}>
        <h2 id="pillars-title" className="text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.05] uppercase">
          <LetterDodge text={t.heading} />
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        {t.items.map((item, i) => {
          const Icon = icons[i] ?? Compass;
          return (
            <Reveal key={item.label} delay={i * 0.1}>
              <article className="isolate flex h-full flex-col rounded-[2rem] bg-white p-8 shadow-[0_20px_50px_rgb(4_25_54/.06)] lg:p-12">
                <div className="flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-full bg-navy text-gold">
                    <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="font-display text-xl uppercase tracking-wide">{item.label}</h3>
                </div>
                <p className="mt-10 font-display text-[clamp(1.375rem,2vw,1.875rem)] leading-[1.4] text-ink/80">
                  {item.line.map((part, n) => (n % 2 ? <Mark key={n} delay={0.2 + n * 0.15}>{part}</Mark> : <span key={n}>{part}</span>))}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-5 flex flex-col gap-8 rounded-[2rem] bg-navy p-8 text-white lg:flex-row lg:items-center lg:p-12">
          <div className="flex items-center gap-3 lg:w-56 lg:shrink-0">
            <span className="grid size-12 place-items-center rounded-full bg-gold text-navy">
              <Gem aria-hidden className="size-5" strokeWidth={1.6} />
            </span>
            <h3 className="font-display text-xl uppercase tracking-wide">Values</h3>
          </div>
          <ul className="grid flex-1 gap-4 sm:grid-cols-3">
            {t.values.map((value, i) => (
              <li key={value} className="border-t border-line-dark pt-4">
                <span className="font-display text-sm text-gold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 font-display text-[clamp(1.75rem,2.6vw,2.5rem)] leading-none uppercase">
                  <span className="text-gold">C</span>{value.slice(1)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}

/** Founding story: date, lead, three agency blind spots struck through on scroll, then the answer. */
export function Story({ t }: { t: About["story"] }) {
  const reduce = usePrefersReducedMotion();
  return (
    <Section id="story" aria-labelledby="story-title" className="bg-navy py-24 text-white lg:py-36">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal><p className="eyebrow mb-4">{t.eyebrow}</p></Reveal>
            <Reveal delay={0.08}>
              <p className="font-display text-[clamp(5rem,12vw,11rem)] leading-[0.85] text-gold">{t.founded.year}</p>
              <p className="mt-3 font-display text-xl uppercase text-fog">{t.founded.day}</p>
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Reveal>
            <h2 id="story-title" className="text-[clamp(1.875rem,3.6vw,3.25rem)] leading-[1.15] text-balance">
              {t.heading[0]} <span className="text-fog">{t.heading[1]}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}><p className="mt-6 max-w-2xl leading-relaxed text-fog lg:text-lg">{t.lead}</p></Reveal>

          <p className="eyebrow mt-14 mb-4 text-fog">{t.painsLabel}</p>
          <ol className="border-t border-line-dark">
            {t.pains.map((pain, i) => (
              <li key={pain} className="flex items-baseline gap-5 border-b border-line-dark py-6">
                <span className="font-display text-sm text-gold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="relative text-lg leading-snug text-white/85 lg:text-xl">
                  {pain}
                  <motion.span
                    aria-hidden
                    className="absolute inset-x-0 top-1/2 h-0.5 origin-left bg-gold"
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 1, margin: "0px 0px -25% 0px" }}
                    transition={{ duration: 0.8, delay: 0.15 * i, ease }}
                  />
                </span>
              </li>
            ))}
          </ol>

          <Reveal delay={0.1}>
            <p className="mt-10 rounded-[1.5rem] bg-gold p-7 text-lg leading-relaxed text-navy lg:p-9 lg:text-xl">{t.answer}</p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/** Three core services (reuses home service cards' images and copy). */
export function Expertise({ t, services }: { t: About["expertise"]; services: Home["platforms"]["services"] }) {
  return (
    <Section id="expertise" aria-labelledby="expertise-title" className="bg-mist py-24 text-ink lg:py-36">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Reveal><p className="eyebrow mb-4 text-stone">{t.eyebrow}</p></Reveal>
          <Reveal delay={0.08}>
            <h2 id="expertise-title" className="text-[clamp(2rem,4.4vw,4rem)] leading-[1.1] text-balance">
              {t.heading[0]} <span className="text-navy uppercase">{t.heading[1]}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}><p className="mt-5 max-w-xl text-ink/70 lg:text-lg">{t.body}</p></Reveal>
        </div>
        <Reveal delay={0.2}><a href={t.all.href} className="btn-ink shrink-0 whitespace-nowrap">{t.all.label}</a></Reveal>
      </div>

      <ul className="mt-14 grid gap-5 md:grid-cols-3">
        {services.map((service, i) => (
          <li key={service.title}>
            <Reveal delay={i * 0.1} className="h-full">
              <a href={service.href} className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white transition-shadow duration-500 hover:shadow-[0_30px_60px_rgb(4_25_54/.12)]">
                <div className="aspect-4/3 overflow-hidden bg-paper">
                  <Image
                    {...service.image}
                    alt={service.image.alt}
                    sizes="(min-width: 768px) 30vw, 90vw"
                    className="size-full object-contain p-6 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.05]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-sans text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink/70">{service.body}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-navy">
                    <span className="border-b border-current pb-0.5">{t.more}</span>
                    <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
