// [AO-CHANGE] 2025-06-07 - Reescribe archivos con UTF-8 valido
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

const siteTs = `// [AO-CHANGE] 2025-06-07 - Constantes y textos del sitio Rakenne (fuente: PROYECTO-WEB.md)

export const siteName = "Rakenne";

export const tagline = "Tu Tienda online de pinturas de confianza";

export const email = "compras@rakenne.com.ar";

export const heroTitle = "Rakenne, calidad y servicio";

export const heroSubtitle = tagline;

export const welcomeText =
  "Te damos la bienvenida a Rakenne. Nuestros clientes han podido disfrutar de la gama de productos de dise\u00f1o, la \u00f3ptima calidad que ofrecemos, y del excelente servicio al cliente que brindamos, todo al mejor precio. No importa qu\u00e9 sea lo que buscas, nuestros profesionales te ayudar\u00e1n.";

export const aboutTitle = "\u00bfQui\u00e9nes somos?";

export const aboutParagraphs = [
  "En Rakenne ofrecemos a nuestros clientes los productos de la m\u00e1s alta calidad, los mejores suministros del mercado y un excelente servicio al cliente en todas las etapas del proceso de compra y entrega.",
  "Estamos comprometidos a ayudarte a realizar tu proyecto de remodelaci\u00f3n, desde grandes obras hasta peque\u00f1as reparaciones. Echa un vistazo a nuestro inventario y encuentra lo que necesitas.",
];

export const contactIntro =
  "No dudes en contactarnos si tienes cualquier pregunta, comentario o petici\u00f3n especial. Queremos saber de ti y ayudarte en lo que necesites.";

export const aboutInstitutionalParagraph =
  "Rakenne es una empresa dedicada a la comercializaci\u00f3n de pinturas y revestimientos de calidad para profesionales y particulares en Argentina.";

// TODO: reemplazar con embed de direccion exacta cuando el cliente la confirme
export const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d210146.68168877412!2d-58.57338322545444!3d-34.61536258899409!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccaca31bb32df%3A0xb5bbfbcb6bcdf917!2sBuenos%20Aires%2C%20CABA!5e0!3m2!1ses!2sar!4v1717785600000!5m2!1ses!2sar";

// TODO: reemplazar "#" con URLs reales de Facebook, Twitter/X y LinkedIn del cliente
export const socialLinks = {
  facebook: "#",
  twitter: "#",
  linkedin: "#",
} as const;

export const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/productos", label: "Productos" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const moreLinks = [
  { href: "/acerca-de", label: "Acerca de" },
  { href: "/preguntas-frecuentes", label: "Preguntas frecuentes" },
] as const;
`;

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

function writeUtf8(relativePath, content) {
  const fullPath = path.join(root, relativePath);
  fs.writeFileSync(fullPath, content, { encoding: "utf8" });
  console.log("OK:", relativePath);
}

writeUtf8("lib/site.ts", siteTs);
// products.json: usar scripts/write-products-json.mjs como fuente de verdad

const contactFormPath = path.join(root, "components/contact/ContactForm.tsx");
let contactForm = fs.readFileSync(contactFormPath, "utf8");
contactForm = contactForm
  .replace(/Ingresa un email valido\./g, "Ingres\u00e1 un email v\u00e1lido.")
  .replace(/La direccion es obligatoria\./g, "La direcci\u00f3n es obligatoria.")
  .replace(/label="Direccion"/g, 'label="Direcci\u00f3n"')
  .replace(/El telefono es obligatorio\./g, "El tel\u00e9fono es obligatorio.")
  .replace(/label="Telefono"/g, 'label="Tel\u00e9fono"')
  .replace(
    /<p className="text-lg font-semibold">[^<]*<\/p>/,
    '<p className="text-lg font-semibold">\u00a1Gracias por tu mensaje!</p>',
  );
fs.writeFileSync(contactFormPath, contactForm, { encoding: "utf8" });
console.log("OK: components/contact/ContactForm.tsx");

const apiRoutePath = path.join(root, "app/api/contact/route.ts");
let apiRoute = fs.readFileSync(apiRoutePath, "utf8");
apiRoute = apiRoute
  .replace(/La direccion es obligatoria\./g, "La direcci\u00f3n es obligatoria.")
  .replace(/Email invalido\./g, "Email inv\u00e1lido.")
  .replace(/El telefono es obligatorio\./g, "El tel\u00e9fono es obligatorio.")
  .replace(/Envio mock/g, "Env\u00edo mock")
  .replace(/Direccion:/g, "Direcci\u00f3n:")
  .replace(/Telefono:/g, "Tel\u00e9fono:");
fs.writeFileSync(apiRoutePath, apiRoute, { encoding: "utf8" });
console.log("OK: app/api/contact/route.ts");

const faqJson = JSON.stringify(
  [
    {
      id: "devoluciones",
      question: "\u00bfCu\u00e1l es su pol\u00edtica de devoluciones?",
      answer:
        "Las devoluciones se eval\u00faan caso por caso seg\u00fan el estado del producto y el comprobante de compra. Contactanos por el formulario o por email indicando el motivo y los datos del pedido; te responderemos con los pasos a seguir.",
    },
    {
      id: "defectos",
      question:
        "\u00bfQu\u00e9 pasa si el producto que orden\u00e9 tiene alg\u00fan defecto, no es lo que orden\u00e9 o est\u00e1 da\u00f1ado?",
      answer:
        "Si recib\u00eds un producto defectuoso, incorrecto o da\u00f1ado, escribinos dentro de los primeros d\u00edas con fotos del envase y del lote. Revisamos el caso y coordinamos el reemplazo o la soluci\u00f3n que corresponda seg\u00fan nuestras condiciones comerciales.",
    },
    {
      id: "entrega",
      question: "\u00bfTienen servicio de entrega para todos los productos que manejan?",
      answer:
        "La disponibilidad de entrega depende del producto, la zona y el volumen del pedido. Consultanos por contacto o email con tu direcci\u00f3n y el listado de productos; te confirmamos opciones de retiro o env\u00edo sin compromiso.",
    },
  ],
  null,
  2,
);
writeUtf8("content/faq.json", `${faqJson}\n`);
