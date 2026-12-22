import Image from "next/image";
import type { SectionProps } from "@/content/types";
import { graphemes } from "@/lib/split-text";
import styles from "./services.module.css";

type Services = SectionProps<"platforms">["t"]["services"];

import { linkProps as serviceLink } from "@/lib/links";

export { serviceLink };

export function ServicePanel({ services }: { services: Services }) {
  const { title, tags } = services[0];
  const specs = [
    ["Services", services.length],
    ["Channels", tags[0]],
    ["Focus", tags[1]],
    ["Report", "✓"],
  ];

  return (
    <div className={`${styles.panel} group relative mx-auto grid aspect-4/3 grid-cols-1 grid-rows-[auto_minmax(0,1fr)] w-full max-w-[40rem] overflow-hidden rounded-xl text-ink shadow-[inset_0_0_0_1px_var(--line-dark)] lg:shadow-[0_40px_80px_-30px_rgb(4_25_54/.35),0_12px_24px_-12px_rgb(4_25_54/.12),0_0_0_1px_rgb(4_25_54/.06)]`}>
      <div className="relative z-10 mx-auto mt-[4cqw] w-[90%] rounded-lg bg-white p-[3cqw] shadow-xl shadow-navy/15 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-1">
        <div className="flex items-center gap-[2.5cqw]">
          <span aria-hidden className="grid size-[10cqw] shrink-0 place-items-center rounded-full bg-gold font-display text-[5cqw] text-navy">
            {graphemes(title)[0]}
          </span>
          <div>
            <p className="text-[clamp(1rem,4cqw,1.5rem)] leading-snug font-semibold">{title}</p>
            <p className="text-[clamp(0.75rem,2.7cqw,1rem)] leading-snug text-stone">{tags.join(" · ")}</p>
          </div>
        </div>
        <dl className="mt-[2.5cqw] grid grid-cols-[1fr_auto_1fr_1fr] divide-x divide-line border-t border-line pt-[2.5cqw] text-center leading-snug">
          {specs.map(([label, value]) => (
            <div key={label} className="px-[1cqw]">
              <dt lang="en" className="text-[clamp(0.6875rem,2.5cqw,0.875rem)] text-stone">{label}</dt>
              <dd className="text-[clamp(0.75rem,3cqw,1rem)] font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Three equal runs keep both edges filled. The text list provides keyboard access. */}
      <div aria-hidden className={`${styles.strip} relative my-[3cqw] flex w-max min-h-0`}>
        {[0, 1, 2].map((run) => (
          <div key={run} className="flex gap-[3cqw] pr-[3cqw]">
            {services.map(({ title, tags, image, href }) => (
              <a key={title} {...serviceLink(href)} tabIndex={-1} className="flex w-[52cqw] flex-col rounded-md bg-white p-[1.5cqw] shadow-lg shadow-navy/15">
                <Image
                  {...image}
                  alt={image.alt}
                  sizes="(min-width: 1024px) 288px, (min-width: 680px) 314px, 49vw"
                  className="min-h-0 w-full flex-1 rounded-lg bg-mist object-contain p-[1cqw]"
                />
                <div className="flex items-start justify-between gap-1 px-1 pt-[1.5cqw] text-[clamp(0.6875rem,2.4cqw,0.875rem)] leading-snug">
                  <span className="font-semibold">{title}</span>
                  <span className="shrink-0 text-stone">{tags[0]}</span>
                </div>
              </a>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
