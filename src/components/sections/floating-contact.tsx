import type { SectionProps } from "@/content/types";

/** STUB — ticket C2. */
export function FloatingContact({ t }: SectionProps<"floating">) {
  return <span className="sr-only">{t.label}</span>;
}
