# Rakenne - Sitio web

> [AO-CHANGE] 2025-06-07 - Proyecto Next.js replica del sitio Wix.

Sitio corporativo de Rakenne: catalogo de pinturas y formulario de contacto (sin tienda en v1).

## Repositorio Git

| Item | Valor |
|------|--------|
| **Raiz del repo** | Esta carpeta (`11-proyecto-web`) — unico contenido versionado |
| **Carpeta padre** | `Rakenne/NUEVAPAGINAWEB/` (assets, docs, auditoria Wix) **no** esta en Git |
| **Remote** | `origin` → [github.com/jh4dr3-cpu/rakenne-web](https://github.com/jh4dr3-cpu/rakenne-web) |
| **Nombre npm** | `rakenne-web` |

La carpeta padre `Rakenne/NUEVAPAGINAWEB/` (assets, docs, auditoria Wix) no esta en Git. Solo este proyecto Next.js se versiona aqui.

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

## Build y verificacion

```bash
npm run lint
npm test              # tests de seguridad (runner nativo de Node, sin dependencias)
npm run build
npm start
npm run audit:deps
```

CI en `.github/workflows/ci.yml`: lint + tests + build en cada push, `npm audit` semanal.

## Seguridad

Ver `SECURITY.md`. Controles principales: cabeceras HTTP (CSP, HSTS), rate limit en `/api/contact`, honeypot, validacion server-side, `Origin` obligatorio en POST, sin PII en logs de produccion.

## Deploy en Vercel (F9)

1. Importar [github.com/jh4dr3-cpu/rakenne-web](https://github.com/jh4dr3-cpu/rakenne-web) en [Vercel](https://vercel.com) ? **Add New Project**.
2. **Root Directory:** `.` (raiz del repo; no usar carpeta padre `Rakenne/`).
3. Framework: **Next.js** (auto). Build: `npm run build`.
4. Variables de entorno en Vercel ? Settings ? Environment Variables:

| Variable | Descripcion |
|----------|-------------|
| `RESEND_API_KEY` | API key de Resend |
| `RESEND_FROM_EMAIL` | Remitente verificado (ej. `contacto@rakenne.com.ar`) |

5. Deploy. Probar preview en las rutas del checklist abajo.
6. Settings ? Domains ? agregar `rakenne.com.ar` y `www.rakenne.com.ar`.

**CLI alternativa** (requiere login interactivo):

```bash
npx vercel login
npx vercel link
npx vercel --prod
```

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
