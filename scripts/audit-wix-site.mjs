// [AO-CHANGE] 2025-06-07 - Auditoria estructura e interaccion sitio Wix
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");

const FILES = [
  { slug: "inicio", file: "_audit-home.html", url: "/rakenne" },
  { slug: "productos", file: "_audit-productos.html", url: "/rakenne/productos" },
  { slug: "contacto", file: "_audit-contacto.html", url: "/rakenne/contacto" },
  { slug: "mas", file: "_audit-mas.html", url: "/rakenne/mas" },
];

function decode(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&oacute;/g, "o")
    .replace(/&aacute;/g, "a")
    .replace(/&eacute;/g, "e")
    .replace(/&iacute;/g, "i")
    .replace(/&uacute;/g, "u")
    .replace(/&ntilde;/g, "n")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function extractNavItems(html) {
  const items = new Set();
  const re = /"label":"([^"]+)"[^}]*"link":\{[^}]*"href":"([^"]+)"[^}]*"type":"([^"]+)"/g;
  let m;
  while ((m = re.exec(html))) {
    items.add(JSON.stringify({ label: decode(m[1]), href: decode(m[2]), type: m[3] }));
  }
  return [...items].map(JSON.parse);
}

function extractPageTitle(html) {
  const t = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  return t ? decode(t[1].trim()) : "";
}

function extractForms(html) {
  const forms = [];
  const inputRe = /<(input|textarea|select)[^>]*(id|name|data-hook|aria-label)="([^"]*)"[^>]*>/gi;
  const labels = new Set();
  let m;
  while ((m = inputRe.exec(html))) {
    const tag = m[1].toLowerCase();
    const key = m[3];
    if (key && !key.startsWith("comp-") && key.length < 80) labels.add(`${tag}:${key}`);
  }
  // warmup data form fields
  const warmup = html.match(/wix-warmup-data[^>]*>([\s\S]*?)<\/script>/);
  if (warmup) {
    const fieldRe = /"(nombre|direccion|email|telefono|asunto|mensaje|name|address|phone|subject|message)"/gi;
    while ((m = fieldRe.exec(warmup[1]))) labels.add(`field:${m[1].toLowerCase()}`);
  }
  return [...labels];
}

function extractButtons(html) {
  const btns = new Set();
  const patterns = [
    />Enviar</gi,
    /aria-label="([^"]+)"/gi,
    /data-hook="([^"]*Button[^"]*)"/gi,
    /data-hook="([^"]*Arrow[^"]*)"/gi,
  ];
  if (/Enviar/i.test(html)) btns.add("Enviar (formulario)");
  if (/Anterior|Siguiente/i.test(html)) btns.add("Carrusel Anterior/Siguiente");
  if (/SCROLL_TO_TOP/i.test(html)) btns.add("Scroll to top");
  if (/comp-l6jm0heg/i.test(html)) btns.add("Menu hamburguesa mobile");
  return [...btns];
}

function extractProductNames(html) {
  const names = [];
  const re = /"title":"([^"]{3,60})"/g;
  let m;
  while ((m = re.exec(html))) {
    const t = decode(m[1]);
    if (/latex|texturada|granito|fondo|fijador|sellador|int\/ext|mg/i.test(t)) {
      if (!names.includes(t)) names.push(t);
    }
  }
  return names;
}

function extractExternalLinks(html) {
  const links = new Set();
  const re = /href="(https?:\/\/[^"]+)"/gi;
  let m;
  while ((m = re.exec(html))) {
    const u = decode(m[1]);
    if (!u.includes("wixsite.com/rakenne") && !u.includes("wix.com") && !u.includes("wixstatic")) {
      links.add(u);
    }
  }
  return [...links].slice(0, 20);
}

function extractSections(html) {
  const sections = [];
  if (/Rakenne, calidad y servicio/i.test(html)) sections.push("Hero");
  if (/bienvenida|Te damos la bienvenida/i.test(html)) sections.push("Bienvenida");
  if (/totalNumberOfProducts|ProductGrid|productos/i.test(html)) sections.push("Grid productos");
  if (/Qui[eé]nes somos/i.test(html)) sections.push("Quienes somos");
  if (/Ponte en contacto|contacto/i.test(html)) sections.push("Contacto");
  if (/Facebook|Twitter|LinkedIn/i.test(html)) sections.push("Footer redes");
  if (/Member|suscripci|pedidos|carrito|cart/i.test(html)) sections.push("Area miembros/tienda Wix");
  return sections;
}

function extractDynamicPages(html) {
  const pages = new Set();
  const re = /rakenne\.wixsite\.com\/rakenne\/([a-z0-9\-_/]+)/gi;
  let m;
  while ((m = re.exec(html))) {
    const p = m[1].replace(/\/$/, "");
    if (!p.includes("undefined")) pages.add("/" + p);
  }
  return [...pages].sort();
}

const report = { pages: [], allNav: new Set(), allDynamicRoutes: new Set(), globalInteractions: [] };

for (const f of FILES) {
  const p = path.join(root, f.file);
  if (!fs.existsSync(p)) {
    report.pages.push({ slug: f.slug, error: "HTML no descargado", url: f.url });
    continue;
  }
  const html = fs.readFileSync(p, "utf8");
  const nav = extractNavItems(html);
  nav.forEach((n) => report.allNav.add(JSON.stringify(n)));
  extractDynamicPages(html).forEach((r) => report.allDynamicRoutes.add(r));

  report.pages.push({
    slug: f.slug,
    url: `https://rakenne.wixsite.com${f.url}`,
    title: extractPageTitle(html),
    httpSize: fs.statSync(p).size,
    sections: extractSections(html),
    navItems: nav,
    products: extractProductNames(html),
    formFields: extractForms(html),
    buttons: extractButtons(html),
    externalLinks: extractExternalLinks(html),
    dynamicRoutes: extractDynamicPages(html),
  });
}

report.allNav = [...report.allNav].map(JSON.parse);
report.allDynamicRoutes = [...report.allDynamicRoutes].sort();

console.log(JSON.stringify(report, null, 2));
