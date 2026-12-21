"use client";

import { MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/shared/button-link";
import { site } from "@/content/site";
import type { SectionProps } from "@/content/types";
import { cn } from "@/lib/utils";

export function ContactMenu({ t, locale }: SectionProps<"floating">) {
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
          className="grid size-14 cursor-pointer place-items-center rounded-full bg-gold text-ink hover:bg-white"
        >
          {open ? <X aria-hidden /> : <MessageCircle aria-hidden />}
        </button>
        {open && (
          <div className="flex flex-col items-end gap-2" onClick={() => setOpen(false)}>
            <ButtonLink href={site.phone.href}>{t.phone}</ButtonLink>
            <ButtonLink href={site.line.href}>{t.line}</ButtonLink>
          </div>
        )}
      </div>
    </>
  );
}
