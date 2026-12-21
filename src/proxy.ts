import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale } from "@/content";

/**
 * URLs follow the old cotactic.com scheme: Thai lives at the root (/, /about-us/), English under /en/.
 * Pages are built as /[lang]/…, so unprefixed paths are rewritten onto /th/… and a typed /th/… URL
 * redirects to its unprefixed twin, keeping one public URL per page.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (first === "en") return;

  const url = request.nextUrl.clone();
  if (first === defaultLocale) {
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }
  url.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals and anything with a file extension (images, fonts, favicon).
  matcher: ["/((?!_next|.*\\..*).*)"],
};
