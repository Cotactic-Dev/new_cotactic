"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { TextPressure } from "@/components/text-fx/text-pressure";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Props = {
  children: ReactNode;
  eyebrow: string;
  display: string;
  images: { src: string; width: number; height: number }[];
};

const positions = [
  "left-[8%] top-[16%] -rotate-6", "left-[3%] top-[44%] rotate-4", "left-[9%] top-[72%] -rotate-3",
  "right-[7%] top-[13%] rotate-6", "right-[3%] top-[41%] -rotate-5", "right-[8%] top-[70%] rotate-3",
];

const desktop = "(min-width: 64rem)";

function subscribe(update: () => void) {
  const media = window.matchMedia(desktop);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export function ContactStage({ children, eyebrow, display, images }: Props) {
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(desktop).matches, () => false);
  const reduced = usePrefersReducedMotion();
  const active = wide && !reduced;
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const clipPath = useTransform(scrollYProgress, [0, 0.7], ["inset(0 0 0% 0)", "inset(0 0 100% 0)"]);
  const filter = useTransform(scrollYProgress, [0, 0.7], ["blur(0px)", "blur(8px)"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.75]);
  const y = useTransform(scrollYProgress, [0, 0.7], ["0svh", "-9svh"]);

  return (
    <div ref={track} className={active ? "h-[180svh]" : undefined}>
      <div className={active ? "sticky top-0 h-svh" : undefined}>
        <motion.div
          className={`z-10 bg-navy focus-within:[clip-path:none]! ${active ? "absolute inset-0" : "relative"}`}
          style={{ clipPath: active ? clipPath : "none" }}
        >
          <motion.div
            className={`relative grid place-items-center focus-within:opacity-100! focus-within:filter-none! ${active ? "h-full" : "py-24"}`}
            style={active ? { filter, opacity } : undefined}
          >
            {active && (
              <motion.div aria-hidden className="pointer-events-none absolute inset-0 motion-reduce:hidden" style={{ y }}>
                {images.map((image, index) => (
                  <motion.div key={image.src}
                    className={`absolute w-[min(13vw,21svh,13rem)] rounded-xl bg-paper p-2 shadow-xl shadow-navy/60 ${positions[index]}`}
                    animate={{ y: [-6, 6, -6] }}
                    transition={{ duration: 5 + index * 0.45, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Image {...image} alt="" sizes="(max-width: 1600px) 13vw, 208px"
                      className="aspect-[4/3] h-auto w-full object-contain" />
                  </motion.div>
                ))}
              </motion.div>
            )}
            {children}
          </motion.div>
        </motion.div>
        <div className={`flex flex-col items-center justify-center gap-6 bg-gold ${active ? "h-full" : "pt-24"}`}>
          <p className="eyebrow text-navy">{eyebrow}</p>
          {active ? (
            <TextPressure text={display} displayFace className="whitespace-nowrap font-display text-[16vw] leading-none" />
          ) : (
            <p className="font-display text-[min(14vw,9rem)] leading-none">{display}</p>
          )}
        </div>
      </div>
    </div>
  );
}
