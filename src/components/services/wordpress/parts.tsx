import type { ReactNode } from "react";
import { Reveal } from "@/components/shared/reveal";
import { LetterDodge } from "@/components/text-fx/letter-dodge";
import { cn } from "@/lib/utils";

/**
 * The section's single <h2>, in two tones: `lead` bright, `tail` muted (dark band: fog on navy, or gold with
 * `accent`; light band: stone, or a gold marker with `accent`). Same scale as the SEO page's SeoHeading.
 */
export function WpHeading({
  id, heading, body, tone = "dark", align = "left", accent = false, className, children,
}: {
  id: string;
  heading: string | [string, string];
  body?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  accent?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const [lead, tail] = typeof heading === "string" ? [heading, ""] : heading;
  const tailClass = tone === "dark"
    ? accent ? "text-gold" : "text-fog"
    : accent ? "bg-gold px-2 text-ink [box-decoration-break:clone]" : "text-stone";
  return (
    <div className={cn(align === "center" && "mx-auto text-center", className)}>
      <Reveal>
        <h2
          id={id}
          className={cn(
            "max-w-[26ch] text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.3] text-balance",
            align === "center" && "mx-auto",
            tone === "dark" ? "text-white" : "text-ink",
          )}
        >
          <LetterDodge text={lead} />
          {tail && (
            <>
              {" "}
              <span className={cn("inline", tailClass)}>{tail}</span>
            </>
          )}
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

/** Decorative vertical hairlines behind a dark band (12-col rhythm of the container). */
export function GridLines() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="container-page grid h-full grid-cols-4 lg:grid-cols-6">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={cn("border-l border-white/[0.05]", i >= 4 && "hidden lg:block", i === 0 && "border-l-0")} />
        ))}
      </div>
    </div>
  );
}
