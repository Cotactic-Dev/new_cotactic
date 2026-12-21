import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import type { Img } from "@/content/types";

/** Service page hero: back link, service name, page heading and the service mascot. */
export function ServiceHero({
  back, eyebrow, heading, body, image, cta,
}: {
  back: { label: string; href: string };
  eyebrow: string;
  heading: string;
  body: string;
  image: Img;
  cta: string;
}) {
  return (
    <section aria-labelledby="service-title" className="relative isolate overflow-hidden bg-navy text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.05)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_at_30%_40%,#000_10%,transparent_65%)]" />
      <div className="container-page grid items-center gap-10 pt-36 pb-20 lg:grid-cols-12 lg:pt-44 lg:pb-28">
        <div className="lg:col-span-7">
          <Reveal>
            <Link href={back.href} className="mb-8 inline-flex items-center gap-2 text-sm text-fog transition-colors hover:text-gold">
              <ArrowLeft aria-hidden className="size-4" />{back.label}
            </Link>
          </Reveal>
          <Reveal delay={0.05}><p className="eyebrow mb-5">{eyebrow}</p></Reveal>
          <Reveal delay={0.1}>
            <h1 id="service-title" className="font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.08] text-balance uppercase">{heading}</h1>
          </Reveal>
          <Reveal delay={0.16}><p className="mt-6 max-w-xl text-lg leading-relaxed text-fog">{body}</p></Reveal>
          <Reveal delay={0.22}>
            <a href="#contact" className="btn-cotactic mt-10">{cta}</a>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="lg:col-span-5">
          <div className="relative mx-auto aspect-square w-full max-w-md rounded-xl bg-paper p-8">
            <Image {...image} alt={image.alt} sizes="(min-width: 1024px) 28rem, 80vw" priority className="size-full object-contain" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Placeholder outline: one empty block per section the finished page will have. */
export function ServiceOutline({ label, placeholder, sections }: { label: string; placeholder: string; sections: string[] }) {
  return (
    <section aria-label={label} className="bg-paper py-20 text-ink lg:py-28">
      <div className="container-page">
        <p className="eyebrow mb-8 text-stone">{label}</p>
        <ol className="grid gap-4">
          {sections.map((title, i) => (
            <li key={title} className="flex min-h-40 flex-col justify-between gap-6 rounded-xl border border-dashed border-stone/40 p-6 sm:flex-row sm:items-start lg:min-h-56 lg:p-8">
              <div className="flex gap-5">
                <span className="font-display text-sm text-stone tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="max-w-2xl text-xl leading-snug font-semibold lg:text-2xl">{title}</h2>
              </div>
              <span className="shrink-0 self-start rounded-full bg-mist px-3 py-1 text-xs text-stone">{placeholder}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
