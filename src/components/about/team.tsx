"use client";

import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { LetterDodge } from "@/components/text-fx/letter-dodge";
import type { About, TeamMember } from "@/content/about";
import { cn } from "@/lib/utils";

/** One circular portrait: gold ring draws on hover, photo eases in. */
function Person({ person, lead, delay }: { person: TeamMember; lead: boolean; delay: number }) {
  return (
    <Reveal delay={delay} y={24} className="h-full">
      <figure className="group flex flex-col items-center text-center">
        <div className={cn("relative rounded-full p-1.5", lead ? "w-[min(100%,15rem)]" : "w-[min(100%,9.5rem)]")}>
          <span
            aria-hidden
            className="absolute inset-0 rounded-full shadow-[inset_0_0_0_2px_var(--gold)] transition-[opacity,scale] duration-500 ease-[var(--ease-expo)] motion-safe:scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100"
          />
          <div className="aspect-square overflow-hidden rounded-full bg-mist">
            <Image
              {...person.photo}
              alt={person.photo.alt}
              sizes={lead ? "240px" : "152px"}
              className="size-full object-cover object-top transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.07]"
            />
          </div>
        </div>
        <figcaption className="mt-4">
          <p className={cn("font-display leading-none uppercase transition-colors duration-300 group-hover:text-gold", lead ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl")}>
            {person.name}
          </p>
          <p className={cn("mx-auto mt-2 max-w-[16rem] leading-snug text-fog", lead ? "text-sm" : "text-xs sm:text-[0.8125rem]")}>{person.role}</p>
        </figcaption>
      </figure>
    </Reveal>
  );
}

/**
 * "The team behind every result", laid out like cotactic.com/about-us: leaders in a row of large
 * circles, everyone else in a grid of smaller ones, in the site's original order.
 */
export function Team({ t }: { t: About["team"] }) {
  const leads = t.members.slice(0, t.leads);
  const rest = t.members.slice(t.leads);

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

      <ul className="mt-20 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4">
        {leads.map((person, i) => (
          <li key={person.name}><Person person={person} lead delay={i * 0.08} /></li>
        ))}
      </ul>
      {/* Flex-wrap so a short last row sits centred, as on the original page. */}
      <ul className="mt-16 flex flex-wrap justify-center gap-y-12 border-t border-line-dark pt-16">
        {rest.map((person, i) => (
          <li key={person.name} className="basis-1/2 px-2 sm:basis-1/3 lg:basis-1/6"><Person person={person} lead={false} delay={(i % 6) * 0.06} /></li>
        ))}
      </ul>
    </Section>
  );
}
