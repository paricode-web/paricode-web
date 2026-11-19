import { NextRequest, NextResponse } from "next/server";

const locales = ["en", "fa"];

// Redirects "/" and any path without a locale to /en or /fa
// (saved choice > browser language > English). API routes are left alone.
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/api" || pathname.startsWith("/api/")) return NextResponse.next();
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;

  const saved = req.cookies.get("lang")?.value;
  const accept = (req.headers.get("accept-language") ?? "").toLowerCase();
  const lang = saved && locales.includes(saved) ? saved : accept.startsWith("fa") ? "fa" : "en";

  req.nextUrl.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(req.nextUrl);
}

export const config = { matcher: ["/((?!api|_next|brand|favicon.ico|.*\\..*).*)"] };