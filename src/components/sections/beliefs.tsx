import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { OutlineFill } from "@/components/text-fx/outline-fill";
import type { SectionProps } from "@/content/types";
import { Reveal } from "@/components/shared/reveal";

export function Beliefs({ t, locale }: SectionProps<"beliefs">) {
  return (
    <Section id="why" aria-labelledby="why-title" className="bg-paper py-18 text-ink lg:py-32">
      <div className="@container">
        <OutlineFill
          lines={t.statement}
          className={locale === "th"
            ? "text-[min(13cqw,clamp(3rem,9vw,8.5rem))] leading-[1.2]"
            : "text-[min(10cqw,clamp(3rem,9vw,8.5rem))] leading-[0.95] uppercase"}
        />
      </div>
      <SectionHeading
        id="why-title"
        tone="light"
        eyebrow={t.eyebrow}
        heading={t.heading}
        className="mt-20 lg:mt-32 [&_h2]:max-w-[32ch] [&_h2]:text-[clamp(1.75rem,2.6vw,2.5rem)]"
      />
      <ol className="mt-10 divide-y divide-line border-y border-line lg:mt-14 lg:grid lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {t.items.map(({ title, body }, i) => (
          <li key={title} className="py-8 lg:px-8 lg:py-12 lg:first:pl-0 lg:last:pr-0">
            <Reveal delay={i * 0.1}>
            <span aria-hidden className="font-display text-lg text-stone tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-2xl lg:mt-10 lg:text-[1.75rem]">{title}</h3>
            <p className="mt-2 text-stone">{body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
      <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-6">
        <p className="font-display text-[clamp(2rem,3.8vw,3.75rem)] leading-[1.25] text-balance">
          {t.closingHeading}
        </p>
        </Reveal>
        <Reveal delay={0.12} className="lg:col-span-5 lg:col-start-8">
        <p className="max-w-[60ch] text-stone lg:text-[1.0625rem]">
          {t.closingBody}
        </p>
        </Reveal>
      </div>
    </Section>
  );
}
