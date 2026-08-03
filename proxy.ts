// [AO-CHANGE] 2025-06-07 - Middleware: cabeceras de seguridad + rate limit en /api/contact
// [AO-CHANGE] 2026-08-03 - Renombrado de middleware.ts a proxy.ts (convencion Next 16)

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { applySecurityHeaders } from "@/lib/security/headers";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";

const CONTACT_LIMIT = 5;
const CONTACT_WINDOW_MS = 15 * 60 * 1000;

export default function proxy(request: NextRequest) {
  if (request.method === "OPTIONS" && request.nextUrl.pathname.startsWith("/api/")) {
    return applySecurityHeaders(new NextResponse(null, { status: 204 }));
  }

  if (request.nextUrl.pathname === "/api/contact" && request.method === "POST") {
    const ip = getClientIp(request);
    const result = checkRateLimit(`contact:${ip}`, CONTACT_LIMIT, CONTACT_WINDOW_MS);

    if (!result.allowed) {
      const response = NextResponse.json(
        { success: false, error: "Demasiados intentos. Espera unos minutos." },
        { status: 429 },
      );
      response.headers.set("Retry-After", String(result.retryAfterSec));
      return applySecurityHeaders(response);
    }
  }

  const response = NextResponse.next();
  return applySecurityHeaders(response);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
