import { ArrowUpRight, Clock, Phone } from "lucide-react";
import Image from "next/image";
import { Accordion } from "@/components/sections/faq/accordion";
import { Reveal } from "@/components/shared/reveal";
import { WaveRibbon } from "@/components/shared/wave-ribbon";
import { NumberRoll } from "@/components/text-fx/number-roll";
import { semPage, wordpressPage as img } from "@/content/assets";
import { site } from "@/content/site";
import type { WordpressContent } from "@/content/types";
import { cn } from "@/lib/utils";
import { StickyFeatures } from "./sticky-features";
import { GridLines, WpHeading } from "./parts";
import { WpWorks } from "./works";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Card styles from the decorear court page (Cotactic CI, full-bleed bands): a navy stat strip, a gold wave
 * ribbon (WaveRibbon), tilted white service cards, a dark sticky feature list (picture pinned right, swaps with the copy) and numbered cards with the number in the corner.
 */
function Panel({ tone = "light", className, children, ...rest }: React.ComponentProps<"section"> & { tone?: "light" | "dark" | "gold" }) {
  return (
    <section {...rest}>
      <div
        className={cn(
          "relative isolate overflow-clip py-20 lg:py-28",
          tone === "light" && "bg-mist text-ink",
          tone === "dark" && "bg-navy text-white",
          tone === "gold" && "bg-gold text-navy",
          className,
        )}
      >
        {children}
      </div>
    </section>
  );
}

