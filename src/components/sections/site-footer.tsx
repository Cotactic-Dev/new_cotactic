import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import type { Link, SectionProps } from "@/content/types";

function FooterLink({ href, label }: Link) {
  return (
    <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })}
      className="inline-block py-1 text-fog transition-colors duration-300 hover:text-gold">
      {label}
    </a>
  );
}

function Column({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <div className="lg:text-right">
      <p className="font-sans text-base font-semibold text-white">{heading}</p>
      <div className="mt-4 space-y-2">{children}</div>
    </div>
  );
}

/**
 * Dark sign-off footer: stage-light beams from the top, two-line headline + LINE CTA left,
 * right-aligned link columns, centred copyright, and a giant cropped COTACTIC wordmark
 * in a silver gradient with a gold glow rising from the right.
 */
export function SiteFooter({ t, locale }: SectionProps<"footer">) {
  return (
    <footer className="relative isolate overflow-hidden bg-navy text-sm">
      {/* Spotlight beams + gold glow (decorative). */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 h-[80%] w-[70rem] -translate-x-1/2 bg-[conic-gradient(from_180deg_at_50%_0%,transparent_158deg,rgb(255_255_255/0.13)_172deg,transparent_178deg,transparent_182deg,rgb(255_255_255/0.13)_188deg,transparent_202deg)] blur-md" />
        <div className="absolute top-[-6rem] left-1/2 h-64 w-[28rem] -translate-x-1/2 rounded-full bg-white/[0.1] blur-3xl" />
        <div className="absolute right-[-10%] bottom-[-30%] h-[70%] w-[60%] rounded-full bg-gold/25 blur-[120px]" />
      </div>

      <div className="container-page pt-20 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="text-[clamp(1.625rem,2.6vw,2.25rem)] leading-[1.35] text-balance text-white">
              <span className="block font-sans font-bold">{t.headline[0]}</span>
              <span className="block font-sans font-light">{t.headline[1]}</span>
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a href={site.line.href} target="_blank" rel="noopener"
                className="group inline-flex min-h-12 items-center gap-2 rounded-lg bg-gold px-5 text-sm font-semibold tracking-wide text-navy transition-transform duration-300 hover:-translate-y-0.5">
                LINE {site.line.display}
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <span className="inline-flex items-center gap-2.5 text-white/85">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-gold/70 motion-reduce:animate-none" />
                  <span className="relative size-2 rounded-full bg-gold" />
                </span>
                {t.status}
              </span>
            </div>
            <p className="mt-10 max-w-[40ch] leading-relaxed text-fog">{t.blurb}</p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7 lg:gap-8">
            {t.columns.map(({ heading, links }) => (
              <Column key={heading} heading={heading}>
                <ul>{links.map((link) => <li key={link.label}><FooterLink {...link} /></li>)}</ul>
              </Column>
            ))}
            <Column heading={t.addressHeading}>
              <address className="leading-relaxed text-fog not-italic">
                {site.address[locale].map((line) => <div key={line}>{line}</div>)}
              </address>
              <ul className="pt-2">
                <li><FooterLink href={site.phone.href} label={site.phone.display} /></li>
                {site.social.map((link) => <li key={link.label}><FooterLink {...link} /></li>)}
              </ul>
            </Column>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center gap-3 border-t border-white/12 pt-6 text-xs text-fog sm:flex-row sm:justify-between lg:mt-24">
          <p>{t.copyright}</p>
          <div className="flex flex-wrap gap-x-6">
            {t.legal.map((link) => <FooterLink key={link.label} {...link} />)}
          </div>
        </div>
      </div>

      {/* Giant cropped wordmark: silver on the left, warming to gold on the right. */}
      <div aria-hidden className="mt-6 flex items-end justify-center gap-[2vw] overflow-hidden px-2 select-none lg:mt-10">
        <span className="translate-y-[18%] bg-[linear-gradient(180deg,#ffffff_0%,#b9c2d0_55%,#5b6b85_100%)] bg-clip-text font-display text-[21vw] leading-[0.8] sm:text-[17.4vw] tracking-[-0.04em] text-transparent">
          COTACTIC
        </span>
        <span className="hidden translate-y-[6%] bg-[linear-gradient(180deg,#ffffff_0%,var(--gold)_75%)] bg-clip-text pb-[2vw] font-display text-[6.4vw] leading-[0.85] tracking-[-0.03em] text-transparent sm:block">
          MEDIA
        </span>
      </div>
    </footer>
  );
}
