"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { createRef, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { cn } from "@/lib/utils";

type Pic = { src: string; alt: string; width: number; height: number };
type Visual = Pic & { fit: "contain" | "screen" };

const pad = (n: number) => String(n).padStart(2, "0");

/** Layer colours behind each picture, so every wipe reads as a new card. */
const LAYER_BG = ["bg-navy-2", "bg-[#163E71]", "bg-paper", "bg-gold"];

/**
 * Sticky scroll feature list: copy blocks scroll on the left while a framed picture stays pinned on the right.
 * Every next picture sits on top of the previous one, clipped away (inset 100% from the top), and is wiped up
 * from the bottom, scrubbed by scroll, while its block's heading travels from 120% to 60% of the viewport
 * height. Plain CSS sticky, no scroll locking. Below lg each block shows its own picture inline.
 */
export function StickyFeatures({
  items,
  visuals,
}: {
  items: { title: string; body: string }[];
  visuals: Visual[];
}) {
  const [active, setActive] = useState(0);
  const heads = useMemo(() => items.map(() => createRef<HTMLHeadingElement>()), [items]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    heads.forEach((r) => r.current && io.observe(r.current.closest("li")!));
    return () => io.disconnect();
  }, [heads]);

  return (
    <div className="grid gap-16 lg:grid-cols-2 lg:gap-16">
      <ol className="flex flex-col gap-16 lg:gap-0">
        {items.map((it, i) => (
          <li
            key={it.title}
            data-i={i}
            className="lg:flex lg:min-h-[80svh] lg:flex-col lg:justify-center"
          >
            <Frame visual={visuals[i]} className={cn("mb-8 aspect-[4/3] lg:hidden", LAYER_BG[i % LAYER_BG.length])} />
            <StepNumber n={i + 1} total={items.length} />
            <h3 ref={heads[i]} className="mt-4 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.25] text-balance text-white">{it.title}</h3>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-white/75 lg:text-lg">{it.body}</p>
          </li>
        ))}
      </ol>

      <div aria-hidden className="max-lg:hidden">
        <div className="sticky top-[calc(50svh-min(19rem,38svh))] h-[min(38rem,76svh)]">
          <div className="relative size-full overflow-hidden rounded-[32px] bg-navy-2 ring-1 ring-line-dark">
            {visuals.map((v, i) => (
              <Layer key={v.src + i} visual={v} head={i === 0 ? null : heads[i]} className={LAYER_BG[i % LAYER_BG.length]} />
            ))}
            <div className="absolute bottom-6 left-6 rounded-full bg-navy/85 px-3.5 py-1.5 font-display text-sm tracking-[0.2em] text-white/70 backdrop-blur">
              <span className="text-gold">{pad(active + 1)}</span> / {pad(items.length)}
            </div>
            <div className="absolute right-6 bottom-6 flex gap-1.5 rounded-full bg-navy/85 px-3 py-2.5 backdrop-blur">
              {items.map((it, i) => (
                <span key={it.title} className={cn("h-1.5 rounded-full transition-all duration-500", active === i ? "w-6 bg-gold" : "w-1.5 bg-white/30")} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Big step number: an outlined numeral whose gold fill rises from the bottom as it scrolls up through the
 * viewport (same wipe as the pinned pictures), with "/ 04" and a rule that draws out beside it.
 */
function StepNumber({ n, total }: { n: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.45"] });
  const clipPath = useTransform(scrollYProgress, (p) => `inset(${(1 - p) * 100}% 0% 0% 0%)`);
  const y = useTransform(scrollYProgress, [0, 1], ["18%", "0%"]);
  const rule = useTransform(scrollYProgress, [0.3, 1], [0, 1]);
  const num = pad(n);
  return (
    <div ref={ref} className="flex items-end gap-4">
      <motion.span style={{ y }} className="relative block font-display text-[clamp(4.5rem,9vw,8rem)] leading-[0.85] tabular-nums">
        <span className="text-transparent [-webkit-text-stroke:1.5px_rgb(254_211_18/0.55)]">{num}</span>
        <motion.span aria-hidden style={{ clipPath }} className="absolute inset-0 text-gold">{num}</motion.span>
      </motion.span>
      <span className="mb-2 flex items-center gap-3 font-display text-sm tracking-[0.2em] text-white/50">
        / {pad(total)}
        <motion.span aria-hidden style={{ scaleX: rule }} className="block h-px w-16 origin-left bg-gold/60" />
      </span>
    </div>
  );
}

/** One stacked picture of the pinned frame; all but the first are wiped in by their heading's scroll progress. */
function Layer({ visual, head, className }: { visual: Visual; head: RefObject<HTMLHeadingElement | null> | null; className: string }) {
  const { scrollYProgress } = useScroll({ target: head ?? undefined, offset: ["start 1.2", "start 0.6"] });
  const clipPath = useTransform(scrollYProgress, (p) => (head ? `inset(${(1 - p) * 100}% 0% 0% 0%)` : "inset(0% 0% 0% 0%)"));
  const scale = useTransform(scrollYProgress, [0, 1], head ? [1.12, 1] : [1, 1]);
  return (
    <motion.div className={cn("absolute inset-0 overflow-hidden", className)} style={{ clipPath }}>
      <motion.div className="absolute inset-0" style={{ scale }}>
        <Frame visual={visual} bare className="absolute inset-0" />
      </motion.div>
    </motion.div>
  );
}

/** One picture: mascot artwork contained with padding, or a site screenshot in a browser frame. */
function Frame({ visual, className, bare = false }: { visual: Visual; className?: string; bare?: boolean }) {
  const img =
    visual.fit === "screen" ? (
      <div className="absolute inset-[9%] overflow-hidden rounded-2xl bg-white shadow-2xl shadow-black/40">
        <div className="flex h-7 items-center gap-1.5 bg-paper px-3">
          {[0, 1, 2].map((d) => <span key={d} className="size-2 rounded-full bg-line" />)}
        </div>
        <Image src={visual.src} alt={visual.alt} width={visual.width} height={visual.height} sizes="(min-width: 1024px) 40vw, 90vw" className="h-[calc(100%-1.75rem)] w-full object-cover object-top" />
      </div>
    ) : (
      <Image src={visual.src} alt={visual.alt} width={visual.width} height={visual.height} sizes="(min-width: 1024px) 40vw, 90vw" className="absolute inset-[8%] size-[84%] object-contain" />
    );
  if (bare) return <div className={className}>{img}</div>;
  return <div className={cn("relative overflow-hidden rounded-[28px] bg-navy-2 ring-1 ring-line-dark", className)}>{img}</div>;
}
