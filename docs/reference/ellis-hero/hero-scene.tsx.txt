"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import styles from "./hero-scene.module.css";

export function HeroScene({
  photo,
  caption,
  children,
}: {
  photo: ReactNode;
  caption: string;
  children: ReactNode;
}) {
  const scene = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start start", "end end"] });

  const copyY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const copyPointerEvents = useTransform(copyOpacity, (opacity) => opacity === 0 ? "none" : "auto");
  const copyFilter = useTransform(scrollYProgress, [0, 0.3], ["blur(0px)", "blur(6px)"]);
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 1.06]);
  const scrimOpacity = useTransform(scrollYProgress, [0.16, 0.34], [1, 0]);

  const contraction = useTransform(scrollYProgress, [0.25, 0.85], [0, 1]);
  const maskSize = useTransform(contraction, (progress) => {
    // Exponential sizing gives the letterforms more time to resolve as they narrow.
    const remaining = (46 ** (1 - progress ** 1.4) - 1) / 45;
    return `calc(${3600 * remaining}% + var(--logo-width) * ${1 - remaining})`;
  });
  const fullBleedOpacity = useTransform(scrollYProgress, [0.25, 0.46], [1, 0]);
  const logoY = useTransform(scrollYProgress, [0.85, 1], ["0svh", "-4svh"]);
  const captionOpacity = useTransform(scrollYProgress, [0.85, 1], [0, 1]);
  const photoStyle = { "--mask-size": maskSize, "--full-bleed-opacity": fullBleedOpacity, y: logoY };

  return (
    <div ref={scene} className={styles.scene} data-reduced-motion={reducedMotion || undefined}>
      <div className={`relative isolate grid min-h-svh place-items-center overflow-clip py-24 ${styles.frame}`}>
        <motion.div
          className={`absolute inset-0 -z-10 bg-ink ${styles.photo}`}
          style={photoStyle}
        >
          <motion.div className={`absolute inset-0 ${styles.image}`} style={{ scale }}>
            {photo}
          </motion.div>
        </motion.div>
        <motion.div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-10 ${styles.scrim}`}
          style={{ opacity: scrimOpacity }}
        >
          <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/65 to-ink/15" />
          <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ink/75 to-transparent" />
        </motion.div>
        <motion.div
          className={`container-page flex flex-col items-center text-center ${styles.copy}`}
          style={{ y: copyY, opacity: copyOpacity, filter: copyFilter, pointerEvents: copyPointerEvents }}
        >
          {children}
        </motion.div>
        <motion.p
          aria-hidden="true"
          className={`pointer-events-none absolute px-5 text-center text-xs leading-relaxed tracking-[0.18em] text-deep-blue uppercase ${styles.caption}`}
          style={{ opacity: captionOpacity }}
        >
          {caption}
        </motion.p>
      </div>
    </div>
  );
}
