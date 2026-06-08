# Seguridad — Rakenne Web

> [AO-CHANGE] 2025-06-07 — Matriz de amenazas y controles implementados.

## Superficie de ataque

| Componente | Exposicion |
|------------|------------|
| Paginas estaticas (SSG) | Baja — sin DB, sin sesiones |
| `POST /api/contact` | **Alta** — unico endpoint de escritura |
| `public/` | Media — solo assets; no subir secretos |
| Resend API | Media — clave solo en servidor |

## Matriz amenaza ? control

| Amenaza | Riesgo | Control en repo | Pendiente infra |
|---------|--------|-----------------|-----------------|
| XSS (reflejado/almacenado) | Bajo | React escapa texto; sin `dangerouslySetInnerHTML` | CSP en headers |
| CSRF | Bajo | Sin cookies de sesion; validacion `Origin` | — |
| Spam / abuso formulario | Alto | Rate limit IP, honeypot, maxLength, cooldown cliente | Turnstile/reCAPTCHA, WAF Vercel |
| DoS en API | Medio | Rate limit 5 req/15 min por IP | CDN/WAF, Upstash Redis |
| Inyeccion SQL/NoSQL | N/A | Sin base de datos | — |
| SSRF | Bajo | Solo `fetch` a Resend (URL fija) | — |
| Path traversal | Bajo | Slugs desde JSON estatico | — |
| Clickjacking | Medio | `X-Frame-Options`, CSP `frame-ancestors` | — |
| MIME sniffing | Medio | `X-Content-Type-Options: nosniff` | — |
| Exfiltracion secretos | Alto | Sin `NEXT_PUBLIC_*`; `.env*` en gitignore | Rotar keys si filtran |
| PII en logs | Medio | Mock dev sin PII; prod sin body en logs | — |
| Dependencias vulnerables | Medio | `npm run audit:deps` | CI con audit automatico |
| Email header injection | Medio | `sanitizeOneLine` quita `\r\n` en asunto | — |
| Archivos sensibles en `public/` | Alto | Politica: solo imagenes/assets | Revision pre-deploy |
| DDoS volumetrico | Alto | Parcial (rate limit) | Cloudflare / Vercel Attack Challenge |
| Bots / scraping | Bajo | `robots.txt` bloquea `/api/` | — |

## Archivos de seguridad

```
lib/security/headers.ts    — CSP, HSTS, COOP, etc.
lib/security/rate-limit.ts — Limite en memoria por IP
lib/security/contact.ts    — Validacion, sanitizacion, honeypot
middleware.ts              — Headers + rate limit /api/contact
next.config.ts             — poweredByHeader: false + headers
```

## Produccion (checklist)

- [ ] `RESEND_API_KEY` configurada en Vercel (sin mock en prod)
- [ ] Dominio con HTTPS (HSTS activo)
- [ ] Considerar Cloudflare Turnstile en formulario
- [ ] Considerar Vercel Firewall / rate limit global
- [ ] `npm run audit:deps` sin vulnerabilidades moderadas+
- [ ] No commitear `.env.local`

## Limitaciones honestas

Ningun sitio publico es "blindado al 100%". Este proyecto reduce riesgo con defensa en profundidad acorde a su tamano (sitio corporativo sin auth). Ataques de gran escala (DDoS) requieren capa de red (CDN/WAF), no solo codigo.