/** Dark rounded CTA bar: live CTA line + phone + contact button. */
function CtaBand({ text, cta, className }: { text: string; cta: string; className?: string }) {
  return (
    <Reveal className={cn("pt-16 sm:pt-20", className)}>
      <div className="group relative isolate rounded-[32px] bg-gold text-navy">
        {/* Decorative outlined brand word, clipped to the card. */}
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden rounded-[32px] [mask-image:linear-gradient(90deg,transparent_25%,black_70%)] max-lg:hidden">
          <span className="absolute -right-6 -bottom-[0.32em] font-display text-[clamp(5rem,13vw,11rem)] leading-none whitespace-nowrap text-transparent uppercase opacity-20 [-webkit-text-stroke:1.5px_var(--navy)]">
            WordPress
          </span>
        </div>
        <div className="grid items-end gap-8 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:gap-12 lg:p-12 lg:pr-[min(30rem,38%)]">
          <div>
            <p className="max-w-[18ch] font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.2] text-balance">{text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#contact" className="btn-ink">{cta}<ArrowUpRight aria-hidden className="size-4" /></a>
              <a href={site.phone.href} className="inline-flex items-center gap-2 rounded-full border border-navy/30 px-5 py-3 font-medium transition-colors hover:border-navy hover:bg-navy hover:text-white">
                <Phone aria-hidden className="size-4" />
                <span className="tabular-nums">{site.phone.display}</span>
              </a>
            </div>
          </div>
        </div>
        {/* Mascot artwork breaking out of the top edge (desktop), tilted like the service cards. */}
        <Image
          src="/images/services/wordpress.webp"
          alt=""
          width={520}
          height={328}
          sizes="(min-width: 1024px) 28rem, 0px"
          className="pointer-events-none absolute right-8 bottom-4 w-[min(30rem,38%)] -rotate-3 drop-shadow-[0_24px_40px_rgb(4_25_54/0.35)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-0 max-lg:hidden"
        />
      </div>
    </Reveal>
  );
}

/** Everything between the hero and the testimonials of /our-services/wordpress-webservice/ (live cotactic.com content). */
export function WordpressSections({ t, cta }: { t: WordpressContent; cta: string }) {
  const marquee = ["WordPress", ...t.badges];
  const stats = [
    { value: `${t.what.stat.value}${t.what.stat.suffix}`, label: t.what.stat.label },
    { value: t.badges.join(" · "), label: "" },
    { value: t.price.value, label: t.price.label },
  ];
  return (
    <>
      {/* As seen on. */}
      <section aria-label={t.press} className="bg-paper py-10 text-ink">
        <div className="container-page flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-12">
          <p className="eyebrow text-stone!">{t.press}</p>
          <ul className="grid grid-cols-2 items-center gap-x-10 gap-y-5 sm:flex sm:gap-12">
            {semPage.press.map((logo) => (
              <li key={logo.src} className="flex justify-center">
                <Image {...logo} alt={logo.alt} sizes="140px" className="h-8 w-auto object-contain mix-blend-multiply grayscale transition-[filter] duration-300 hover:grayscale-0 lg:h-9" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What is WordPress: light panel, copy left, artwork right. */}
      <Panel aria-labelledby="wp-what-title">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <WpHeading id="wp-what-title" heading={t.what.heading} tone="light" />
            {t.what.body.map((p, i) => (
              <Reveal key={p} delay={0.06 * (i + 1)}>
                <p className="mt-5 max-w-[64ch] leading-relaxed text-stone">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <a href={t.what.stat.source.href} target="_blank" rel="noopener" className="group mt-8 inline-flex items-center gap-1 text-sm text-stone underline decoration-1 underline-offset-4 hover:text-navy">
                {t.what.stat.source.label}
                <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div aria-hidden className="absolute inset-[8%] rounded-full bg-white" />
              <Image {...img.what} alt={img.what.alt} sizes="(min-width: 1024px) 28rem, 80vw" className="relative h-auto w-full" />
            </div>
          </Reveal>
        </div>
      </Panel>

      {/* Stat strip: navy with gold brush strokes (values all from the live copy). */}
      <section aria-label={t.what.stat.label} className="relative isolate overflow-clip bg-navy pt-16 pb-4 text-white lg:pt-20">
        <ul className="container-page grid gap-10 text-center sm:grid-cols-3">
          {stats.map((s, i) => (
            <li key={s.value}>
              <Reveal delay={0.06 * i}>
                <p className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-none text-gold">
                  {i === 0 ? <NumberRoll value={t.what.stat.value} suffix={t.what.stat.suffix} suffixClassName="text-gold" /> : s.value}
                </p>
                {s.label && <p className="mx-auto mt-3 max-w-[26ch] text-white/80">{s.label}</p>}
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Gold wave ribbon with the words sliding along it, on navy so stat strip → wave → services read as one dark
          stretch; lg height follows the wave's real extent (~24vw) so the ribbon is never cut at the band edges. */}
      <WaveRibbon words={marquee} separator="●" background="var(--navy)" className="lg:h-[max(229px,22vw)]" />

      {/* Services: tilted cards on a gold panel, then the dark CTA bar. */}
      <Panel tone="dark" aria-labelledby="wp-services-title" className="pt-6! lg:pt-4!">
        <GridLines />
        <div className="container-page">
          <WpHeading id="wp-services-title" heading={t.services.heading} accent />
          <ul className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {t.services.items.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={0.05 * (i % 3)} className="h-full">
                  <article className={cn(
                    "group flex h-full flex-col rounded-[28px] bg-white p-7 text-ink shadow-xl shadow-black/25 transition-[rotate,translate] duration-500 ease-[var(--ease-expo)] hover:-translate-y-1.5 hover:rotate-0",
                    ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-1", "rotate-1"][i % 6],
                  )}>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-xl leading-snug text-navy">{s.title}</h3>
                      <Image {...img.services[i]} alt="" sizes="56px" className="size-14 shrink-0 rounded-2xl" />
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-stone">{s.body}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
          <CtaBand text={t.services.cta} cta={cta} className="mt-6" />
        </div>
      </Panel>

      {/* Qualities: 3×3 grid, first cell = heading card. */}
      <Panel aria-labelledby="wp-good-title">
        <ul className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li className="sm:col-span-2 lg:col-span-1">
            <Reveal className="h-full">
              <div className="relative isolate flex h-full min-h-56 flex-col justify-between overflow-hidden rounded-[28px] bg-navy p-7 text-white">
                        <WpHeading id="wp-good-title" heading={t.good.heading} accent className="[&_h2]:text-[clamp(1.75rem,2.6vw,2.5rem)]" />
              </div>
            </Reveal>
          </li>
          {t.good.items.map((g, i) => (
            <li key={g.title}>
              <Reveal delay={0.04 * (i % 3)} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-[28px] bg-white p-7 transition-[translate] duration-500 ease-[var(--ease-expo)] hover:-translate-y-1">
                  <Image {...img.good[i]} alt="" sizes="48px" className="size-12 rounded-xl transition-transform duration-500 group-hover:scale-110" />
                  <h3 className="mt-6 pr-10 text-lg font-semibold text-ink">{g.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">{g.body}</p>
                  <span aria-hidden className="absolute top-6 right-7 font-display text-sm text-navy/25 tabular-nums">{pad(i + 1)}</span>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Panel>

      {/* Website showcase. */}
      {/* lg+: exactly one viewport tall (min 40rem); the screenshot takes whatever height is left. */}
      <section aria-labelledby="wp-works-title" className="bg-navy-2 py-20 text-white lg:flex lg:h-svh lg:min-h-[40rem] lg:flex-col lg:pt-28 lg:pb-10">
        <div className="container-page lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
          <WpHeading id="wp-works-title" heading={t.works.heading} />
          <div className="mt-10 lg:mt-4 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col"><WpWorks t={t.works} images={img.works} cta={t.works.cta} /></div>
        </div>
      </section>

      {/* Functions: dark tabbed feature panel. */}
      <Panel tone="dark" aria-labelledby="wp-functions-title">
        <div className="container-page">
          <WpHeading id="wp-functions-title" heading={t.functions.heading} accent />
          <div className="mt-12 lg:mt-0">
            <StickyFeatures items={t.functions.items} visuals={img.functionVisuals} icons={img.functions} />
          </div>
        </div>
      </Panel>

      {/* Cotactic, the professionals: gold intro card + artwork panel, then numbered cards (number in the corner). */}
      <Panel aria-labelledby="wp-pro-title">
        <div className="container-page">
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal className="h-full">
              <div className="flex h-full flex-col justify-between rounded-[32px] bg-gold p-8 text-navy sm:p-10">
                <WpHeading id="wp-pro-title" heading={t.pro.heading} body={t.pro.body} tone="light" className="[&_h2]:text-navy [&_p]:text-navy/75 [&_span]:bg-transparent [&_span]:px-0 [&_span]:text-navy" />
                <div><a href="#contact" className="btn-ink mt-10">{t.pro.cta}</a></div>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="h-full">
              <div className="grid h-full place-items-center rounded-[32px] bg-white p-8">
                <Image {...img.pro} alt={img.pro.alt} sizes="(min-width: 1024px) 30rem, 80vw" className="h-auto w-full max-w-md" />
              </div>
            </Reveal>
          </div>
          <ol className="mt-5 grid gap-5 md:grid-cols-3">
            {t.pro.items.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={0.05 * i} className="h-full">
                  <article className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white p-7 pb-20 sm:p-8 sm:pb-24">
                    <h3 className="font-display text-[clamp(1.25rem,2vw,1.625rem)] leading-snug text-navy">{p.title}</h3>
                    <p className="mt-4 leading-relaxed text-stone">{p.body}</p>
                    <span aria-hidden className="absolute right-6 bottom-3 font-display text-[clamp(3.5rem,6vw,5rem)] leading-none text-navy/10 tabular-nums">{pad(i + 1)}</span>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Panel>

      {/* Why clients trust us: four numbered cards in a row (number bottom-right), dark CTA bar under them. */}
      <section aria-labelledby="wp-trust-title" className="bg-paper py-20 text-ink lg:py-28">
        <div className="container-page">
          <WpHeading id="wp-trust-title" heading={t.trust.heading} tone="light" align="center" accent />
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.trust.items.map((r, i) => (
              <li key={r.title}>
                <Reveal delay={0.05 * i} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white p-7 pb-20 transition-[translate] duration-500 ease-[var(--ease-expo)] hover:-translate-y-1">
                    <Image {...img.trust[i]} alt="" sizes="48px" className="size-12 rounded-xl transition-transform duration-500 group-hover:-rotate-6" />
                    <h3 className="mt-6 font-display text-xl leading-snug text-navy">{r.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-stone">{r.body}</p>
                    <span aria-hidden className="absolute right-6 bottom-3 font-display text-6xl leading-none text-gold tabular-nums">{pad(i + 1)}</span>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
          <CtaBand text={t.services.cta} cta={cta} className="mt-8" />
        </div>
      </section>

      {/* Client logos. */}
      <Panel aria-labelledby="wp-clients-title" className="py-12! lg:py-14!">
        <div className="container-page">
          <Reveal><h2 id="wp-clients-title" className="text-center text-lg font-semibold text-stone lg:text-xl">{t.clients.heading}</h2></Reveal>
          <ul className="mx-auto mt-8 grid max-w-4xl grid-cols-3 gap-3 sm:grid-cols-6">
            {img.clients.map((logo) => (
              <li key={logo.src}>
                <span className="grid aspect-square place-items-center rounded-2xl bg-white p-3">
                  <Image {...logo} alt={logo.alt} sizes="110px" className="h-auto w-full object-contain mix-blend-multiply grayscale transition-[filter] duration-300 hover:grayscale-0" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Panel>

      {/* Process: dark panel with brush corners, numbered steps, durations as chips. */}
      <Panel tone="dark" aria-labelledby="wp-process-title">
        <div className="container-page">
          <WpHeading id="wp-process-title" heading={t.process.heading} />
          <ol className="mt-14 grid gap-x-5 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
            {t.process.items.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={0.06 * i} className="flex h-full flex-col">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-sm text-gold tabular-nums">{pad(i + 1)}</span>
                    <span aria-hidden className="h-px flex-1 bg-line-dark" />
                  </div>
                  <article className="group mt-4 flex flex-1 flex-col rounded-[28px] border border-line-dark bg-navy-2 p-6 transition-colors hover:border-gold/60">
                    <Image {...img.steps[i]} alt="" sizes="56px" className="size-14 rounded-2xl" />
                    <h3 className="mt-6 text-xl font-semibold text-white">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-fog">{s.body}</p>
                    <ul className="mt-auto grid gap-2 pt-6">
                      {s.time.map((tm) => (
                        <li key={tm.value + (tm.label ?? "")} className="flex items-start gap-2.5 rounded-2xl bg-gold-soft px-3.5 py-2.5 text-sm leading-snug">
                          <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
                          <span>
                            {tm.label && <span className="block text-white/80">{tm.label}</span>}
                            <span className="text-white">{tm.value}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Panel>

      {/* FAQ: heading + CTA left, accordion right, on a dark panel. */}
      <Panel tone="dark" aria-labelledby="wp-faq-title" className="bg-navy-2!">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <WpHeading id="wp-faq-title" heading={t.faq.heading} accent />
              <Reveal delay={0.1}><a href="#contact" className="btn-cotactic mt-8">{cta}</a></Reveal>
            </div>
          </div>
          <Reveal delay={0.1} className="lg:col-span-7 [&_p]:whitespace-pre-line"><Accordion items={t.faq.items} /></Reveal>
        </div>
      </Panel>
    </>
  );
}
