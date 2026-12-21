"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { LetterDodge } from "@/components/text-fx/letter-dodge";
import type { About } from "@/content/about";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * "The team behind every result": everyone visible at once in a portrait grid.
 * Team filter chips re-flow the grid (Motion layout); cards zoom + lift on hover.
 */
export function Team({ t }: { t: About["team"] }) {
  const reduce = usePrefersReducedMotion();
  const [filter, setFilter] = useState<string | null>(null);
  const people = t.groups.flatMap((group) => group.members.map((member) => ({ ...member, group: group.name })));
  const shown = filter ? people.filter((person) => person.group === filter) : people;
  const chips = [{ label: t.all, value: null }, ...t.groups.map((group) => ({ label: group.name, value: group.name }))];

  return (
    <Section id="team" aria-labelledby="team-title" className="bg-navy py-24 text-white lg:py-36">
      <header className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Reveal><p className="eyebrow mb-4">{t.eyebrow}</p></Reveal>
          <Reveal delay={0.08}>
            <h2 id="team-title" className="text-[clamp(2.25rem,5.4vw,5.25rem)] leading-[1.05] text-balance">
              <LetterDodge text={t.heading[0]} />{" "}
              <span className="text-gold"><LetterDodge text={t.heading[1]} /></span>
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-5">
          <Reveal delay={0.16}><p className="max-w-md text-fog lg:text-lg">{t.blurb}</p></Reveal>
          <Reveal delay={0.24}>
            <dl className="mt-8 grid max-w-md grid-cols-3 border-t border-line-dark pt-6">
              {t.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-none text-gold">{stat.value}</dd>
                  <dd className="mt-2 text-sm text-fog">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </header>

      <LayoutGroup>
        <Reveal delay={0.1}>
          <div role="group" aria-label={t.filterLabel} className="mt-16 -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
            {chips.map((chip) => {
              const on = chip.value === filter;
              return (
                <button
                  key={chip.label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(chip.value)}
                  className={cn(
                    "relative shrink-0 rounded-full px-5 py-2.5 text-sm transition-colors duration-300",
                    on ? "text-navy" : "text-white/75 shadow-[inset_0_0_0_1px_var(--line-dark)] hover:text-white",
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId="team-chip"
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-gold"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{chip.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.ul layout className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5 xl:grid-cols-5">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((person, i) => (
              <motion.li
                key={person.name}
                layout={!reduce}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.55, delay: reduce ? 0 : Math.min(i, 8) * 0.035, ease }}
              >
                <Reveal delay={(i % 5) * 0.06} y={24}>
                  <figure className="group relative aspect-4/5 overflow-hidden rounded-3xl bg-mist">
                    <Image
                      {...person.photo}
                      alt={person.photo.alt}
                      sizes="(min-width: 1280px) 240px, (min-width: 1024px) 24vw, (min-width: 640px) 32vw, 48vw"
                      className="size-full object-cover object-top transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.06]"
                    />
                    <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-navy via-navy/60 to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-4 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-1 sm:p-5">
                      <p className="font-display text-xl leading-none uppercase sm:text-2xl">{person.name}</p>
                      <p className="mt-1.5 text-xs leading-snug text-white/80 sm:text-sm">{person.role}</p>
                      <span aria-hidden className="mt-3 block h-0.5 w-8 origin-left scale-x-50 bg-gold transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-x-100" />
                    </figcaption>
                  </figure>
                </Reveal>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>
    </Section>
  );
}
