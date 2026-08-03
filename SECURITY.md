# Seguridad — Rakenne Web

> [AO-CHANGE] 2025-06-07 — Matriz de amenazas y controles implementados.
> [AO-CHANGE] 2026-08-03 — Endurecimiento de `/api/contact`, CSP y CI; codificación UTF-8 corregida.

## Superficie de ataque

| Componente | Exposición |
|------------|------------|
| Páginas estáticas (SSG) | Baja — sin DB, sin sesiones |
| `POST /api/contact` | **Alta** — único endpoint de escritura |
| `public/` | Media — solo assets; no subir secretos |
| Resend API | Media — clave solo en servidor |

## Matriz amenaza → control

| Amenaza | Riesgo | Control en repo | Pendiente infra |
|---------|--------|-----------------|-----------------|
| XSS (reflejado/almacenado) | Bajo | React escapa texto; sin `dangerouslySetInnerHTML`; CSP sin `unsafe-eval` | CSP con nonce (ver limitaciones) |
| CSRF | Bajo | Sin cookies de sesión; `Origin` **obligatorio** en POST | — |
| Spam / abuso formulario | Alto | Rate limit IP, honeypot, maxLength, cooldown cliente | Turnstile/reCAPTCHA, WAF Vercel |
| DoS en API | Medio | Rate limit 5 req/15 min por IP; tope de cuerpo real 12 KB | CDN/WAF, Upstash Redis |
| Agotamiento de memoria | Medio | Tope de 10 000 claves en el store del rate limit | Store externo (Redis) |
| Confusión de tipos en payload | Medio | `asString()` coacciona todo campo no-string a vacío | — |
| Inyección SQL/NoSQL | N/A | Sin base de datos | — |
| SSRF | Bajo | Solo `fetch` a Resend (URL fija) | — |
| Path traversal | Bajo | Slugs desde JSON estático | — |
| Clickjacking | Medio | `X-Frame-Options: DENY`, CSP `frame-ancestors 'none'` | — |
| MIME sniffing | Medio | `X-Content-Type-Options: nosniff` | — |
| Exfiltración secretos | Alto | Sin `NEXT_PUBLIC_*`; `.env*` en gitignore | Rotar keys si filtran |
| PII en logs | Medio | Mock dev sin PII; prod sin body en logs | — |
| Dependencias vulnerables | Medio | `npm run audit:deps` + CI semanal; 0 vulnerabilidades a la fecha | — |
| Bypass del rate limit vía proxy | **Alto** | Next ≥ 16.2.12 (corrige GHSA-6gpp-xcg3-4w24) | — |
| Email header injection | Medio | `sanitizeOneLine` quita `\r\n` en asunto (con test) | — |
| Suplantación de IP | Medio | `getClientIp` prioriza cabeceras del proxy sobre `x-forwarded-for` | — |
| Archivos sensibles en `public/` | Alto | Política: solo imágenes/assets | Revisión pre-deploy |
| DDoS volumétrico | Alto | Parcial (rate limit) | Cloudflare / Vercel Attack Challenge |
| Bots / scraping | Bajo | `robots.txt` bloquea `/api/` | — |

## Archivos de seguridad

```
lib/security/headers.ts    → CSP, HSTS, COOP, etc.
lib/security/rate-limit.ts → Límite en memoria por IP + detección de IP cliente
lib/security/contact.ts    → Validación, sanitización, honeypot, chequeo de Origin
proxy.ts                   → Headers + rate limit /api/contact (antes middleware.ts)
next.config.ts             → poweredByHeader: false + headers
tests/                     → Tests de regresión de los tres módulos anteriores
```

## Verificación

```bash
npm test              # 36 tests sobre validación, rate limit y cabeceras
npm run lint
npm run build
npm run audit:deps
```

CI (`.github/workflows/ci.yml`) corre lint + tests + build en cada push, y `npm audit`
además de forma semanal.

## Producción (checklist)

- [ ] `RESEND_API_KEY` configurada en Vercel (sin mock en prod)
- [ ] `RESEND_FROM_EMAIL` con dominio verificado en Resend
- [ ] Dominio con HTTPS (HSTS activo)
- [ ] Considerar Cloudflare Turnstile en formulario
- [ ] Considerar Vercel Firewall / rate limit global
- [ ] `npm run audit:deps` sin vulnerabilidades moderadas+
- [ ] No commitear `.env.local`

## Limitaciones honestas

Ningún sitio público es "blindado al 100%". Este proyecto reduce riesgo con defensa en
profundidad acorde a su tamaño (sitio corporativo sin auth). Ataques de gran escala (DDoS)
requieren capa de red (CDN/WAF), no solo código.

### Dependencias ancladas por seguridad

- **`next` ≥ 16.2.12.** La versión 16.2.7 estaba afectada por
  [GHSA-6gpp-xcg3-4w24](https://github.com/advisories/GHSA-6gpp-xcg3-4w24), un bypass de
  middleware/proxy en App Router con Turbopack. Como el rate limit de este sitio vive
  justamente en `proxy.ts`, la vulnerabilidad permitía saltearlo por completo. **No bajar
  de 16.2.12.**
- **`overrides` de `postcss` y `sharp`** en `package.json`: Next ancla versiones con CVEs
  (path traversal en source maps, libvips). Ambas son de build, pero se fuerzan las
  parcheadas para mantener el audit en cero. Revisar si una versión futura de Next ya las
  incluye y quitar el override.

### Limitaciones aceptadas

Dos limitaciones concretas y deliberadas:

1. **El rate limit es por instancia, no global.** El store es un `Map` en memoria; en
   Vercel cada función serverless tiene el suyo, así que el límite efectivo es
   *5 por instancia* cada 15 minutos, no 5 en total. Sirve contra un bot simple, no
   contra un atacante distribuido. Para un límite real hace falta un store compartido
   (Upstash Redis / Vercel KV) o el firewall de Vercel.

2. **La CSP mantiene `'unsafe-inline'` en `script-src`.** Next inyecta scripts inline de
   hidratación en las páginas estáticas; eliminarlos exige CSP con nonce, y el nonce
   obliga a renderizar cada página bajo demanda, perdiendo el SSG de las 15 rutas. Dado
   que el sitio no tiene contenido generado por usuarios ni `dangerouslySetInnerHTML`,
   la superficie de XSS es muy baja y se optó por conservar el renderizado estático.
   `'unsafe-eval'` sí fue eliminado: el build de producción no lo necesita.
