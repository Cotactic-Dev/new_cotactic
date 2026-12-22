"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { CountUp } from "@/components/shared/count-up";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { Marquee } from "@/components/ui/marquee";
import { LetterDodge } from "@/components/text-fx/letter-dodge";
import type { About } from "@/content/types";
import { logoWhite, serviceImages, team as photos } from "@/content/assets";
import type { Img } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const ease = [0.16, 1, 0.3, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/** Page hero: navy→blue gradient with the faint Cotactic C mark (as on the live site), slow settle + scroll parallax; gold box wipes in behind its word. */
export function AboutHero({ t }: { t: About["hero"] }) {
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);

  return (
    <section ref={ref} aria-labelledby="about-title" className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-[linear-gradient(180deg,#041936_13%,#163E71_100%)] text-white">
      <motion.div aria-hidden className="absolute inset-0 -z-10 flex items-center justify-center lg:justify-end lg:pr-[6vw]" style={{ y }}>
        <motion.div
          className="w-[min(90vw,40rem)] lg:w-[min(46vw,44rem)]"
          initial={reduce ? false : { scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.4, ease }}
        >
          <Image src="/images/brand/about-hero-bg.webp" width={642} height={586} alt="" priority sizes="(min-width: 1024px) 46vw, 90vw" className="h-auto w-full" />
        </motion.div>
      </motion.div>

      <div className="container-page pt-40 pb-16 lg:pb-24">
        <h1 id="about-title" className="font-display text-[clamp(2.5rem,7vw,6.5rem)] leading-[1.05] uppercase">
          <Reveal><span className="block">{t.lead}</span></Reveal>
          <span className="relative mt-2 inline-block px-[0.18em] text-navy">
            <motion.span
              aria-hidden
              className="absolute inset-0 -z-10 origin-left rounded-[0.12em] bg-gold"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.35, ease }}
            />
            <motion.span
              className="inline-block"
              initial={reduce ? false : { opacity: 0, y: "0.3em" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75, ease }}
            >
              {t.box}
            </motion.span>
          </span>
        </h1>
        <Reveal delay={0.5}>
          <p className="mt-7 max-w-2xl text-white/80 lg:text-lg">
            {t.sub.map((phrase, i) => (
              <span key={phrase}>{i > 0 && " "}<span className="inline-block">{phrase}</span></span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** Company name left, two paragraphs right. */
export function Intro({ t }: { t: About["intro"] }) {
  return (
    <Section id="intro" aria-labelledby="intro-title" className="bg-paper py-24 text-ink lg:py-32">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><p className="text-sm font-semibold">{t.company}</p></Reveal>
          <Reveal delay={0.08}>
            <h2 id="intro-title" className="mt-4 font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-none text-navy">
              <LetterDodge text={t.name} />
            </h2>
          </Reveal>
        </div>
        <div className="flex flex-col gap-5 lg:col-span-6 lg:col-start-7">
          {t.body.map((paragraph, i) => (
            <Reveal key={paragraph} delay={0.12 + i * 0.08}>
              <p className="leading-relaxed text-ink/75 lg:text-lg">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** Statement left (sticky), numbered 2×2 grid right with ruled columns. */
export function Beliefs({ t }: { t: About["beliefs"] }) {
  return (
    <Section id="beliefs" aria-labelledby="beliefs-title" className="bg-mist py-24 text-ink lg:py-32">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal><p className="mb-4 text-sm text-stone">{t.eyebrow}</p></Reveal>
            <Reveal delay={0.08}>
              <h2 id="beliefs-title" className="text-[clamp(1.875rem,3vw,2.75rem)] leading-[1.25] font-semibold text-balance">{t.statement}</h2>
            </Reveal>
          </div>
        </div>
        <ol className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:col-span-8">
          {t.items.map((item, i) => (
            <li key={item.title} className="border-l border-line pl-6 lg:pl-8">
              <Reveal delay={(i % 2) * 0.1}>
                <span className="text-sm text-stone tabular-nums">{pad(i + 1)}.</span>
                <h3 className="mt-3 font-display text-[clamp(1.5rem,2.2vw,2rem)] uppercase">{item.title}</h3>
                <p className="mt-4 leading-relaxed text-ink/70">{item.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/** White card with a mascot illustration (transparent PNG) on a mist well with a soft gold glow. */
function ArtCard({ title, body, art }: { title: string; body: string; art: Omit<Img, "alt"> }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-white p-7 text-ink">
      <h3 className="text-2xl leading-snug font-semibold">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink/70">{body}</p>
      <div className="relative mt-auto aspect-4/3 overflow-hidden rounded-lg bg-mist bg-[radial-gradient(circle_at_70%_30%,rgb(254_211_18/.28),transparent_60%)]">
        <Image {...art} alt="" sizes="(min-width: 1024px) 22vw, 90vw" className="absolute inset-0 size-full object-contain p-5 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:-translate-y-1 group-hover:scale-[1.04]" />
      </div>
    </article>
  );
}

/** Four tall bento cards: navy brand card, photo card, gold years card, photo card. */
export function Why({ t }: { t: About["why"] }) {
  const cards = [
    <article key="team" className="flex h-full flex-col rounded-xl bg-navy p-7 text-white">
      <div className="grid aspect-square place-items-center rounded-lg bg-gold/95 p-8">
        <Image {...logoWhite} alt={logoWhite.alt} sizes="240px" className="w-full brightness-0" />
      </div>
      <h3 className="mt-auto pt-8 text-2xl leading-snug font-semibold">{t.team.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/70">{t.team.body}</p>
    </article>,
    <ArtCard key="metrics" title={t.metrics.title} body={t.metrics.body} art={serviceImages.seo} />,
    <article key="years" className="flex h-full flex-col rounded-xl bg-gold p-7 text-navy">
      <p className="text-sm font-medium text-navy/60">{t.years.label}</p>
      <p className="font-display text-[clamp(7rem,13vw,11rem)] leading-[0.85]"><CountUp to={t.years.value} /></p>
      <h3 className="mt-auto pt-8 text-2xl leading-snug font-semibold">{t.years.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-navy/75">{t.years.body}</p>
    </article>,
    <ArtCard key="clear" title={t.clear.title} body={t.clear.body} art={serviceImages.creative} />,
  ];

  return (
    <Section id="why" aria-labelledby="why-title" className="bg-paper py-24 lg:py-32">
      <div className="flex flex-col gap-4 text-ink lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <h2 id="why-title" className="text-[clamp(2rem,4vw,3.5rem)] leading-tight font-semibold">{t.heading}</h2>
        </Reveal>
        <Reveal delay={0.08}><p className="max-w-sm text-ink/70">{t.sub}</p></Reveal>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, i) => (
          <li key={card.key} className="lg:min-h-[34rem]">
            <Reveal delay={i * 0.1} y={40} className="h-full">{card}</Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

type GalleryTile = { photo: Omit<Img, "alt">; alt: string; ratio: string; focus?: string };

/**
 * One masonry column: COPIES stacked copies of its tiles, each sliding up by its own height
 * (marquee-vertical, gap 0; tiles use pb so the seam is exact). Hovering the gallery pauses it.
 */
function GalleryColumn({ tiles, duration, reverse, reduce }: { tiles: GalleryTile[]; duration: number; reverse?: boolean; reduce: boolean }) {
  const copies = reduce ? 1 : 2;
  return (
    <div className="flex flex-col" style={{ "--duration": `${duration}s`, "--gap": "0px" } as CSSProperties}>
      {Array.from({ length: copies }, (_, copy) => (
        <ul
          key={copy}
          aria-hidden={copy > 0 || undefined}
          className={reduce ? undefined : `shrink-0 animate-marquee-vertical group-hover/gallery:[animation-play-state:paused] ${reverse ? "[animation-direction:reverse]" : ""}`}
        >
          {tiles.map((tile, i) => (
            <li key={i} className="pb-3 sm:pb-4">
              <figure className="group/tile relative overflow-hidden rounded-xl bg-mist" style={{ aspectRatio: tile.ratio }}>
                <Image
                  {...tile.photo}
                  alt={copy > 0 ? "" : tile.alt}
                  sizes="(min-width: 1024px) 30vw, 50vw"
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover/tile:scale-105"
                  style={{ objectPosition: tile.focus ?? "center" }}
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy/75 to-transparent px-3 pt-10 pb-2.5 text-xs font-medium text-white sm:px-4 sm:pb-3 sm:text-sm">
                  {tile.alt}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/**
 * Team photos as a masonry carousel: three columns (two on phones) of mixed-ratio tiles drifting
 * vertically at different speeds, the middle one the other way; edges fade, hover pauses.
 * Reduced motion: a still masonry.
 */
export function Gallery({ t }: { t: About["gallery"] }) {
  const reduce = usePrefersReducedMotion();
  const p = {
    villa: { photo: photos.villa, alt: t.villa },
    beach: { photo: photos.beach, alt: t.beach },
    office: { photo: photos.office, alt: t.office },
    kitchen: { photo: photos.kitchen, alt: t.kitchen },
  };
  // Same four photos, different crops and order per column so neighbours never match.
  const columns: { tiles: GalleryTile[]; duration: number; reverse?: boolean; className?: string }[] = [
    { duration: 46, tiles: [
      { ...p.villa, ratio: "4/5" }, { ...p.office, ratio: "4/3" }, { ...p.beach, ratio: "1/1", focus: "60% center" }, { ...p.kitchen, ratio: "3/4" },
    ] },
    { duration: 58, reverse: true, tiles: [
      { ...p.kitchen, ratio: "4/3" }, { ...p.beach, ratio: "3/4", focus: "35% center" }, { ...p.villa, ratio: "1/1" }, { ...p.office, ratio: "4/5" },
    ] },
    { duration: 50, className: "hidden lg:block", tiles: [
      { ...p.office, ratio: "1/1" }, { ...p.villa, ratio: "3/4", focus: "70% center" }, { ...p.kitchen, ratio: "4/5" }, { ...p.beach, ratio: "4/3" },
    ] },
  ];

  return (
    <section aria-label={t.villa} className="bg-paper pb-24 lg:pb-32">
      <div
        className={`group/gallery container-page grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 ${reduce ? "" : "h-[80svh] min-h-[32rem] overflow-hidden mask-[linear-gradient(transparent,#000_12%,#000_88%,transparent)] lg:h-[92svh]"}`}
      >
        {columns.map((col, c) => (
          <div key={c} className={col.className}>
            <GalleryColumn tiles={col.tiles} duration={col.duration} reverse={col.reverse} reduce={reduce} />
          </div>
        ))}
      </div>
    </section>
  );
}

/** Expertise: statement + service list, then a client logo strip. */
export function Focus({ t, services, logos }: { t: About["focus"]; services: string[]; logos: Img[] }) {
  return (
    <Section id="focus" aria-labelledby="focus-title" className="bg-paper py-24 text-ink lg:py-32">
      <div className="grid gap-10 border-t border-line pt-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><p className="mb-4 text-sm text-stone">{t.eyebrow}</p></Reveal>
          <Reveal delay={0.08}>
            <h2 id="focus-title" className="text-[clamp(1.875rem,3.2vw,2.875rem)] leading-[1.2] font-semibold text-balance">{t.heading}</h2>
          </Reveal>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal delay={0.12}><p className="leading-relaxed text-ink/70 lg:text-lg">{t.body}</p></Reveal>
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {services.map((service, i) => (
              <li key={service}>
                <Reveal delay={0.15 + (i % 4) * 0.05} y={12}>
                  <span className="flex items-center gap-3 font-semibold"><span aria-hidden className="h-px w-4 bg-gold" />{service}</span>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.3}><a href={t.all.href} className="btn-ink mt-10 whitespace-nowrap">{t.all.label}</a></Reveal>
        </div>
      </div>

      <p className="mt-24 text-sm text-stone">{t.clientsLabel}</p>
      <Reveal delay={0.1}>
        <Marquee
          pauseOnHover
          style={{ "--duration": "50s", "--gap": "clamp(2.5rem, 5vw, 5rem)" } as CSSProperties}
          className="mt-6 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:[&>div]:flex-wrap motion-reduce:[&>div]:shrink motion-reduce:[&>div]:animate-none motion-reduce:[&>div:not(:first-child)]:hidden"
        >
          {logos.map((logo) => (
            <Image key={logo.src} {...logo} alt={logo.alt} sizes="80px" className="size-16 shrink-0 object-contain sm:size-20" />
          ))}
        </Marquee>
      </Reveal>
    </Section>
  );
}
