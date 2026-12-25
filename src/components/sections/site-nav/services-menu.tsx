"use client";

import { ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Home } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { SocialIcon, type SocialName } from "@/components/shared/social-icon";
import { site } from "@/content/site";
import { linkProps } from "@/lib/links";

type Props = {
  label: string;
  href: string;
  copy: Home["nav"]["servicesMenu"];
  services: Home["platforms"];
};

// Real Cotactic accounts (same as the old site's footer), LINE first.
const socials = [{ label: "LINE", href: site.line.href }, ...site.social] as { label: SocialName; href: string }[];
const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Desktop services mega-menu (layout after horizonx.so's Tools panel):
 * numbered service list left, featured image centre, service details right, channel chips + CTA below.
 * Opens and closes on click of the "services" trigger; Escape, outside click or scrolling closes. Rendered in a portal because the nav pill clips overflow.
 */
export function ServicesMenu({ label, href, copy, services }: Props) {
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState(0);
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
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
    // Click anywhere outside the trigger and the panel closes it.
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (trigger.current?.contains(target) || panelRef.current?.contains(target)) return;
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const items = copy.items.map((index) => services.services[index]).filter(Boolean);
  const featured = items[pick] ?? items[0];
  const link = (target: string) => (target === "#" ? href : target);

  const panel = (
    <AnimatePresence>
      {open && (
        <motion.div
          id={panelId}
          role="region"
          aria-label={label}
          ref={panelRef}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          // Once closing, the panel ignores the pointer, so moving back over it cannot revive a half-closed menu.
          exit={reduce ? { opacity: 0, pointerEvents: "none", transition: { duration: 0.12 } } : { opacity: 0, y: -8, scale: 0.99, pointerEvents: "none", transition: { duration: 0.2, ease } }}
          transition={{ duration: reduce ? 0.15 : 0.45, ease }}
          className="fixed inset-x-4 top-[5.25rem] z-[60] mx-auto hidden max-w-[1200px] origin-top rounded-xl bg-paper p-6 text-ink shadow-[0_30px_80px_rgb(4_25_54/.35)] lg:block"
        >
          <div className="grid grid-cols-[17rem_1fr_19rem] gap-6">
            {/* Services: hover or focus previews, click opens the service page. */}
            <ol className="flex flex-col">
              {items.map((item, index) => {
                const selected = index === pick;
                return (
                  <li key={item.title}>
                    <a
                      {...linkProps(link(item.href))}
                      onPointerEnter={() => setPick(index)}
                      onFocus={() => setPick(index)}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors duration-300",
                        selected ? "bg-mist text-ink" : "text-ink/70 hover:text-ink",
                      )}
                    >
                      <span className="w-6 text-xs text-stone tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                      <span className="flex-1 font-semibold">{item.title}</span>
                      <ChevronRight aria-hidden className={cn("size-4 transition-[opacity,translate] duration-300", selected ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0")} />
                    </a>
                  </li>
                );
              })}
            </ol>

            {/* Featured image */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.a
                key={featured.title}
                {...linkProps(link(featured.href))}
                onClick={() => setOpen(false)}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease }}
                className="group relative block min-h-full overflow-hidden rounded-lg bg-mist"
              >
                <Image {...featured.image} alt={featured.image.alt} sizes="520px"
                  className="absolute inset-0 size-full object-contain p-8 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.04]" />
                <span className="absolute top-4 left-4 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium shadow-sm">{copy.featured}</span>
              </motion.a>
            </AnimatePresence>

            {/* Details */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={featured.title}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease }}
                className="flex flex-col py-2"
              >
                <p className="text-2xl leading-snug font-semibold">{featured.title}</p>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/75">{featured.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {featured.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-line px-3 py-1 text-sm text-ink/80">{tag}</li>
                  ))}
                </ul>
                <a {...linkProps(link(featured.href))} onClick={() => setOpen(false)}
                  className="group mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-navy">
                  <span className="border-b border-current pb-0.5">{copy.view}</span>
                  <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer row */}
          <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
            <span className="mr-1 text-sm text-stone">{copy.channels}</span>
            <ul className="flex items-center gap-2">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="grid size-10 place-items-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-gold"
                  >
                    <SocialIcon name={social.label} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
            {/* The way to the services overview now that the trigger only opens the panel: the panel's focal point. */}
            <a
              href={copy.all.href}
              onClick={() => setOpen(false)}
              className="group btn-cotactic ml-auto min-h-13 gap-3 py-2 pr-2 pl-7 text-base shadow-[0_12px_30px_-8px_rgb(254_211_18/.7)]"
            >
              {copy.all.label}
              <span className="grid size-9 place-items-center rounded-full bg-navy text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-45">
                <ArrowUpRight aria-hidden className="size-4" />
              </span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div>
      {/* Click (not hover) opens the panel; the overview page is linked from inside it ("all services"). */}
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "relative flex cursor-pointer items-center gap-1 py-1 text-white after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-gold motion-safe:after:transition-transform motion-safe:after:duration-500 motion-safe:after:ease-[var(--ease-expo)]",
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
