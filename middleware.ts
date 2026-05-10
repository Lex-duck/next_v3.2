import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Always allow static + auth endpoints
  if (
    pathname.startsWith("/login") ||
    pathname.startsWith("/api/auth/login") ||
    pathname.startsWith("/api/auth/logout") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/assets") ||
    pathname.startsWith("/api/health")
  ) {
    return NextResponse.next();
  }

  const hasSession = req.cookies.get("session_user")?.value;

  // For API calls: return JSON 401 (do NOT redirect to /login, that breaks res.json() on the client)
  if (pathname.startsWith("/api")) {
    if (!hasSession) {
      return NextResponse.json({ error: "Nincs bejelentkezve." }, { status: 401 });
    }
    return NextResponse.next();
  }

  // For pages: redirect to login
  if (!hasSession) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|assets|favicon).*)"],
};
