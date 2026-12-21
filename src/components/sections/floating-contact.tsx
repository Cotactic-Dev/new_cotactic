import type { SectionProps } from "@/content/types";
import { ContactMenu } from "./floating-contact/contact-menu";

export function FloatingContact({ t, locale }: SectionProps<"floating">) {
  return <ContactMenu t={t} locale={locale} />;
}
