"use client";

import { ArrowUpRight, Clock, MessagesSquare, UsersRound } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import { LetterDodge } from "@/components/text-fx/letter-dodge";
import type { Home, Img, ServicesPage } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const pad = (n: number) => String(n).padStart(2, "0");
const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** One endlessly drifting column of service tiles (list rendered twice, moved by half its height). */
function TileColumn({ images, duration, reverse }: { images: Img[]; duration: number; reverse?: boolean }) {
  const reduce = usePrefersReducedMotion();
  const tiles = [...images, ...images];
  return (
    <motion.div
      className="flex flex-col gap-4"
      animate={reduce ? undefined : { y: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
      transition={{ duration, ease: "linear", repeat: Infinity }}
    >
      {tiles.map((image, i) => (
        <div key={i} className="aspect-square w-full shrink-0 rounded-[1.75rem] bg-paper p-5 shadow-[0_20px_50px_rgb(0_0_0/.25)]">
          <Image {...image} alt="" sizes="220px" className="size-full object-contain" />
        </div>
      ))}
    </motion.div>
  );
}

/** Navy hero: copy + CTAs left, three columns of service tiles drifting in opposite directions right. */
export function ServicesHero({ t, images }: { t: ServicesPage["hero"]; images: Img[] }) {
  const columns = [0, 1, 2].map((c) => images.filter((_, i) => i % 3 === c));
  return (
    <section aria-labelledby="services-title" className="relative isolate overflow-hidden bg-navy text-white lg:min-h-[92svh]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.05)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_at_30%_40%,#000_10%,transparent_65%)]" />

      {/* Tile wall: tilted, faded at the edges; sits behind the copy on small screens. */}
      <div
        aria-hidden
        className="absolute inset-y-0 right-[-12%] -z-10 w-[85%] opacity-30 mask-[linear-gradient(transparent,#000_18%,#000_82%,transparent)] sm:right-[-6%] sm:w-[60%] lg:right-0 lg:w-[48%] lg:opacity-100"
      >
        <div className="grid h-[140%] -translate-y-[12%] rotate-[-8deg] grid-cols-3 gap-4">
          <TileColumn images={columns[0]} duration={38} />
          <TileColumn images={columns[1]} duration={30} reverse />
          <TileColumn images={columns[2]} duration={42} />
        </div>
      </div>
      <div aria-hidden className="absolute inset-y-0 left-0 -z-10 hidden w-[60%] bg-linear-to-r from-navy via-navy/90 to-transparent lg:block" />

      <div className="container-page flex min-h-[inherit] flex-col justify-center pt-40 pb-24 lg:pt-36">
        <Reveal><p className="eyebrow mb-5">{t.eyebrow}</p></Reveal>
        <Reveal delay={0.08}>
          <h1 id="services-title" className="max-w-[12ch] font-display text-[clamp(2.75rem,7.2vw,7rem)] leading-[0.98] uppercase">
            <LetterDodge text={t.heading} />
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-6 text-[clamp(1.25rem,2.2vw,1.875rem)] text-fog">
            {t.sub[0]} <span className="text-gold">{t.sub[1]}</span>
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn-cotactic">{t.cta}</a>
            <a href="#list-title" className="btn-ghost">{t.browse}</a>
          </div>
        </Reveal>
        <Reveal delay={0.32}>
          <p className="mt-10 flex items-center gap-3 text-sm text-fog">
            <span className="h-px w-10 bg-gold" />{t.count}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const reasonIcons = [MessagesSquare, Clock, UsersRound];
const reasonTones = ["bg-navy text-white", "bg-gold text-navy", "bg-white text-ink"];

/** Why us: centred statement with the gold IN-HOUSE marker, then three reason cards (navy / gold / white). */
export function WhyUs({ t }: { t: ServicesPage["why"] }) {
  const reduce = usePrefersReducedMotion();
  return (
    <section aria-labelledby="why-title" className="bg-paper py-24 text-ink lg:py-36">
      <div className="container-page">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal><p className="eyebrow mb-5 text-stone">{t.eyebrow}</p></Reveal>
          <Reveal delay={0.08}>
            <h2 id="why-title" className="text-[clamp(2rem,4.4vw,4rem)] leading-[1.2] font-semibold text-balance">
              {t.heading[0]}{" "}
              <span className="relative isolate inline-block font-display text-navy">
                <motion.span
                  aria-hidden
                  className="absolute inset-x-[-0.15em] bottom-[0.06em] -z-10 h-[0.45em] origin-left bg-gold"
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
                <span className="relative">{t.heading[1]}</span>
              </span>{" "}
              {t.heading[2]}
            </h2>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-5 md:grid-cols-3">
          {t.points.map((point, i) => {
            const Icon = reasonIcons[i] ?? UsersRound;
            return (
              <li key={point}>
                <Reveal delay={i * 0.12} y={40} className="h-full">
                  <article className={`group relative flex h-full min-h-72 flex-col overflow-hidden rounded-[1.75rem] p-8 transition-transform duration-500 ease-[var(--ease-expo)] hover:-translate-y-1 lg:min-h-96 lg:p-10 ${reasonTones[i % 3]} ${i % 3 === 2 ? "shadow-[0_20px_50px_rgb(4_25_54/.08)]" : ""}`}>
                    <span aria-hidden className="pointer-events-none absolute -right-4 -bottom-10 font-display text-[11rem] leading-none opacity-10 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:-translate-y-2">
                      {pad(i + 1)}
                    </span>
                    <motion.span
                      className={`grid size-14 place-items-center rounded-full ${i % 3 === 1 ? "bg-navy text-gold" : "bg-gold text-navy"}`}
                      initial={reduce ? false : { scale: 0.4, rotate: -30, opacity: 0 }}
                      whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.2 + i * 0.12 }}
                    >
                      <Icon aria-hidden className="size-6" strokeWidth={1.6} />
                    </motion.span>
                    <p className="relative mt-auto pt-12 text-xl leading-snug font-semibold lg:text-2xl">{point}</p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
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
