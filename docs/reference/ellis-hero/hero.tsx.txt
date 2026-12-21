import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { hero } from "@/content/home";
import { HeroScene } from "./hero/hero-scene";

export function Hero() {
  const titleId = `${hero.id}-title`;
  const titleLines = hero.h1.split(/(?<=,) /);

  return (
    <section id={hero.id} aria-labelledby={titleId} className="bg-ink text-paper">
      <HeroScene
        caption={hero.sub}
        photo={
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            width={hero.image.width}
            height={hero.image.height}
            preload
            sizes="100vw"
            className="absolute inset-0 h-full w-full object-cover object-[50%_35%]"
          />
        }
      >
        <p className="eyebrow mb-5 text-paper">{hero.kicker}</p>
        <h1 id={titleId} className="font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.01em] text-paper">
          {titleLines.map((line) => (
            <span key={line} className="block">{line}{" "}</span>
          ))}
        </h1>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper sm:max-w-none sm:text-base">{hero.sub}</p>
        <a
          href={hero.cta.href}
          className="group mt-7 inline-flex min-h-12 items-center gap-5 rounded-full bg-paper px-6 text-sm font-semibold text-ink hover:bg-light-green hover:text-deep-blue focus-visible:outline-offset-4 focus-visible:outline-paper"
        >
          {hero.cta.label}
          <ArrowRight aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
        </a>
      </HeroScene>
    </section>
  );
}
