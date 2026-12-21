"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, type MotionStyle, useMotionValue, useScroll, useTransform } from "motion/react";
import styles from "./scene.module.css";

type SceneProps = { kicker: string; photo: ReactNode; children: ReactNode; reveal: ReactNode };

/** Wordmark SVG geometry: width / height, and the I stem centre as a fraction of the width. */
const ASPECT = 7.433;
const STEM_X = 0.8354;
const STEM_W = 0.0292;

/**
 * Ellis-style hero (lg+, motion allowed): opens on the full-bleed photo with the copy on top and no
 * wordmark in sight. Scrolling contracts the photo into the COTACTIC letters: the mask starts zoomed
 * so far into the I stem that it covers the screen, then shrinks to the resting wordmark while the
 * focal point slides from the stem to the word's centre. Only mask size/position move; the photo stays.
 */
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

  // 1 = zoomed into the I stem (photo fills the screen), 0 = resting wordmark.
  const zoom = useTransform(progress, [0.18, 0.8], [1, 0]);
  const size = useTransform(() => {
    const w = width.get();
    const h = height.get();
    const rest = Math.min(w * 0.88, 1480);
    // Big enough that the stem alone is wider than the screen and the word taller than it.
    const cover = Math.max((1.15 * w) / STEM_W, h * ASPECT * 2.2);
    // Exponential contraction (ellis): letterforms get more scroll time as they narrow.
    const remaining = (46 ** (zoom.get() ** 1.4) - 1) / 45;
    return rest + (cover - rest) * remaining;
  });
  const ms = useTransform(() => (size.get() ? `${size.get()}px` : "100000px"));
  const mx = useTransform(() => {
    const focalX = 0.5 + (STEM_X - 0.5) * zoom.get();
    return size.get() ? `${width.get() / 2 - focalX * size.get()}px` : "50%";
  });
  const my = useTransform(() => (size.get() ? `${(height.get() - size.get() / ASPECT) / 2}px` : "50%"));

  // Solid full-bleed mask layer fades out so the letter gaps open gradually instead of flashing navy.
  const fullBleed = useTransform(progress, [0.18, 0.42], [1, 0]);
  const exit = useTransform(progress, [0, 0.16], [0, 1]);
  const visibility = useTransform(exit, (value) => (value === 1 ? "hidden" : "visible"));
  // Navy veil: heavy while copy sits on the photo, light once the photo lives inside the letters.
  const veil = useTransform(progress, [0, 0.2, 0.6, 0.85], [0.62, 0.45, 0.3, 0]);
  const tint = useTransform(progress, [0.45, 0.85], [0, 0.55]);
  const scale = useTransform(progress, [0, 0.25], [1.06, 1]);
  const enter = useTransform(progress, [0.8, 0.98], [0, 1]);

  return (
    <div ref={track} className={styles.track}>
      <motion.div
        ref={frame}
        className={styles.frame}
        style={{ "--exit": exit, "--enter": enter, "--veil": veil, "--tint": tint, "--copy-visibility": visibility } as MotionStyle}
      >
        <motion.div className={styles.photo} style={{ "--ms": ms, "--mx": mx, "--my": my, "--fb": fullBleed } as MotionStyle}>
          <motion.div className={styles.image} style={{ scale }}>{photo}</motion.div>
        </motion.div>
        <p className={`eyebrow ${styles.kicker}`}>{kicker}</p>
        <div className={`container-page ${styles.copy}`}>{children}</div>
        <div className={styles.reveal}>{reveal}</div>
        <motion.div aria-hidden className={`origin-left bg-gold ${styles.progress}`} style={{ scaleX: progress }} />
      </motion.div>
    </div>
  );
}
