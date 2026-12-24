import { ArrowUpRight, Clock, Phone } from "lucide-react";
import Image from "next/image";
import { Accordion } from "@/components/sections/faq/accordion";
import { Reveal } from "@/components/shared/reveal";
import { NumberRoll } from "@/components/text-fx/number-roll";
import { semPage, wordpressPage as img } from "@/content/assets";
import { site } from "@/content/site";
import type { WordpressContent } from "@/content/types";
import { cn } from "@/lib/utils";
import { GridLines, WpHeading } from "./parts";
import { WpWorks } from "./works";

const pad = (n: number) => String(n).padStart(2, "0");

/** Dark rounded CTA band (decorear "สนใจทำเว็บไซต์ … กับเรา" card): live CTA line + phone + contact button. */
function CtaBand({ text, cta }: { text: string; cta: string }) {
  return (
    <Reveal className="mt-14">
      <div className="relative isolate flex flex-col gap-6 overflow-hidden rounded-[28px] border border-line-dark bg-navy-2 p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div aria-hidden className="absolute -top-24 -left-16 -z-10 size-72 rounded-full bg-gold/15 blur-[90px]" />
        <p className="max-w-[22ch] text-balance font-display text-[clamp(1.5rem,2.8vw,2.25rem)] leading-[1.3] text-white">{text}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={site.phone.href} className="inline-flex items-center gap-2 text-white transition-colors hover:text-gold">
            <Phone aria-hidden className="size-4" />
            <span className="tabular-nums">{site.phone.display}</span>
          </a>
          <a href="#contact" className="btn-cotactic">{cta}</a>
        </div>
      </div>
    </Reveal>
  );
}

