"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { Section } from "@/components/shared/section";
import type { Locale } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Props = { locale: Locale; heading: ReactNode; children: ReactNode[] };

export function ClientBand({ locale, heading, children }: Props) {
  const target = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const right = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <Section padded={false} id="clients" lang={locale} aria-labelledby="clients-title" contained={false} className="bg-ivory">
      <div ref={target} className="py-18 lg:py-28">
        <div className="container-page">{heading}</div>
        <div className="mt-12 grid gap-6 mix-blend-multiply motion-safe:[mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          {children.map((row, index) => (
            <motion.div key={index} className="min-w-0 motion-safe:-mx-10" style={{ x: reduced ? 0 : index === 1 ? right : left }}>
              {row}
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
