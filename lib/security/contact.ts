// [AO-CHANGE] 2025-06-07 - Validacion y sanitizacion del formulario de contacto

export const CONTACT_FIELD_LIMITS = {
  nombre: 120,
  direccion: 200,
  email: 254,
  telefono: 40,
  asunto: 150,
  mensaje: 4000,
} as const;

export const MAX_CONTACT_BODY_BYTES = 12_000;

// Los valores llegan de JSON.parse: son `unknown` hasta que se validan.
export interface ContactPayload {
  nombre?: unknown;
  direccion?: unknown;
  email?: unknown;
  telefono?: unknown;
  asunto?: unknown;
  mensaje?: unknown;
  _hp_website?: unknown;
}

export interface SanitizedContact {
  nombre: string;
  direccion: string;
  email: string;
  telefono: string;
  asunto: string;
  mensaje: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// [AO-CHANGE] 2026-08-03 - Confusion de tipos: el cuerpo JSON es arbitrario, asi
// que un campo numerico u objeto ({"nombre": 123}) hacia estallar .replace() con
// un 500. Todo lo que no sea string se trata como vacio.
export function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export function stripControlChars(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

export function sanitizeOneLine(value: string, maxLen: number): string {
  return stripControlChars(value)
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export function sanitizeMultiline(value: string, maxLen: number): string {
  return stripControlChars(value).trim().slice(0, maxLen);
}

export function isHoneypotTriggered(body: ContactPayload): boolean {
  return Boolean(asString(body?._hp_website).trim());
}

export function validateContactPayload(body: ContactPayload): {
  error: string | null;
  data: SanitizedContact | null;
} {
  const nombre = sanitizeOneLine(asString(body?.nombre), CONTACT_FIELD_LIMITS.nombre);
  const direccion = sanitizeOneLine(asString(body?.direccion), CONTACT_FIELD_LIMITS.direccion);
  const email = sanitizeOneLine(asString(body?.email), CONTACT_FIELD_LIMITS.email).toLowerCase();
  const telefono = sanitizeOneLine(asString(body?.telefono), CONTACT_FIELD_LIMITS.telefono);
  const asunto = sanitizeOneLine(asString(body?.asunto), CONTACT_FIELD_LIMITS.asunto);
  const mensaje = sanitizeMultiline(asString(body?.mensaje), CONTACT_FIELD_LIMITS.mensaje);

  if (!nombre) return { error: "El nombre es obligatorio.", data: null };
  if (!direccion) return { error: "La direcci\u00f3n es obligatoria.", data: null };
  if (!email || !EMAIL_RE.test(email)) return { error: "Email inv\u00e1lido.", data: null };
  if (!telefono) return { error: "El tel\u00e9fono es obligatorio.", data: null };
  if (!asunto) return { error: "El asunto es obligatorio.", data: null };
  if (!mensaje) return { error: "El mensaje es obligatorio.", data: null };

  return {
    error: null,
    data: { nombre, direccion, email, telefono, asunto, mensaje },
  };
}

// [AO-CHANGE] 2026-08-03 - Origin obligatorio: antes un cliente sin cabecera Origin
// (curl, script) salteaba el control devolviendo true. Los navegadores siempre
// envian Origin en peticiones que no son GET/HEAD, asi que exigirlo no rompe el
// formulario y si cierra el bypass.
export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  // Detras de un proxy (Vercel) el host publico llega en x-forwarded-host.
  const allowedHosts = [
    request.headers.get("x-forwarded-host"),
    request.headers.get("host"),
  ].filter((value): value is string => Boolean(value));

  if (allowedHosts.length === 0) return false;

  try {
    const originHost = new URL(origin).host;
    return allowedHosts.includes(originHost);
  } catch {
    return false;
  }
}