/** Everything between the hero and the testimonials of /our-services/wordpress-webservice/ (live cotactic.com content). */
export function WordpressSections({ t, cta }: { t: WordpressContent; cta: string }) {
  return (
    <>
      {/* As seen on: press logos (colour-on-white → light band). */}
      <section aria-label={t.press} className="bg-mist py-10 text-ink">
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

      {/* What is WordPress: split layout — hairline + copy + rolling stat left, artwork right (decorear "… คืออะไร?"). */}
      <section aria-labelledby="wp-what-title" className="bg-paper py-20 text-ink lg:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <span aria-hidden className="mb-8 block h-px w-full max-w-xl bg-ink/80" />
            <WpHeading id="wp-what-title" heading={t.what.heading} tone="light" />
            {t.what.body.map((p, i) => (
              <Reveal key={p} delay={0.06 * (i + 1)}>
                <p className="mt-5 max-w-[64ch] leading-relaxed text-stone">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <div className="mt-10 inline-flex flex-wrap items-end gap-x-5 gap-y-2 rounded-[24px] border border-line bg-white px-7 py-6">
                <div>
                  <p className="text-sm text-stone">{t.what.stat.prefix}</p>
                  <p className="font-display text-[clamp(3rem,6vw,4.5rem)] leading-none text-navy">
                    <NumberRoll value={t.what.stat.value} suffix={t.what.stat.suffix} suffixClassName="text-navy" />
                  </p>
                </div>
                <div className="pb-1">
                  <p className="font-semibold text-ink">{t.what.stat.label}</p>
                  <a href={t.what.stat.source.href} target="_blank" rel="noopener" className="group mt-1 inline-flex items-center gap-1 text-sm text-stone underline decoration-1 underline-offset-4 hover:text-navy">
                    {t.what.stat.source.label}
                    <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div aria-hidden className="absolute inset-[8%] rounded-full bg-mist" />
              <Image {...img.what} alt={img.what.alt} sizes="(min-width: 1024px) 28rem, 80vw" className="relative h-auto w-full" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services: 6 cards over hairline columns, then the live CTA as a dark band. */}
      <section aria-labelledby="wp-services-title" className="relative isolate bg-navy py-20 text-white lg:py-28">
        <GridLines />
        <div className="container-page">
          <WpHeading id="wp-services-title" heading={t.services.heading} accent />
          <ul className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {t.services.items.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={0.05 * (i % 3)} className="h-full">
                  <article className="group flex h-full flex-col rounded-[24px] border border-line-dark bg-navy-2/80 p-7 transition-[translate,border-color] duration-500 ease-[var(--ease-expo)] hover:-translate-y-1 hover:border-gold/60">
                    <div className="flex items-start justify-between gap-4">
                      <Image {...img.services[i]} alt="" sizes="64px" className="size-16 rounded-2xl transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-105 group-hover:-rotate-3" />
                      <span aria-hidden className="font-display text-sm text-white/25 tabular-nums transition-colors group-hover:text-gold">{pad(i + 1)}</span>
                    </div>
                    <h3 className="mt-7 text-xl font-semibold text-white">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-fog">{s.body}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
          <CtaBand text={t.services.cta} cta={cta} />
        </div>
      </section>

      {/* Qualities: 3×3 grid whose first cell is the heading card (decorear "ปัญหาเหล่านี้คุณเคยเจอไหม?" grid). */}
      <section aria-labelledby="wp-good-title" className="bg-mist py-20 text-ink lg:py-28">
        <ul className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li className="sm:col-span-2 lg:col-span-1">
            <Reveal className="h-full">
              <div className="relative isolate flex h-full min-h-56 flex-col justify-between overflow-hidden rounded-[24px] bg-navy p-7 text-white">
                <div aria-hidden className="absolute -right-16 -bottom-20 -z-10 size-64 rounded-full bg-gold/20 blur-[80px]" />
                <WpHeading id="wp-good-title" heading={t.good.heading} accent className="[&_h2]:text-[clamp(1.75rem,2.6vw,2.5rem)]" />
                <Image {...img.services[0]} alt="" sizes="56px" className="mt-8 size-14 rounded-2xl" />
              </div>
            </Reveal>
          </li>
          {t.good.items.map((g, i) => (
            <li key={g.title}>
              <Reveal delay={0.04 * (i % 3)} className="h-full">
                <article className="group h-full rounded-[24px] border border-line bg-white p-7 transition-[translate] duration-500 ease-[var(--ease-expo)] hover:-translate-y-1">
                  <Image {...img.good[i]} alt="" sizes="48px" className="size-12 rounded-xl transition-transform duration-500 group-hover:scale-110" />
                  <h3 className="mt-6 text-lg font-semibold text-ink">{g.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">{g.body}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Website showcase. */}
      {/* lg+: exactly one viewport tall (min 40rem); the screenshot takes whatever height is left. */}
      <section aria-labelledby="wp-works-title" className="bg-navy-2 py-20 text-white lg:flex lg:h-svh lg:min-h-[40rem] lg:flex-col lg:pt-28 lg:pb-10">
        <div className="container-page lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
          <WpHeading id="wp-works-title" heading={t.works.heading} />
          <div className="mt-10 lg:mt-4 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col"><WpWorks t={t.works} images={img.works} cta={t.works.cta} /></div>
        </div>
      </section>

      {/* Functions: sticky heading + layered cards on a connector line that pile up as you scroll (CSS sticky only,
          decorear Backend/API/Frontend stack). */}
      <section aria-labelledby="wp-functions-title" className="bg-paper py-20 text-ink lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <WpHeading id="wp-functions-title" heading={t.functions.heading} tone="light" accent />
            </div>
          </div>
          <div className="relative lg:col-span-7">
            <span aria-hidden className="absolute top-6 bottom-6 left-1/2 w-px bg-line" />
            <ol className="relative grid gap-6 lg:gap-10">
            {t.functions.items.map((f, i) => {
              const tone = ["bg-gold text-ink", "bg-navy text-white", "bg-white text-ink border border-line", "bg-navy-2 text-white"][i % 4];
              const sub = i % 4 === 0 ? "text-ink/75" : i % 4 === 2 ? "text-stone" : "text-fog";
              return (
                <li key={f.title} className="lg:motion-safe:sticky" style={{ top: `calc(8rem + ${i * 1.25}rem)` }}>
                  <Reveal>
                    <article className={cn("relative flex flex-col gap-5 rounded-[24px] p-7 shadow-xl sm:flex-row shadow-navy/10 sm:p-8", tone)}>
                      <Image {...img.functions[i]} alt="" sizes="56px" className="size-14 shrink-0 rounded-2xl" />
                      <div>
                        <h3 className="font-display text-[clamp(1.25rem,2vw,1.625rem)] leading-snug">{f.title}</h3>
                        <p className={cn("mt-3 leading-relaxed", sub)}>{f.body}</p>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
            </ol>
          </div>
        </div>
      </section>

      {/* Cotactic, the professionals: sticky intro + artwork left, numbered cards right. */}
      <section aria-labelledby="wp-pro-title" className="relative isolate bg-navy py-20 text-white lg:py-28">
        <GridLines />
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <WpHeading id="wp-pro-title" heading={t.pro.heading} body={t.pro.body} accent />
              <Reveal delay={0.12}><a href="#contact" className="btn-cotactic mt-8">{t.pro.cta}</a></Reveal>
              <Reveal delay={0.16}>
                <Image {...img.pro} alt={img.pro.alt} sizes="(min-width: 1024px) 26rem, 80vw" className="mt-10 h-auto w-full max-w-sm" />
              </Reveal>
            </div>
          </div>
          <ol className="grid content-start gap-5 lg:col-span-7">
            {t.pro.items.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={0.05 * i}>
                  <article className="group relative isolate overflow-hidden rounded-[28px] border border-line-dark bg-navy-2 p-7 sm:p-10">
                    <div aria-hidden className="absolute -top-20 -left-10 -z-10 size-56 rounded-full bg-gold/10 blur-[70px] opacity-60 transition-opacity duration-700 group-hover:opacity-100" />
                    <span className="block font-display text-[clamp(3rem,6vw,4.75rem)] leading-none text-gold tabular-nums">{pad(i + 1)}</span>
                    <h3 className="mt-6 font-display text-[clamp(1.375rem,2.4vw,2rem)] leading-snug text-white">{p.title}</h3>
                    <p className="mt-4 leading-relaxed text-fog">{p.body}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why clients trust us: centred heading + hairline rows (icon + big title | body), decorear "ทำไมต้องเลือก" list. */}
      <section aria-labelledby="wp-trust-title" className="bg-paper py-20 text-ink lg:py-28">
        <div className="container-page">
          <WpHeading id="wp-trust-title" heading={t.trust.heading} tone="light" align="center" accent />
          <ol className="mx-auto mt-14 max-w-5xl border-t border-line">
            {t.trust.items.map((r, i) => (
              <li key={r.title} className="border-b border-line">
                <Reveal delay={0.04 * i}>
                  <article className="group grid gap-4 py-8 md:grid-cols-12 md:items-center md:gap-8">
                    <div className="flex items-center gap-5 md:col-span-6">
                      <Image {...img.trust[i]} alt="" sizes="48px" className="size-12 shrink-0 rounded-xl transition-transform duration-500 group-hover:-rotate-6" />
                      <h3 className="font-display text-[clamp(1.25rem,2.2vw,1.75rem)] leading-snug text-ink">{r.title}</h3>
                    </div>
                    <p className="leading-relaxed text-stone md:col-span-6">{r.body}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Client logos (colour-on-white → light band). */}
      <section aria-labelledby="wp-clients-title" className="bg-mist py-14 text-ink lg:py-16">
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
      </section>

      {/* Process: numbered hairline timeline (decorear "01 ———" steps), durations as chips. */}
      <section aria-labelledby="wp-process-title" className="bg-navy py-20 text-white lg:py-28">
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
                  <article className="group mt-4 flex flex-1 flex-col rounded-[24px] border border-line-dark bg-navy-2 p-6 transition-colors hover:border-gold/60">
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
      </section>

      {/* FAQ (answers keep their live line breaks: steps list, plan tiers). */}
      <section aria-labelledby="wp-faq-title" className="bg-navy-2 py-20 text-white lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32"><WpHeading id="wp-faq-title" heading={t.faq.heading} accent /></div>
          </div>
          <Reveal delay={0.1} className="lg:col-span-7 [&_p]:whitespace-pre-line"><Accordion items={t.faq.items} /></Reveal>
        </div>
      </section>
    </>
  );
}
