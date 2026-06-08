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

export interface ContactPayload {
  nombre?: string;
  direccion?: string;
  email?: string;
  telefono?: string;
  asunto?: string;
  mensaje?: string;
  _hp_website?: string;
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
  return Boolean(body._hp_website?.trim());
}

export function validateContactPayload(body: ContactPayload): {
  error: string | null;
  data: SanitizedContact | null;
} {
  const nombre = sanitizeOneLine(body.nombre ?? "", CONTACT_FIELD_LIMITS.nombre);
  const direccion = sanitizeOneLine(body.direccion ?? "", CONTACT_FIELD_LIMITS.direccion);
  const email = sanitizeOneLine(body.email ?? "", CONTACT_FIELD_LIMITS.email).toLowerCase();
  const telefono = sanitizeOneLine(body.telefono ?? "", CONTACT_FIELD_LIMITS.telefono);
  const asunto = sanitizeOneLine(body.asunto ?? "", CONTACT_FIELD_LIMITS.asunto);
  const mensaje = sanitizeMultiline(body.mensaje ?? "", CONTACT_FIELD_LIMITS.mensaje);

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

export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return true;
  try {
    const originHost = new URL(origin).host;
    return originHost === host;
  } catch {
    return false;
  }
}
