import type { SemContent } from "@/content/types";
import { SemWhyWheel } from "./why-wheel";

/** STUB (ticket SEM-PAGE): SEM page hero. Replace the body; keep the export and props. */
export function SemHero(props: {
  back: { label: string; href: string };
  eyebrow: string;
  heading: string;
  body: string;
  formats: string[];
  cta: string;
}) {
  return (
    <section aria-labelledby="service-title" className="pt-40 text-white">
      <h1 id="service-title">{props.heading}</h1>
    </section>
  );
}

/** STUB (ticket SEM-PAGE): every band between the hero and the testimonials. Keep the export and props. */
export function SemSections({ t, seoHref }: { t: SemContent; seoHref: string }) {
  return (
    <div className="bg-paper text-ink">
      <SemWhyWheel t={t.why} counter={t.wheel.counter} />
      <a href={seoHref}>{t.seo.text}</a>
    </div>
  );
}
