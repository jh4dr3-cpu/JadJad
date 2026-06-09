// [AO-CHANGE] 2025-06-07 - products.json UTF-8; descripciones copiadas de paginas Wix (rakenne.wixsite.com)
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
      "Pintura l\u00e1tex mate premium para interiores y exteriores, alto poder cubriente.",
    description:
      "Pintura al l\u00e1tex de acabado mate. Calidad PREMIUM, el m\u00e1s alto poder cubriente y una excelente resistencia a la intemperie.\n\nIdeal para pintar tanto superficies exteriores como para decorar ambientes de interior.\n\nApto para aplicar sobre revoque, hormig\u00f3n, ladrillo, mamposter\u00eda, yeso y paneles pre-construidos, nuevas o previamente pintadas. De muy f\u00e1cil aplicaci\u00f3n, con excelente nivelaci\u00f3n y delicada terminaci\u00f3n.",
    cardImage: "/images/productos/latex-acrilico.png",
    galleryFolder: null,
  },
  {
    slug: "pintura-texturada",
    name: "Pintura Texturada",
    category: "Especial / Decorativo",
    shortDescription:
      "Pintura l\u00e1tex texturada, gran poder cubriente y resistencia a la intemperie.",
    description:
      "Pintura al l\u00e1tex de acabado TEXTURADO, de gran poder cubriente y excelente resistencia a la intemperie.\n\nIdeal para pintar superficies exteriores e interiores.\n\nEs apto para aplicar sobre revoque, hormig\u00f3n, ladrillo, mamposter\u00eda, yeso y paneles pre-construidos.\n\nSe aplica a rodillo, muy f\u00e1cilmente, dejando una superficie con una delicada terminaci\u00f3n TEXTURADA.\n\nEs lijable.",
    cardImage: "/images/productos/pintura-texturada.jpg",
    galleryFolder: "texturada",
  },
  {
    slug: "revestimiento-granito",
    name: "Revestimiento Granito Color",
    category: "Apto texturas",
    shortDescription:
      "Revestimiento el\u00e1stico con terminaci\u00f3n granulada para interiores y exteriores.",
    description:
      "Revestimiento el\u00e1stico y resistente a la intemperie que aplicado en alto espesor protege y decora sustituyendo al sistema tradicional de revoque fino m\u00e1s pintura.\n\nTiene una terminaci\u00f3n elegante, de coloraci\u00f3n granulada, que la hace diferente a cualquier otro tipo de revestimiento, convirti\u00e9ndose en una muy interesante herramienta para decorar sus ambientes y exteriores con un toque personal e innovador.\n\nIndicado para interiores y exteriores tanto en obras nuevas como en refacciones. Puede ser aplicado sobre concreto, revoque, ladrillo, bloques, superficies met\u00e1licas, etc.",
    cardImage: "/images/productos/revestimiento-granito.jpg",
    galleryFolder: "granito",
  },
  {
    slug: "fondo-mg",
    name: "Fondo MG",
    category: "Complemento",
    shortDescription: "Base texturada para homogeneizar superficies antes de microgranito.",
    description:
      "Pintura al l\u00e1tex de acabado finamente TEXTURADO, de gran poder cubriente.\n\nEs apto para aplicar sobre revoque, hormig\u00f3n, ladrillo, mamposter\u00eda, yeso y paneles pre-construidos.\n\nSe aplica a rodillo, muy f\u00e1cilmente, dejando una superficie con una delicada terminaci\u00f3n TEXTURADA.\n\nSe utiliza como base para homogeneizar el fondo en superficies previamente a ser pintadas con RAKENNE PINTURA MICROGRANITO.",
    cardImage: "/images/productos/fondo-mg.png",
    galleryFolder: "microgranito",
  },
  {
    slug: "fijador-sellador",
    name: "Fijador/Sellador al agua",
    category: "Complemento",
    shortDescription:
      "Fijador y sellador incoloro al agua para preparaci\u00f3n de superficies.",
    description:
      "RAKENNE FIJADOR - SELLADOR es un producto incoloro que fija, sella y uniforma la absorci\u00f3n de las superficies de yeso, enduido pl\u00e1stico, revoque, hormig\u00f3n, ladrillos, bloques, paneles pre-construidos, etc.\n\nDestinado a preparar las paredes que ser\u00e1n luego pintadas o empapeladas.\n\nApto para uso interior y exterior.",
    cardImage: "/images/productos/fijador-sellador.png",
    galleryFolder: null,
  },
];

fs.writeFileSync(out, `${JSON.stringify(products, null, 2)}\n`, "utf8");
console.log("OK content/products.json");
