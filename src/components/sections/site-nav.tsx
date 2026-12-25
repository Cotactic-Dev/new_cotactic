import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/shared/button-link";
import { localePath } from "@/content";
import { logoWhite } from "@/content/assets";
import type { Home, SectionProps } from "@/content/types";
import { NavHeader, MobileMenu } from "./site-nav/navigation";
import { ServicesMenu } from "./site-nav/services-menu";
import { TabBar } from "./site-nav/tab-bar";

/** `page` = path after the locale (e.g. "/about-us/"), so the language switch stays on the same page. */
export function SiteNav({ t, locale, services, page = "/" }: SectionProps<"nav"> & { services: Home["platforms"]; page?: string }) {
  const languages = (
    <nav aria-label={t.langLabel} className="flex items-center gap-3 px-1 text-sm font-medium">
      {(["th", "en"] as const).map((code) => (
        <Link
          key={code}
          href={localePath(code, page)}
          hrefLang={code}
          aria-current={locale === code ? "true" : undefined}
          className="border-b border-transparent py-1 uppercase text-white hover:border-gold aria-[current=true]:border-gold aria-[current=true]:text-white"
        >
          {code}
        </Link>
      ))}
    </nav>
  );
  const cta = <ButtonLink href={t.cta.href} className="min-h-10 px-5 text-[0.9375rem]!">{t.cta.label}</ButtonLink>;

  return (
    <>
    <NavHeader>
      <Link href={localePath(locale)} className="justify-self-start">
        <Image {...logoWhite} alt={logoWhite.alt} preload sizes="126px" className="h-7 w-auto" />
      </Link>
      <nav className="hidden gap-7 text-sm font-medium lg:flex xl:gap-10">
        {t.links.map(({ href, label, menu }) => menu ? (
          <ServicesMenu key={href} label={label} href={href} copy={t.servicesMenu} services={services} />
        ) : (
          <a
            key={href}
            href={href}
            className="relative py-1 text-white after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold motion-safe:after:transition-transform motion-safe:after:duration-500 motion-safe:after:ease-[var(--ease-expo)] hover:after:scale-x-100"
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="hidden items-center justify-self-end gap-3 lg:flex xl:gap-5">
        {languages}
        {cta}
      </div>
      <div className="ml-auto lg:hidden">{languages}</div>
      <MobileMenu t={t}>{languages}{cta}</MobileMenu>
    </NavHeader>
    <TabBar
      label={t.tabs.label}
      homeHref={localePath(locale)}
      homeLabel={t.tabs.home}
      services={t.links.find((l) => l.menu) ?? t.links[0]}
      blog={t.links[t.links.length - 1]}
      cta={t.cta}
      moreLabel={t.tabs.more}
    />
    </>
  );
}
