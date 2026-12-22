"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { Reveal } from "@/components/shared/reveal";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const ease = [0.16, 1, 0.3, 1] as const;

type Props = {
  id: string;
  /** Title in three parts; the middle one gets the gold box. */
  lead: string;
  box: string;
  tail?: string;
  /** Replaces the boxed title with plain text (e.g. a category name). */
  plain?: string;
  eyebrow?: string;
  children?: ReactNode;
  /** Full-bleed photo instead of the C mark; the hero then fills the screen. */
  photo?: { src: string; width: number; height: number; alt: string };
};

/**
 * Subpage hero (about, blog). With `photo`: full-screen photo under a navy wash (dark at the bottom
 * left where the copy sits) that slowly zooms in and back out. Without: a shorter navy→blue gradient with the faint Cotactic C mark
 * (as on the live site). The background settles in and drifts on scroll; a gold box wipes in behind
 * the middle word.
 */
export function BrandHero({ id, lead, box, tail, plain, eyebrow, children, photo }: Props) {
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);

  return (
    <section ref={ref} aria-labelledby={id} className={`relative isolate flex items-end overflow-hidden bg-[linear-gradient(180deg,#041936_13%,#163E71_100%)] text-white ${photo ? "min-h-svh lg:min-h-[max(100svh,46rem)]" : "min-h-[68svh]"}`}>
      {photo ? (
        <>
          <motion.div className="absolute inset-0 -z-10" style={{ y }}>
            <motion.div
              className="absolute inset-0"
              // Ken Burns: slow zoom in, then back out, forever (still with reduced motion).
              animate={reduce ? undefined : { scale: [1, 1.14] }}
              transition={{ duration: 12, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
            >
              <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} priority sizes="100vw" className="size-full object-cover object-[50%_30%]" />
            </motion.div>
          </motion.div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(4_25_54/.95)_0%,rgb(4_25_54/.55)_40%,rgb(4_25_54/.15)_70%,rgb(4_25_54/.45)_100%)]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(4_25_54/.6)_0%,transparent_60%)]" />
        </>
      ) : (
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
      )}

      <div className="container-page pt-40 pb-16 lg:pb-24">
        {eyebrow && <Reveal><p className="eyebrow mb-5">{eyebrow}</p></Reveal>}
        <h1 id={id} className="font-display text-[clamp(2.5rem,7vw,6.5rem)] leading-[1.05] uppercase">
          {plain ? (
            <Reveal><span className="block">{plain}</span></Reveal>
          ) : (
            <>
              <Reveal><span className="block">{lead}</span></Reveal>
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
                  {box}
                </motion.span>
              </span>
              {tail && <Reveal delay={0.4}><span className="mt-2 block">{tail}</span></Reveal>}
            </>
          )}
        </h1>
        {children && <Reveal delay={0.5}><div className="mt-7 max-w-2xl text-white/80 lg:text-lg">{children}</div></Reveal>}
      </div>
    </section>
  );
}
