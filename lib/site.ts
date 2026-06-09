// [AO-CHANGE] 2025-06-07 - Constantes y textos del sitio Rakenne (fuente: PROYECTO-WEB.md)

export const siteName = "Rakenne";

export const tagline = "Tu Tienda online de pinturas de confianza";

export const email = "compras@rakenne.com.ar";

export const heroTitle = "Rakenne, calidad y servicio";

export const heroSubtitle = tagline;

export const welcomeText =
  "Te damos la bienvenida a Rakenne. Nuestros clientes han podido disfrutar de la gama de productos de diseño, la óptima calidad que ofrecemos, y del excelente servicio al cliente que brindamos, todo al mejor precio. No importa qué sea lo que buscas, nuestros profesionales te ayudarán.";

export const aboutTitle = "¿Quiénes somos?";

export const aboutParagraphs = [
  "En Rakenne ofrecemos a nuestros clientes los productos de la más alta calidad, los mejores suministros del mercado y un excelente servicio al cliente en todas las etapas del proceso de compra y entrega.",
  "Estamos comprometidos a ayudarte a realizar tu proyecto de remodelación, desde grandes obras hasta pequeñas reparaciones. Echa un vistazo a nuestro inventario y encuentra lo que necesitas.",
];

export const contactIntro =
  "No dudes en contactarnos si tienes cualquier pregunta, comentario o petición especial. Queremos saber de ti y ayudarte en lo que necesites.";

export const aboutInstitutionalParagraph =
  "Rakenne es una empresa dedicada a la comercialización de pinturas y revestimientos de calidad para profesionales y particulares en Argentina.";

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
