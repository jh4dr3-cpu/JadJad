// [AO-CHANGE] 2026-08-03 - Tests del limitador por IP y de la deteccion de IP cliente

import assert from "node:assert/strict";
import { setTimeout as sleep } from "node:timers/promises";
import { describe, it } from "node:test";
import { checkRateLimit, getClientIp } from "../lib/security/rate-limit.ts";

function req(headers: Record<string, string>): Request {
  return { headers: new Headers(headers) } as Request;
}

describe("checkRateLimit", () => {
  it("permite hasta el limite y luego bloquea", () => {
    const key = "test:limite";
    for (let i = 0; i < 5; i += 1) {
      assert.equal(checkRateLimit(key, 5, 60_000).allowed, true, `intento ${i + 1}`);
    }
    const blocked = checkRateLimit(key, 5, 60_000);
    assert.equal(blocked.allowed, false);
    assert.equal(blocked.remaining, 0);
    assert.ok(blocked.retryAfterSec > 0);
  });

  it("descuenta el remanente en cada intento", () => {
    const key = "test:remanente";
    assert.equal(checkRateLimit(key, 3, 60_000).remaining, 2);
    assert.equal(checkRateLimit(key, 3, 60_000).remaining, 1);
    assert.equal(checkRateLimit(key, 3, 60_000).remaining, 0);
  });

  it("aisla claves distintas entre si", () => {
    assert.equal(checkRateLimit("test:ip-a", 1, 60_000).allowed, true);
    assert.equal(checkRateLimit("test:ip-a", 1, 60_000).allowed, false);
    assert.equal(checkRateLimit("test:ip-b", 1, 60_000).allowed, true);
  });

  it("vuelve a permitir cuando expira la ventana", async () => {
    const key = "test:ventana";
    assert.equal(checkRateLimit(key, 1, 30).allowed, true);
    assert.equal(checkRateLimit(key, 1, 30).allowed, false);
    await sleep(50);
    assert.equal(checkRateLimit(key, 1, 30).allowed, true);
  });
});

describe("getClientIp", () => {
  it("prioriza cabeceras de plataforma sobre x-forwarded-for falsificable", () => {
    const ip = getClientIp(
      req({ "x-forwarded-for": "1.2.3.4", "x-vercel-forwarded-for": "9.9.9.9" }),
    );
    assert.equal(ip, "9.9.9.9");
  });

  it("usa x-real-ip cuando no hay cabecera de Vercel", () => {
    assert.equal(getClientIp(req({ "x-forwarded-for": "1.2.3.4", "x-real-ip": "8.8.8.8" })), "8.8.8.8");
  });

  it("cae a la primera IP de x-forwarded-for", () => {
    assert.equal(getClientIp(req({ "x-forwarded-for": "1.2.3.4, 5.6.7.8" })), "1.2.3.4");
  });

  it("devuelve 'unknown' sin cabeceras utiles", () => {
    assert.equal(getClientIp(req({})), "unknown");
    assert.equal(getClientIp(req({ "x-forwarded-for": "" })), "unknown");
  });
});
