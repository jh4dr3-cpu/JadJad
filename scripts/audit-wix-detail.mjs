import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");

const files = [
  "_audit-home.html",
  "_audit-productos.html",
  "_audit-contacto.html",
  "_audit-product-pintura.html",
  "_audit-product-latex.html",
  "_audit-blog.html",
];

for (const f of files) {
  const p = path.join(root, f);
  if (!fs.existsSync(p)) {
    console.log(f, "MISSING");
    continue;
  }
  const h = fs.readFileSync(p, "utf8");
  const title = (h.match(/<title>([^<]+)/) || [])[1];
  console.log(`\n=== ${f} | ${title}`);

  const pageUris = [...new Set([...h.matchAll(/"pageUriSEO":"([^"]+)"/g)].map((m) => m[1]))];
  if (pageUris.length) console.log("pageUriSEO:", pageUris.join(", "));

  const menu = [...new Set([...h.matchAll(/"label":"(Inicio|Productos|Contacto|M[^"]{0,8})"/g)].map((m) => m[1]))];
  if (menu.length) console.log("menu labels:", menu.join(", "));

  const products = [...new Set([...h.matchAll(/product-page\/([a-z0-9\-]+)/g)].map((m) => m[1]))];
  if (products.length) console.log("product slugs:", products.join(", "));

  const checks = {
    carrito: /CartIcon|ecom-platform-cart/i.test(h),
    login: /members-area|Iniciar sesi|Log In|login/i.test(h),
    formulario: /FormContainer|Enviar/i.test(h),
    mapa: /GoogleMap|google\.com\/maps/i.test(h),
    galeriaSlider: /SliderGallery|wixstores-client-gallery/i.test(h),
    selectorColor: /azul|blanco|terracota|gris perla/i.test(h),
    precio: /\$|ARS|price/i.test(h),
    addToCart: /AddToCart|add-to-cart/i.test(h),
    carruselProductos: /ArrowsNavigation|Anterior/i.test(h),
    redesFooter: /facebook\.com|twitter\.com|linkedin/i.test(h),
    blog: /blog-feed/i.test(h),
  };
  const active = Object.entries(checks).filter(([, v]) => v).map(([k]) => k);
  if (active.length) console.log("interacciones:", active.join(", "));
}
