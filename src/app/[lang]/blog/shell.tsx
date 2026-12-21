import type { ReactNode } from "react";
import { Contact } from "@/components/sections/contact";
import { FloatingContact } from "@/components/sections/floating-contact";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteNav } from "@/components/sections/site-nav";
import { getHome, subpageNav } from "@/content";
import type { Locale } from "@/content/types";

/** Nav + page + contact + footer, shared by every blog route. */
export function BlogShell({ locale, page, children }: { locale: Locale; page: string; children: ReactNode }) {
  const home = getHome(locale);
  const p = { locale };
  return (
    <>
      <SiteNav t={subpageNav(locale)} services={home.platforms} page={page} {...p} />
      <main className="relative z-10 bg-navy">
        {children}
        <Contact t={home.contact} {...p} />
      </main>
      <SiteFooter t={home.footer} {...p} />
      <FloatingContact t={home.floating} {...p} />
    </>
  );
}
