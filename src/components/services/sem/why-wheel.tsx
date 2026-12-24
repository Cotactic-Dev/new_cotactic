import { ArrowUpRight, LayoutTemplate, Search, Target, UsersRound } from "lucide-react";
import { SeoHeading } from "@/components/services/seo/parts";
import { Reveal } from "@/components/shared/reveal";
import type { SemContent } from "@/content/types";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");
/** One large line icon per item (team, keyword, bidding, landing page), cropped by the card's corner. */
const ICONS = [UsersRound, Search, Target, LayoutTemplate];

/** Grid slots (lg): row 1 = 01, 02, gold CTA; row 2 shifted one column right = 03, 04. */
const SLOTS = ["lg:col-start-1 lg:row-start-1", "lg:col-start-2 lg:row-start-1", "lg:col-start-2 lg:row-start-2", "lg:col-start-3 lg:row-start-2"];

/**
 * "ทำไมต้อง COTACTIC": staggered card grid on a faint blueprint grid. Each card: number + title at the top, body at
 * the bottom left, a large gold line icon cropped by the bottom-right corner (turns/lifts on hover). A gold card closes
 * the first row and links to the contact form. One column below lg.
 */
export function SemWhyWheel({ t, cta }: { t: SemContent["why"]; cta: string }) {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(255 255 255 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="container-page relative py-20 lg:py-28">
        <SeoHeading id="sem-why-title" heading={t.heading} />
        <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:grid-rows-[repeat(2,minmax(17rem,auto))]">
          {t.items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={item.title} delay={i * 0.06} className={SLOTS[i]}>
                <article className="group relative flex h-full min-h-[17rem] flex-col overflow-hidden rounded-[28px] border border-line-dark bg-white/[0.05] p-7 transition-[translate,background-color] duration-500 ease-[var(--ease-expo)] hover:-translate-y-1 hover:bg-white/[0.08] sm:p-8">
                  <span aria-hidden className="font-display text-sm text-gold tabular-nums">{pad(i + 1)}</span>
                  <h3 className="relative z-10 mt-2 max-w-[16ch] text-[clamp(1.5rem,2vw,1.875rem)] leading-tight text-balance text-white">{item.title}</h3>
                  <p className="relative z-10 mt-auto max-w-[56%] pt-8 text-sm leading-relaxed text-pretty text-fog">{item.body}</p>
                  <Icon
                    aria-hidden
                    strokeWidth={1.25}
                    className="absolute -right-8 -bottom-8 size-40 rotate-[-12deg] text-gold/90 drop-shadow-[0_10px_30px_rgba(254,211,18,0.25)] transition-[translate,rotate] duration-700 ease-[var(--ease-expo)] group-hover:-translate-x-2 group-hover:-translate-y-2 group-hover:rotate-0 xl:size-44"
                  />
                </article>
              </Reveal>
            );
          })}
          <Reveal delay={0.12} className="lg:col-start-3 lg:row-start-1">
            <a
              href="#contact"
              className="group flex h-full min-h-[17rem] flex-col justify-between rounded-[28px] bg-gold p-7 text-navy transition-transform duration-500 ease-[var(--ease-expo)] hover:-translate-y-1 sm:p-8"
            >
              <span className="grid size-12 place-items-center rounded-full bg-navy text-gold transition-transform duration-500 ease-[var(--ease-expo)] group-hover:rotate-45">
                <ArrowUpRight aria-hidden className="size-5" />
              </span>
              <span className={cn("max-w-[14ch] font-display text-[clamp(1.5rem,2.2vw,2.125rem)] leading-tight text-balance")}>{cta}</span>
            </a>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
