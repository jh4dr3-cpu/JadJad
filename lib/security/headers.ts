// [AO-CHANGE] 2025-06-07 - Cabeceras HTTP de seguridad (defensa en profundidad)
// [AO-CHANGE] 2026-08-03 - CSP sin 'unsafe-eval', sitio no embebible, COEP/CORP explicitos

export const SECURITY_HEADERS: Record<string, string> = {
  "X-DNS-Prefetch-Control": "on",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  // El sitio nunca se embebe a si mismo: DENY es mas estricto que SAMEORIGIN.
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "X-Permitted-Cross-Domain-Policies": "none",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Content-Security-Policy": [
    "default-src 'self'",
    // 'unsafe-inline' sigue siendo necesario para los scripts de hidratacion que
    // Next inyecta en las paginas estaticas (SSG). Pasar a nonce obligaria a
    // renderizar todo bajo demanda; ver "Limitaciones honestas" en SECURITY.md.
    // 'unsafe-eval' si se elimina: el build de produccion no lo necesita.
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "frame-src https://www.google.com",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join("; "),
};

export function applySecurityHeaders(response: Response): Response {
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    response.headers.set(key, value);
  }
  return response;
}
