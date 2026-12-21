"use client";

import { ChevronDown, Lightbulb, Megaphone, Search, TrendingUp, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Home } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  href: string;
  copy: Home["nav"]["servicesMenu"];
  services: Home["platforms"];
};

const groupIcons: LucideIcon[] = [Megaphone, Search, TrendingUp, Lightbulb];
const channels = ["Facebook", "Google", "TikTok", "LINE", "YouTube", "Instagram"];
const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Desktop services mega-menu (layout after horizonx.so's Tools panel):
 * group tabs left, featured service card centre, numbered service list right, channel chips + CTA below.
 * Opens on hover or click; Escape / outside click closes. Rendered in a portal because the nav pill clips overflow.
 */
export function ServicesMenu({ label, href, copy, services }: Props) {
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState(0);
  const [mounted, setMounted] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const reduce = usePrefersReducedMotion();

  // Portal target only exists after hydration.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    const onScroll = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 160);
  };

  const active = services.groups[group];
  const items = active.services.map((index) => services.services[index]);
  const featured = items[0];

  const panel = (
    <AnimatePresence>
      {open && (
        <motion.div
          id={panelId}
          role="region"
          aria-label={label}
          onPointerEnter={show}
          onPointerLeave={hide}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.99 }}
          transition={{ duration: reduce ? 0.15 : 0.45, ease }}
          className="fixed inset-x-4 top-[5.25rem] z-[60] mx-auto hidden max-w-[1200px] origin-top rounded-[2rem] bg-paper p-6 text-ink shadow-[0_30px_80px_rgb(4_25_54/.35)] lg:block"
        >
          <div className="grid grid-cols-[14rem_1fr_22rem] gap-6">
            {/* Groups */}
            <ul className="flex flex-col gap-1" role="tablist" aria-orientation="vertical">
              {services.groups.map((item, index) => {
                const Icon = groupIcons[index] ?? Lightbulb;
                const selected = index === group;
                return (
                  <li key={item.lead}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onPointerEnter={() => setGroup(index)}
                      onFocus={() => setGroup(index)}
                      onClick={() => setGroup(index)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-[0.95rem] leading-snug transition-colors duration-300",
                        selected ? "bg-mist text-ink" : "text-ink/70 hover:text-ink",
                      )}
                    >
                      <Icon aria-hidden className={cn("size-5 shrink-0", selected ? "text-navy" : "text-stone")} strokeWidth={1.6} />
                      <span>
                        <span className="font-semibold">{item.lead}</span> {item.rest}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Featured */}
            <div className="min-w-0">
              <div className="mb-4">
                <p className="font-display text-2xl uppercase">{active.lead} <span className="text-stone">{active.rest}</span></p>
                <p className="mt-1 text-sm text-ink/70">{active.blurb}</p>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.a
                  key={featured.title}
                  href={featured.href === "#" ? href : featured.href}
                  onClick={() => setOpen(false)}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease }}
                  className="group relative block aspect-[16/9] overflow-hidden rounded-3xl bg-mist"
                >
                  <Image {...featured.image} alt={featured.image.alt} sizes="560px"
                    className="absolute inset-0 size-full object-contain p-6 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.04]" />
                  <span className="absolute top-4 left-4 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium shadow-sm">{copy.featured}</span>
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 via-navy/40 to-transparent px-6 pt-16 pb-5 text-white">
                    <span className="block text-xl font-semibold">{featured.title}</span>
                    <span className="mt-1 block text-sm text-white/75">{featured.tags.join(" · ")}</span>
                  </span>
                </motion.a>
              </AnimatePresence>
            </div>

            {/* Service list */}
            <ol className="flex flex-col gap-2 self-end">
              {items.map((item, index) => (
                <li key={item.title}>
                  <a
                    href={item.href === "#" ? href : item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-4 rounded-2xl p-2 pr-3 transition-colors duration-300 hover:bg-mist"
                  >
                    <span className="w-6 text-sm text-stone tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                    <span className="grid h-16 w-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-mist">
                      <Image {...item.image} alt="" sizes="80px" className="size-full object-contain p-1.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{item.title}</span>
                      <span className="block truncate text-sm text-stone">{item.tags.slice(0, 2).join(" · ")}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>

          {/* Footer row */}
          <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
            <span className="mr-1 text-sm text-stone">{copy.channels}</span>
            {channels.map((channel) => (
              <a key={channel} href={href} onClick={() => setOpen(false)}
                className="rounded-full border border-line px-4 py-1.5 text-sm transition-colors duration-300 hover:border-ink">
                {channel}
              </a>
            ))}
            <a href={copy.all.href} onClick={() => setOpen(false)} className="btn-ink ml-auto min-h-11 px-6 text-base">
              {copy.all.label}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div onPointerEnter={show} onPointerLeave={hide}>
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "relative flex items-center gap-1 py-1 text-white after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-gold motion-safe:after:transition-transform motion-safe:after:duration-500 motion-safe:after:ease-[var(--ease-expo)]",
          open ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
        )}
      >
        {label}
        <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
      </button>
      {mounted && createPortal(panel, document.body)}
    </div>
  );
}
