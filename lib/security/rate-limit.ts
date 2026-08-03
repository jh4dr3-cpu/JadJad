// [AO-CHANGE] 2025-06-07 - Rate limit en memoria por IP (complementar con WAF/CDN en prod)

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateLimitEntry>();

const CLEANUP_INTERVAL_MS = 60_000;
// [AO-CHANGE] 2026-08-03 - Tope de claves: sin esto, un atacante rotando IPs
// hace crecer el Map sin limite hasta agotar la memoria de la instancia.
const MAX_ENTRIES = 10_000;
let lastCleanup = Date.now();

function cleanup(now: number) {
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) return;
  lastCleanup = now;
  for (const [key, entry] of store) {
    if (entry.resetAt <= now) store.delete(key);
  }
}

// Purga forzada cuando el Map crece de golpe entre limpiezas periodicas.
function enforceMaxEntries(now: number) {
  if (store.size < MAX_ENTRIES) return;
  for (const [key, entry] of store) {
    if (entry.resetAt <= now) store.delete(key);
  }
  // Si aun asi no entra, descartar las entradas mas viejas (orden de insercion).
  while (store.size >= MAX_ENTRIES) {
    const oldest = store.keys().next();
    if (oldest.done) break;
    store.delete(oldest.value);
  }
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
}

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): RateLimitResult {
  const now = Date.now();
  cleanup(now);
  const entry = store.get(key);

  if (!entry || entry.resetAt <= now) {
    enforceMaxEntries(now);
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfterSec: 0 };
  }

  if (entry.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSec: Math.ceil((entry.resetAt - now) / 1000),
    };
  }

  entry.count += 1;
  return { allowed: true, remaining: limit - entry.count, retryAfterSec: 0 };
}

// [AO-CHANGE] 2026-08-03 - Priorizar cabeceras que fija la plataforma sobre
// x-forwarded-for: el valor mas a la izquierda de XFF lo controla el cliente, asi
// que un bot puede rotarlo y esquivar el limite. x-vercel-forwarded-for y
// x-real-ip los escribe el proxy y no son falsificables desde afuera.
export function getClientIp(request: Request): string {
  const trusted =
    request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-real-ip");
  if (trusted?.trim()) return trusted.trim();

  // Fallback: asume exactamente un proxy de confianza al frente.
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";

  return "unknown";
}
