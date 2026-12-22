"use client";

import { SiFacebook, SiLine, SiX } from "@icons-pack/react-simple-icons";
import { Check, Link2 } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Gold reading-progress bar pinned to the top of the viewport. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-gold" />;
}

/** Sticky table of contents; highlights the section currently being read. */
export function Toc({ items, label }: { items: { id: string; text: string }[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const headings = items.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;
  return (
    <nav aria-label={label}>
      <p className="eyebrow mb-4 text-stone">{label}</p>
      <ol className="space-y-1 border-l border-line">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={cn(
                "-ml-px block border-l-2 py-1.5 pl-4 text-sm leading-snug transition-colors duration-300",
                active === item.id ? "border-gold font-medium text-ink" : "border-transparent text-stone hover:text-ink",
              )}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Share to LINE / Facebook / X, or copy the link. */
export function Share({ label, copyLabel, copiedLabel, title }: { label: string; copyLabel: string; copiedLabel: string; title: string }) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the page URL only exists in the browser
  useEffect(() => setUrl(window.location.href), []);
  const u = encodeURIComponent(url);
  const links = [
    { name: "LINE", Icon: SiLine, href: `https://social-plugins.line.me/lineit/share?url=${u}` },
    { name: "Facebook", Icon: SiFacebook, href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { name: "X", Icon: SiX, href: `https://x.com/intent/post?url=${u}&text=${encodeURIComponent(title)}` },
  ];
  const btn = "grid size-10 place-items-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-gold";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm text-stone">{label}</span>
      {links.map(({ name, Icon, href }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className={btn}>
          <Icon aria-hidden className="size-4" />
        </a>
      ))}
      <button
        type="button"
        aria-label={copied ? copiedLabel : copyLabel}
        onClick={async () => {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        }}
        className={btn}
      >
        {copied ? <Check aria-hidden className="size-4" /> : <Link2 aria-hidden className="size-4" />}
      </button>
    </div>
  );
}

const BANNER = 276; // the Google Web Designer banner is authored at 276×276

/**
 * The live site's animated consult banner (Cotactic's own Google Web Designer export, copied to
 * public/banners/consult), scaled to the column width. The iframe ignores pointer events so the
 * whole square clicks through to the lead-generation page, as on cotactic.com.
 */
export function ConsultBanner({ href, label }: { href: string; label: string }) {
  const box = useRef<HTMLAnchorElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / BANNER));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <a ref={box} href={href} target="_blank" rel="noopener" aria-label={label}
      className="relative mx-auto block aspect-square w-full max-w-[22rem] overflow-hidden rounded-[10px] transition-transform duration-500 ease-[var(--ease-expo)] hover:-translate-y-1">
      <iframe
        src="/banners/consult/index.html"
        title={label}
        tabIndex={-1}
        aria-hidden
        loading="lazy"
        width={BANNER}
        height={BANNER}
        scrolling="no"
        style={{ transform: `scale(${scale})` }}
        className="pointer-events-none absolute top-0 left-0 origin-top-left border-0"
      />
    </a>
  );
}
