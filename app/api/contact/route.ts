// [AO-CHANGE] 2025-06-07 - API contacto endurecida: validacion, honeypot, rate limit, sin PII en logs

import { NextResponse } from "next/server";
import { email as siteEmail } from "@/lib/site";
import {
  isAllowedOrigin,
  isHoneypotTriggered,
  MAX_CONTACT_BODY_BYTES,
  validateContactPayload,
  type ContactPayload,
} from "@/lib/security/contact";

export async function POST(request: Request) {
  try {
    if (!isAllowedOrigin(request)) {
      return NextResponse.json({ success: false, error: "Origen no permitido." }, { status: 403 });
    }

    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > MAX_CONTACT_BODY_BYTES) {
      return NextResponse.json({ success: false, error: "Solicitud demasiado grande." }, { status: 413 });
    }

    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json({ success: false, error: "Content-Type invalido." }, { status: 415 });
    }

    // [AO-CHANGE] 2026-08-03 - Medir el cuerpo real: content-length lo declara el
    // cliente y puede faltar o mentir, con lo cual el limite de arriba se saltea.
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > MAX_CONTACT_BODY_BYTES) {
      return NextResponse.json({ success: false, error: "Solicitud demasiado grande." }, { status: 413 });
    }

    let body: ContactPayload;
    try {
      body = JSON.parse(raw) as ContactPayload;
    } catch {
      return NextResponse.json({ success: false, error: "JSON invalido." }, { status: 400 });
    }

    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return NextResponse.json({ success: false, error: "JSON invalido." }, { status: 400 });
    }

    if (isHoneypotTriggered(body)) {
      return NextResponse.json({ success: true });
    }

    const { error, data } = validateContactPayload(body);
    if (error || !data) {
      return NextResponse.json({ success: false, error }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const isProduction = process.env.NODE_ENV === "production";

    if (!apiKey) {
      if (isProduction) {
        console.error("[contact] RESEND_API_KEY ausente en produccion");
        return NextResponse.json(
          { success: false, error: "Servicio de contacto no disponible." },
          { status: 503 },
        );
      }
      console.log("[contact] Envío mock (dev, sin PII en log)");
      return NextResponse.json({ success: true, mode: "mock" });
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev",
        to: [siteEmail],
        reply_to: data.email,
        subject: `[Rakenne Web] ${data.asunto}`,
        text: [
          `Nombre: ${data.nombre}`,
          `Dirección: ${data.direccion}`,
          `Email: ${data.email}`,
          `Teléfono: ${data.telefono}`,
          `Asunto: ${data.asunto}`,
          "",
          data.mensaje,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      console.error("[contact] Resend error status:", response.status);
      return NextResponse.json(
        { success: false, error: "No se pudo enviar el email." },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    console.error("[contact] Error interno");
    return NextResponse.json(
      { success: false, error: "Error interno del servidor." },
      { status: 500 },
    );
  }
}
