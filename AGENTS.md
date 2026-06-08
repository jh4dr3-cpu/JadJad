# Agente Rakenne — Guia de trabajo

> [AO-CHANGE] 2025-06-07 — Instrucciones para agentes Cursor en este proyecto.

## Contexto

- **Codigo:** `NUEVAPAGINAWEB/11-proyecto-web/`
- **Referencia visual:** https://rakenne.wixsite.com/rakenne
- **Docs:** `NUEVAPAGINAWEB/PROYECTO-WEB.md`, `AGENTE-PROMPTS.md`, `AGENTE-PROMPT-FALTANTES.md`
- **Stack:** Next.js 16 App Router, TypeScript, Tailwind, contenido JSON estatico

## Alcance v1.5

| Incluir | Excluir |
|---------|---------|
| Inicio, productos, contacto, acerca-de, FAQ | Carrito, checkout, precios |
| Formulario + API email | Login, Members, tienda |
| SEO, responsive, seguridad basica | Blog, foro, reservas |

## Flujo de trabajo del agente

1. Leer `PROYECTO-WEB.md` y reglas en `.cursor/rules/`
2. Un prompt / tarea a la vez; confirmar criterios antes de seguir
3. Cambios pequeños con comentario `[AO-CHANGE] YYYY-MM-DD`
4. Textos en espanol: escribir con `node scripts/*.mjs` (UTF-8), no PowerShell
5. `npm run build` antes de dar por cerrada una tarea
6. Sin placeholders falsos: usar `TODO` visible si falta dato del cliente

## Comandos

```bash
npm run dev
npm run build
npm run audit:deps
node scripts/fix-encoding.mjs
node scripts/copy-wix-to-public.mjs
```

## MCP recomendados

Ver `.cursor/MCP-SETUP.md` y activar con `.cursor/mcp.json`.

## Seguridad

Antes de tocar `/api/*` o formularios, leer `SECURITY.md` y regla `rakenne-security.mdc`.
