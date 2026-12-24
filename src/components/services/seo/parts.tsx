import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/shared/reveal";
import { LetterDodge } from "@/components/text-fx/letter-dodge";
import { cn } from "@/lib/utils";

/** The section's single <h2> (+ optional lead paragraph). `tone` = the band it sits on. */
export function SeoHeading({
  id, heading, body, tone = "dark", align = "left", className, children,
}: {
  id: string;
  heading: string;
  body?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", className)}>
      <Reveal>
        <h2
          id={id}
          className={cn(
            "max-w-[24ch] text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.25] text-balance",
            align === "center" && "mx-auto",
            tone === "dark" ? "text-white" : "text-ink",
          )}
        >
          <LetterDodge text={heading} />
        </h2>
      </Reveal>
      {body && (
        <Reveal delay={0.08}>
          <p className={cn("mt-5 max-w-[68ch] leading-relaxed", align === "center" && "mx-auto", tone === "dark" ? "text-fog" : "text-stone")}>{body}</p>
        </Reveal>
      )}
      {children}
    </div>
  );
}

/** Related-article link under a card (opens the article on cotactic.com). */
export function ArticleLink({ label, href, tone = "dark" }: { label: string; href: string; tone?: "dark" | "light" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={cn(
        "group/link mt-5 inline-flex items-start gap-1.5 text-sm leading-snug underline decoration-1 underline-offset-4 transition-colors",
        tone === "dark" ? "text-gold decoration-gold/40 hover:decoration-gold" : "text-navy decoration-navy/30 hover:decoration-navy",
      )}
    >
      <span>{label}</span>
      <ArrowUpRight aria-hidden className="mt-0.5 size-4 shrink-0 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
    </a>
  );
}
