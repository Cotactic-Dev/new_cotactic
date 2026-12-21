"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, type MotionStyle, useMotionValue, useScroll, useTransform } from "motion/react";
import styles from "./scene.module.css";

type SceneProps = { kicker: string; photo: ReactNode; children: ReactNode; reveal: ReactNode };

export function PhotoScene({ kicker, photo, children, reveal }: SceneProps) {
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const width = useMotionValue(0);
  const height = useMotionValue(0);
  const { scrollYProgress: progress } = useScroll({ target: track, offset: ["start start", "end end"] });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      width.set(entry.contentRect.width);
      height.set(entry.contentRect.height);
    });
    observer.observe(frame.current!);
    return () => observer.disconnect();
  }, [width, height]);

  const zoom = useTransform(progress, [0.1, 0.75], [0, 1]);
  const size = useTransform(() => {
    const w = width.get();
    const start = Math.min(w * 0.88, 1480);
    return start + (1.15 * w / 0.0291 - start) * zoom.get() ** 2.4;
  });
  // Before measurement, let CSS center the same opening composition for SSR.
  const ms = useTransform(() => size.get() ? `${size.get()}px` : "min(88vw, 1480px)");
  const mx = useTransform(() => {
    const focalX = 0.5 + 0.3354 * zoom.get();
    return size.get() ? `${width.get() / 2 - focalX * size.get()}px` : "50%";
  });
  const my = useTransform(() => {
    const h = height.get();
    return size.get() ? `${(h - size.get() / 7.433) / 2}px` : "50%";
  });
  const exit = useTransform(progress, [0, 0.15], [0, 1]);
  const visibility = useTransform(exit, (value) => value === 1 ? "hidden" : "visible");
  const enter = useTransform(progress, [0.75, 1], [0, 1]);

  return (
    <div ref={track} className={styles.track}>
      <motion.div ref={frame} className={styles.frame} style={{ "--exit": exit, "--enter": enter, "--copy-visibility": visibility } as MotionStyle}>
        <p className={`eyebrow ${styles.kicker}`}>{kicker}</p>
        <motion.div className={styles.photo} style={{ "--ms": ms, "--mx": mx, "--my": my } as MotionStyle}>
          {photo}
        </motion.div>
        <div className={`container-page ${styles.copy}`}>{children}</div>
        <div className={styles.reveal}>{reveal}</div>
        <motion.div aria-hidden className={`origin-left bg-gold ${styles.progress}`} style={{ scaleX: progress }} />
      </motion.div>
    </div>
  );
}
