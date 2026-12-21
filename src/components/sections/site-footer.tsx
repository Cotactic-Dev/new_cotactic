import type { SectionProps } from "@/content/types";

/** STUB — ticket C2. */
export function SiteFooter({ t }: SectionProps<"footer">) {
  return <footer className="bg-night py-16 text-fog"><p className="container-page">{t.copyright}</p></footer>;
}
