import type { Locale } from "@/content";
import { getHome, localePath } from "@/content";
import { site } from "@/content/site";

/** Organization + LocalBusiness structured data. */
export function JsonLd({ locale }: { locale: Locale }) {
  const { meta } = getHome(locale);
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    legalName: site.legalName,
    url: `${site.url}${localePath(locale)}`,
    description: meta.description,
    telephone: site.phone.href.replace("tel:", "+66").replace("+660", "+66"),
    image: `${site.url}/images/hero/mascot.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    sameAs: site.social.map((s) => s.href),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
