import { NextResponse, type NextRequest } from "next/server";
import { SITE_URL } from "@/lib/seo";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostname = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? url.host)
    .split(",")[0].trim().split(":")[0].toLowerCase();
  const isLabPath = url.pathname === "/lab" || url.pathname.startsWith("/lab/");
  if (hostname === "lab.atomctrl.com" || isLabPath) {
    const target = new URL(SITE_URL);
    const path = isLabPath ? url.pathname.slice(4) || "/" : url.pathname;
    if (path === "/team") {
      target.pathname = "/about";
      target.hash = "team";
    } else if (path === "/faq" || path.startsWith("/faq/")) {
      target.hash = "faq";
    } else if (path === "/research" || path.startsWith("/research/") || path === "/about" || path === "/deicida") {
      target.pathname = path;
    }
    target.search = url.search;
    return NextResponse.redirect(target);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|assets).*)"],
};
