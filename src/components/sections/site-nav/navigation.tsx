"use client";

import { Menu, X } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Home } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { OPEN_MENU_EVENT } from "./tab-bar";

export function NavHeader({ children }: { children: ReactNode }) {
  const header = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const node = header.current;
    if (!node) return;
    node.toggleAttribute("data-away", y > 80 && y > (scrollY.getPrevious() ?? y));
  });

  return (
    <header
      ref={header}
      className="fixed inset-x-2 top-3 z-50 mx-auto max-w-[1200px] overflow-hidden rounded-full text-white shadow-[0_10px_40px_rgb(0_0_0/.22),0_2px_8px_rgb(0_0_0/.12)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:data-away:-translate-y-[calc(100%+2rem)] focus-within:translate-y-0! has-open:translate-y-0! md:inset-x-4"
    >
      {/* Liquid glass (Apple-style): light tint + heavy blur/saturation, specular rim lit top-left, soft sheen. No border. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-full bg-[linear-gradient(180deg,rgb(255_255_255/.12),rgb(255_255_255/.02)),linear-gradient(rgb(4_25_54/.38),rgb(4_25_54/.38))] backdrop-blur-[22px] backdrop-saturate-[1.8] backdrop-brightness-[.7]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_1px_1px_0_rgb(255_255_255/.45),inset_-1px_-1px_0_rgb(255_255_255/.12),inset_0_0_14px_rgb(255_255_255/.08)]" />
      <div className="relative flex items-center justify-between px-4 py-2.5 md:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {children}
      </div>
    </header>
  );
}

export function MobileMenu({ t, children }: { t: Home["nav"]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const reduce = usePrefersReducedMotion();

  // Opened by the bottom tab bar's "more" tab.
  useEffect(() => {
    const show = () => {
      dialog.current?.showModal();
      setOpen(true);
    };
    window.addEventListener(OPEN_MENU_EVENT, show);
    return () => window.removeEventListener(OPEN_MENU_EVENT, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => dialog.current?.close();
    desktop.addEventListener("change", close);
    return () => {
      desktop.removeEventListener("change", close);
      root.style.overflow = previous;
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-label={t.menuLabel}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className="hidden"
      >
        <Menu aria-hidden />
      </button>
      <dialog
        id="mobile-menu"
        ref={dialog}
        aria-label={t.menuLabel}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(20rem,86vw)] max-w-none overflow-y-auto overscroll-contain bg-navy/95 pb-[env(safe-area-inset-bottom)] text-white shadow-[inset_1px_0_0_rgb(255_255_255/.15),-20px_0_60px_rgb(0_0_0/.35)] backdrop-blur-[22px] backdrop:bg-black/50 open:motion-safe:animate-[drawer-in_.35s_cubic-bezier(.16,1,.3,1)]"
        onClose={() => {
          setOpen(false);
          button.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) dialog.current?.close();
        }}
      >
        <div className="flex flex-col gap-4 px-5 pt-4 pb-7 md:px-7">
          <div className="flex justify-end">
            <button
              type="button"
              aria-label={t.closeLabel}
              className="grid size-11 place-items-center rounded-full bg-white/10 shadow-[inset_1px_1px_0_rgb(255_255_255/.35)]"
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden />
            </button>
          </div>
          <nav className="flex flex-col font-display text-3xl">
            {open && t.links.map(({ href, label }, index) => (
              <motion.a
                key={href}
                href={href}
                initial={reduce ? false : { y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.05, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="border-b border-line-dark py-3 leading-snug motion-reduce:transform-none! motion-reduce:opacity-100!"
              >
                {label}
              </motion.a>
            ))}
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-4">{children}</div>
        </div>
      </dialog>
    </div>
  );
}
