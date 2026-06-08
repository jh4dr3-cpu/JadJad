// [AO-CHANGE] 2025-06-07 - products.json UTF-8 con rutas Wix
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), "../content/products.json");

const products = [
  {
    slug: "latex-acrilico",
    name: "L\u00e1tex Acr\u00edlico",
    category: "Int/Ext",
    shortDescription:
      "Pintura l\u00e1tex acr\u00edlica de alta calidad para interiores y exteriores.",
    cardImage: "/images/productos/latex-acrilico.png",
    galleryFolder: null,
  },
  {
    slug: "pintura-texturada",
    name: "Pintura Texturada",
    category: "Especial / Decorativo",
    shortDescription: "Acabado texturado decorativo para muros interiores y exteriores.",
    cardImage: "/images/productos/pintura-texturada.jpg",
    galleryFolder: "texturada",
  },
  {
    slug: "revestimiento-granito",
    name: "Revestimiento Granito Color",
    category: "Apto texturas",
    shortDescription: "Revestimiento con aspecto granito para fachadas y muros.",
    cardImage: "/images/productos/revestimiento-granito.jpg",
    galleryFolder: "granito",
  },
  {
    slug: "fondo-mg",
    name: "Fondo MG",
    category: "Complemento",
    shortDescription: "Fondo preparador para sistema microgranito.",
    cardImage: "/images/productos/fondo-mg.png",
    galleryFolder: "microgranito",
  },
  {
    slug: "fijador-sellador",
    name: "Fijador/Sellador al agua",
    category: "Complemento",
    shortDescription: "Fijador y sellador al agua para preparaci\u00f3n de superficies.",
    cardImage: "/images/productos/fijador-sellador.png",
    galleryFolder: null,
  },
];

fs.writeFileSync(out, `${JSON.stringify(products, null, 2)}\n`, "utf8");
console.log("OK content/products.json");
