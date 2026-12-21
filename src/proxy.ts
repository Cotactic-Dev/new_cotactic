import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale } from "@/content";

/** `/` (and any path without a locale) → `/th…` (or `/en…` when the browser prefers English). */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (hasLocale(first)) return;

  const accept = request.headers.get("accept-language") ?? "";
  const prefersEn = /^en\b/i.test(accept.trim()) && !/\bth\b/i.test(accept);
  request.nextUrl.pathname = `/${prefersEn ? "en" : defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next internals and anything with a file extension (images, fonts, favicon).
  matcher: ["/((?!_next|.*\\..*).*)"],
};
