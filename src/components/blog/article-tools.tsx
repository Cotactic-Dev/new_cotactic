"use client";

import { SiFacebook, SiLine, SiX } from "@icons-pack/react-simple-icons";
import { Check, Link2 } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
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
