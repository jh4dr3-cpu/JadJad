# MCP — Configuracion para agente Rakenne

> [AO-CHANGE] 2025-06-07 — Que MCP usar, que ya tenes instalado, y para que sirve cada uno.

## Estado en tu maquina (verificado)

| MCP | Instalado | Ruta / comando |
|-----|-----------|----------------|
| **Serena** | Si | `C:\Users\ADryY\.local\bin\serena.exe` |
| **Context7** | Si (npx) | `npx -y @upstash/context7-mcp@latest` |
| **Mempalace** | Si (Python) | `C:\Python314\python.exe -m mempalace.mcp_server` |
| **MCP_AO (ao-audit)** | En otro repo | `Out Server/MCP_AO` — solo si abris ese workspace |

`.cursor/mcp.json` esta activo (Serena + Context7 + Mempalace). Backup de referencia: `mcp.json.example`.

## Recomendacion para Rakenne Web

### Usar siempre

1. **Serena** — Navegacion semantica del codebase, busqueda por simbolos, refactors precisos en TypeScript. Ideal para Next.js con muchos componentes.
2. **Context7** — Documentacion actualizada de Next.js, React, Tailwind, Resend. Evita APIs obsoletas.

### Usar si trabajas en varias sesiones

3. **Mempalace** — Memoria persistente entre chats (decisiones, TODOs del cliente, URLs pendientes). Palace dedicado: `.mempalace/rakenne-web`.

### Opcional / no prioritario

| MCP | Veredicto |
|-----|-----------|
| MCP_AO | Util para auditorias VB6/legacy; **no aplica** a este sitio Next.js |
| Browser / Playwright | Solo si agregas MCP de browser para E2E manual |
| GitHub MCP | Util cuando el repo este en GitHub (PRs, issues) — no detectado en este folder |

## Activar / recargar MCP

1. Abrir workspace desde `11-proyecto-web/` (raiz del proyecto Next)
2. Cursor - Settings - MCP - Reload (o reiniciar Cursor)
3. Verificar Serena, context7 y mempalace en verde

Cloudflare Turnstile: pendiente (sin site key; honeypot + rate limit cubren v1).

## Perfil de agente "pro" recomendado

| Capa | Herramienta |
|------|-------------|
| Reglas persistentes | `.cursor/rules/*.mdc` + `AGENTS.md` |
| Memoria entre sesiones | Mempalace |
| Docs framework | Context7 |
| Edicion de codigo | Serena + herramientas nativas Cursor |
| Seguridad | Regla `rakenne-security.mdc` + `SECURITY.md` |
| Prompts secuenciales | `AGENTE-PROMPTS.md`, `AGENTE-PROMPT-FALTANTES.md` |

## MCP que NO hace falta para v1.5

- Tienda / Stripe / Shopify MCP
- Database MCP (sin DB)
- Auth0 / Clerk MCP (sin login)
