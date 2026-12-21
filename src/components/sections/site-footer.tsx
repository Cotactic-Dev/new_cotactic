import Image from "next/image";
import { WeightWave } from "@/components/text-fx/weight-wave";
import { logoWhite } from "@/content/assets";
import { site } from "@/content/site";
import type { Link, SectionProps } from "@/content/types";

function FooterLink({ href, label }: Link) {
  return (
    <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })}
      className="inline-block py-1 transition-colors hover:text-white hover:underline hover:underline-offset-4">
      {label}
    </a>
  );
}

export function SiteFooter({ t, locale }: SectionProps<"footer">) {
  return (
    <footer className="overflow-x-clip bg-night pt-14 pb-24 text-sm text-fog lg:pt-20">
      <div className="container-page">
        <div aria-hidden className="mb-12 border-b border-line-dark pb-10 lg:mb-16 lg:pb-16">
          <WeightWave text="COTACTIC"
            className="text-[clamp(4rem,16vw,14rem)] leading-none tracking-[-0.045em] text-white/10 [&>span>span]:flex [&>span>span]:justify-between" />
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <Image {...logoWhite} alt={logoWhite.alt} sizes="180px" className="h-auto w-[180px]" />
            <p className="mt-6 max-w-[38ch] leading-relaxed">{t.blurb}</p>
          </div>
          {t.columns.map(({ heading, links }, index) => (
            <div key={heading} className={index === 0 ? "lg:col-span-3" : "lg:col-span-2"}>
              <p className="eyebrow">{heading}</p>
              <ul className="mt-4 text-white/85">
                {links.map((link) => <li key={link.label}><FooterLink {...link} /></li>)}
              </ul>
            </div>
          ))}
          <div className="lg:col-span-3">
            <p className="eyebrow">{t.addressHeading}</p>
            <address className="mt-5 leading-relaxed text-white/85 not-italic">
              {site.address[locale].map((line) => <div key={line}>{line}</div>)}
              <div className="mt-4 flex flex-wrap gap-x-5">
                <FooterLink href={site.phone.href} label={site.phone.display} />
                <FooterLink href={site.line.href} label={site.line.display} />
              </div>
            </address>
            <div className="mt-3 flex flex-wrap gap-x-4">
              {site.social.map((link) => <FooterLink key={link.label} {...link} />)}
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line-dark pt-6 text-xs">
          <p>{t.copyright}</p>
          <div className="flex flex-wrap gap-x-6">
            {t.legal.map((link) => <FooterLink key={link.label} {...link} />)}
          </div>
        </div>
      </div>
    </footer>
  );
}
