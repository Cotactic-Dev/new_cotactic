import Image from "next/image";
import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import { LetterDodge } from "@/components/text-fx/letter-dodge";
import type { SectionProps } from "@/content/types";
import { Reveal } from "@/components/shared/reveal";

export function Insights({ t, locale }: SectionProps<"insights">) {
  return (
    <Section id="insights" aria-labelledby="insights-title" className="bg-navy-2">
      <Reveal><p className="eyebrow mb-4">{t.eyebrow}</p></Reveal>
      <Reveal delay={0.08}>
      <h2 id="insights-title" className="text-[clamp(1.875rem,3.4vw,3.25rem)] text-white">
        <LetterDodge text={t.heading} />
      </h2>
      </Reveal>
      <Reveal delay={0.16}><p className="mt-4 max-w-[60ch] text-fog">{t.sub}</p></Reveal>
      <div className="mt-10 flex gap-6 max-lg:-mx-5 max-lg:snap-x max-lg:snap-mandatory max-lg:scroll-px-5 max-lg:overflow-x-auto max-lg:px-5 max-lg:py-2 lg:grid lg:grid-cols-3">
        {t.posts.map(({ title, image, href, date, readTime, category }, i) => (
          <article key={title} className="min-w-0 max-lg:w-[82vw] max-lg:shrink-0 max-lg:snap-start">
            <Reveal delay={i * 0.12} className="h-full">
            <a
              href={href}
              {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })}
              className="group block h-full rounded-lg"
            >
              <div className="overflow-hidden rounded-lg">
                <Image
                  {...image}
                  alt={image.alt}
                  sizes="(min-width: 1320px) 398px, (min-width: 1024px) 31vw, 82vw"
                  className="h-auto w-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-expo)] motion-safe:group-hover:scale-[1.04]"
                />
              </div>
              <p className="eyebrow mt-6">
                {date} · <span className={locale === "th" ? "tracking-normal" : undefined}>{readTime}</span>
              </p>
              <h3 className="mt-3 line-clamp-2 text-2xl text-white xl:text-[1.75rem]">{title}</h3>
              <span className="mt-5 inline-block rounded-full border border-line-dark px-3 py-1 text-sm text-white/85">
                {category}
              </span>
            </a>
            </Reveal>
          </article>
        ))}
      </div>
      <ButtonLink href={t.more.href} variant="ghost" className="mt-10">{t.more.label}</ButtonLink>
    </Section>
  );
}
