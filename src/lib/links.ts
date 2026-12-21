/** Anchor props for a link that may leave the site: external URLs open in a new tab. */
export function linkProps(href: string) {
  return href.startsWith("http") ? { href, target: "_blank", rel: "noopener noreferrer" } : { href };
}
