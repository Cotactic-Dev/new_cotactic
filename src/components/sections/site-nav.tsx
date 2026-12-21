import type { SectionProps } from "@/content/types";

/** STUB — ticket H. */
export function SiteNav({ t }: SectionProps<"nav">) {
  return <header className="fixed inset-x-0 top-0 z-50 h-16 text-xs text-fog">{t.cta.label}</header>;
}
