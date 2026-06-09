# Rakenne - Sitio web

> [AO-CHANGE] 2025-06-07 - Proyecto Next.js replica del sitio Wix.

Sitio corporativo de Rakenne: catalogo de pinturas y formulario de contacto (sin tienda en v1).

## Repositorio Git

| Item | Valor |
|------|--------|
| **Raiz del repo** | Esta carpeta (`11-proyecto-web`) — unico contenido versionado |
| **Carpeta padre** | `Rakenne/NUEVAPAGINAWEB/` (assets, docs, auditoria Wix) **no** esta en Git |
| **Remote** | `origin` → GitHub (historial: solo sitio Rakenne Next.js) |
| **Nombre npm** | `rakenne-web` |

Si el repo en GitHub aun se llama distinto (p. ej. `JadJad`), renombrarlo a `rakenne-web` evita confusion con otros proyectos. El codigo de este repo no mezcla otros sitios.

## Requisitos

- Node.js 18+
- npm

## Instalacion

```bash
npm install
```

## Copiar assets

Los archivos fuente estan en `NUEVAPAGINAWEB/01-pagina-web`, `02-logos-marca` y `03-productos-latas-etiquetas/latas-15l-y-4l`.

Desde la raiz del proyecto:

```powershell
.\scripts\copy-assets.ps1
```

## Desarrollo

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Variables de entorno

Copiar `.env.local.example` a `.env.local`:

| Variable | Descripcion |
|----------|-------------|
| `RESEND_API_KEY` | API key de [Resend](https://resend.com) para envio de emails |
| `RESEND_FROM_EMAIL` | Email remitente verificado en Resend |

Sin `RESEND_API_KEY`, el formulario responde en modo mock (exito en consola del servidor).

## Build

```bash
npm run build
npm start
npm run audit:deps
```

## Seguridad

Ver `SECURITY.md`. Controles principales: cabeceras HTTP (CSP, HSTS), rate limit en `/api/contact`, honeypot, validacion server-side, sin PII en logs de produccion.

## Deploy en Vercel

1. Subir el repositorio (carpeta `11-proyecto-web`) a GitHub.
2. En [Vercel](https://vercel.com), importar el proyecto.
3. Framework: Next.js (deteccion automatica).
4. Agregar variables de entorno (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`).
5. Deploy.

## DNS - rakenne.com.ar

En el panel de Vercel -> Settings -> Domains -> agregar `rakenne.com.ar`.

En el registrador del dominio:

| Tipo | Nombre | Valor |
|------|--------|-------|
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

(Vercel puede mostrar valores distintos; usar los que indique el panel.)

## Checklist pre-deploy

- [ ] Assets copiados con `copy-assets.ps1` (sin advertencias FALTA)
- [ ] `npm run build` sin errores
- [ ] Formulario probado en preview
- [ ] `RESEND_API_KEY` configurada en Vercel
- [ ] Dominio `rakenne.com.ar` apuntando a Vercel
- [ ] Favicon visible
- [ ] Paginas `/`, `/productos`, `/contacto`, `/acerca-de`, `/preguntas-frecuentes` y detalle de productos OK

## Rutas del sitio

| Ruta | Descripcion |
|------|-------------|
| `/` | Inicio: hero, bienvenida, carrusel de productos, quienes somos, contacto |
| `/productos` | Catalogo por categorias |
| `/productos/[slug]` | Ficha de producto con galeria |
| `/contacto` | Formulario + mapa (Buenos Aires) |
| `/acerca-de` | Informacion institucional |
| `/preguntas-frecuentes` | FAQ con acordeon (3 preguntas) |

## Estructura

```
app/           Rutas (inicio, productos, contacto, acerca-de, FAQ, API)
components/    UI (layout, home, productos, contacto)
content/       products.json
lib/           site.ts, products.ts, gallery.ts
public/images/ Assets copiados
```
