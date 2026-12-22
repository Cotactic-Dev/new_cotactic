"use client";

import { ArrowUpRight, MessageCircle, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SocialIcon } from "@/components/shared/social-icon";
import { site } from "@/content/site";
import type { SectionProps } from "@/content/types";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Floating contact (shows after the first screen, hides over #contact). Trigger: gold pill with a
 * pulsing ring and a chat icon that nudges every few seconds; label shows from sm. Open: a navy card
 * springs out of the corner with LINE and phone rows staggering in.
 */
export function ContactMenu({ t, locale }: SectionProps<"floating">) {
  const reduce = usePrefersReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    const ruler = viewport.current;
    if (!contact || !ruler) return;

    let threshold = ruler.offsetHeight;
    let inContact = true;
    let shown = false;
    function update() {
      const next = window.scrollY > threshold && !inContact;
      if (shown === next) return;
      shown = next;
      setVisible(next);
      if (!next) setOpen(false);
    }
    const resize = new ResizeObserver(([entry]) => {
      threshold = entry.contentRect.height;
      update();
    });
    const observer = new IntersectionObserver(([entry]) => {
      inContact = entry.isIntersecting;
      update();
    });
    resize.observe(ruler);
    observer.observe(contact);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function outside(event: Event) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const channels = [
    { key: "line", href: site.line.href, label: t.line, value: site.line.display, icon: <SocialIcon name="LINE" className="size-5" />, tone: "bg-[#06C755] text-white" },
    { key: "phone", href: site.phone.href, label: t.phone, value: site.phone.display, icon: <Phone aria-hidden className="size-5" />, tone: "bg-gold text-ink" },
  ];

  return (
    <>
      <div ref={viewport} aria-hidden className="invisible fixed top-0 h-svh w-0" />
      <div
        ref={root}
        lang={locale}
        inert={!visible}
        className={cn(
          "fixed right-5 bottom-5 z-40 flex flex-col-reverse items-end gap-3 lg:right-10 lg:bottom-8",
          "motion-safe:transition-[translate,opacity] motion-safe:duration-350 motion-safe:ease-[var(--ease-expo)]",
          !visible && "pointer-events-none opacity-0 motion-safe:translate-y-4",
        )}
      >
        <button
          ref={trigger}
          type="button"
          aria-expanded={open}
          aria-label={t.label}
          onClick={() => setOpen(!open)}
          className="relative isolate flex h-14 cursor-pointer items-center gap-2.5 rounded-full bg-[linear-gradient(90deg,#FED312_0%,#FFB010_100%)] px-1.5 text-ink shadow-[0_14px_30px_-10px_rgb(254_211_18/.7)] transition-transform duration-300 hover:-translate-y-0.5 sm:pl-5"
        >
          {/* Pulsing ring while closed. */}
          {!open && !reduce && <span aria-hidden className="absolute inset-0 -z-10 animate-ping rounded-full bg-gold/35 [animation-duration:2.4s]" />}
          <span className="hidden text-[0.9375rem] font-semibold sm:inline">{t.label}</span>
          {/* Outer span nudges the icon every few seconds while closed; inner swap spins chat ↔ X. */}
          <motion.span
            className="grid size-11 place-items-center rounded-full bg-navy text-gold"
            animate={open || reduce ? { rotate: 0 } : { rotate: [0, -14, 12, -8, 0] }}
            transition={open || reduce ? { duration: 0.2 } : { duration: 0.9, repeat: Infinity, repeatDelay: 3.5 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "chat"}
                initial={reduce ? false : { rotate: -90, scale: 0.4, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { rotate: 90, scale: 0.4, opacity: 0 }}
                transition={{ duration: 0.22, ease }}
                className="grid place-items-center"
              >
                {open ? <X aria-hidden className="size-5" /> : <MessageCircle aria-hidden className="size-5" />}
              </motion.span>
            </AnimatePresence>
          </motion.span>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              key="panel"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 12 }}
              transition={reduce ? { duration: 0.15 } : { type: "spring", stiffness: 420, damping: 30 }}
              style={{ transformOrigin: "100% 100%" }}
              className="relative w-[min(19rem,calc(100vw-2.5rem))] overflow-hidden rounded-xl bg-navy p-4 text-white shadow-[0_30px_60px_-20px_rgb(4_25_54/.6),0_0_0_1px_rgb(255_255_255/.08)]"
            >
              <div aria-hidden className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-[radial-gradient(closest-side,rgb(254_211_18/.35),transparent)]" />
              <p className="relative px-1 pb-3 text-sm font-semibold">{t.title}</p>
              <ul className="relative grid gap-2" onClick={() => setOpen(false)}>
                {channels.map((c, i) => (
                  <motion.li
                    key={c.key}
                    initial={reduce ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.07, duration: 0.45, ease }}
                  >
                    <a
                      href={c.href}
                      {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group/row flex items-center gap-3 rounded-lg bg-white/5 p-2.5 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:ring-gold/60"
                    >
                      <span className={cn("grid size-10 shrink-0 place-items-center rounded-lg", c.tone)}>{c.icon}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-fog">{c.label}</span>
                        <span className="block truncate font-semibold tabular-nums">{c.value}</span>
                      </span>
                      <ArrowUpRight aria-hidden className="size-4 text-fog transition-transform group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 group-hover/row:text-gold" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
