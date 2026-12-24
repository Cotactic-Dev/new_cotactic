import { ArrowLeft, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import type { Img } from "@/content/types";
import { cn } from "@/lib/utils";

type Metric = { value: string; label: string; name: string };

/**
 * SEO page hero: navy gradient (same as /our-services/), heading + sub + CTA on the left; the service mascot on
 * the right with three real case results floating around it (KJL, CTEK, Siamchai — from the cases section).
 */
export function SeoHero({
  back, eyebrow, heading, body, image, cta, metrics,
}: {
  back: { label: string; href: string };
  eyebrow: string;
  heading: string;
  body: string;
  image: Img;
  cta: string;
  metrics: Metric[];
}) {
  const spots = ["-left-4 top-[8%] sm:-left-10", "-right-3 top-[38%] sm:-right-8", "left-[6%] -bottom-4"];
  return (
    <section aria-labelledby="service-title" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#041936_0%,#163E71_100%)] text-white">
      <div aria-hidden className="absolute top-1/3 right-[-10%] -z-10 size-[42rem] rounded-full bg-gold/10 blur-[120px]" />
      <div className="container-page grid items-center gap-14 pt-36 pb-20 lg:grid-cols-12 lg:pt-44 lg:pb-28">
        <div className="lg:col-span-7">
          <Reveal>
            <Link href={back.href} className="mb-8 inline-flex items-center gap-2 text-sm text-fog transition-colors hover:text-gold">
              <ArrowLeft aria-hidden className="size-4" />{back.label}
            </Link>
          </Reveal>
          <Reveal delay={0.05}><p className="eyebrow mb-5">{eyebrow}</p></Reveal>
          <Reveal delay={0.1}>
            <h1 id="service-title" className="max-w-[18ch] font-display text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.15] text-balance">{heading}</h1>
          </Reveal>
          <Reveal delay={0.16}><p className="mt-6 max-w-xl text-lg leading-relaxed text-fog">{body}</p></Reveal>
          <Reveal delay={0.22}>
            <a href="#contact" className="btn-cotactic mt-10">{cta}</a>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-square rounded-[28px] bg-paper p-8 shadow-2xl shadow-black/30">
              <Image {...image} alt={image.alt} sizes="(min-width: 1024px) 28rem, 80vw" priority className="size-full object-contain" />
            </div>
            {metrics.map((m, i) => (
              <div
                key={m.name}
                className={cn(
                  "absolute flex items-center gap-3 rounded-2xl bg-white/95 py-2.5 pr-4 pl-2.5 text-navy shadow-xl shadow-black/25 backdrop-blur motion-safe:animate-[seo-float_7s_ease-in-out_infinite]",
                  spots[i],
                )}
                style={{ animationDelay: `${i * -2.3}s` }}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy text-gold">
                  <TrendingUp aria-hidden className="size-5" />
                </span>
                <span className="leading-tight">
                  <span className="block font-display text-xl tabular-nums">{m.value}</span>
                  <span className="block max-w-40 text-[11px] text-stone">{m.name} · {m.label}</span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
