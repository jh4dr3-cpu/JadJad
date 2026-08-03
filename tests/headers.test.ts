// [AO-CHANGE] 2026-08-03 - Tests de cabeceras de seguridad (regresion de CSP)

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SECURITY_HEADERS, applySecurityHeaders } from "../lib/security/headers.ts";

const csp = SECURITY_HEADERS["Content-Security-Policy"];

describe("Content-Security-Policy", () => {
  it("no habilita 'unsafe-eval'", () => {
    assert.ok(!csp.includes("unsafe-eval"), "la CSP no debe permitir eval");
  });

  it("bloquea el embebido del sitio", () => {
    assert.ok(csp.includes("frame-ancestors 'none'"));
    assert.equal(SECURITY_HEADERS["X-Frame-Options"], "DENY");
  });

  it("mantiene las directivas que cierran la superficie", () => {
    for (const directive of [
      "default-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "upgrade-insecure-requests",
    ]) {
      assert.ok(csp.includes(directive), `falta ${directive}`);
    }
  });

  it("conserva el iframe de Google Maps (regla rakenne-security)", () => {
    assert.ok(csp.includes("frame-src https://www.google.com"));
  });
});

describe("cabeceras obligatorias", () => {
  it("incluye HSTS, nosniff y Referrer-Policy", () => {
    assert.match(SECURITY_HEADERS["Strict-Transport-Security"], /max-age=\d+/);
    assert.equal(SECURITY_HEADERS["X-Content-Type-Options"], "nosniff");
    assert.equal(SECURITY_HEADERS["Referrer-Policy"], "strict-origin-when-cross-origin");
  });
});

describe("applySecurityHeaders", () => {
  it("escribe todas las cabeceras en la respuesta", () => {
    const response = applySecurityHeaders(new Response(null));
    for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
      assert.equal(response.headers.get(key), value, `falta ${key}`);
    }
  });
});
