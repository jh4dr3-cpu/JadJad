// [AO-CHANGE] 2025-06-07 - Escribe archivos F2-F7 con UTF-8 valido
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

const files = {
  "app/acerca-de/page.tsx": `// [AO-CHANGE] 2025-06-07 - Pagina Acerca de (contenido Wix / lib/site.ts)

import type { Metadata } from "next";
import Image from "next/image";
import { aboutInstitutionalParagraph, aboutParagraphs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Acerca de",
  description:
    "Conoc\u00e9 a Rakenne: pinturas y revestimientos de calidad, asesoramiento profesional y compromiso con tu proyecto de remodelaci\u00f3n.",
};

export default function AcercaDePage() {
  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl">Acerca de</h1>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-stone-700">
            <p>{aboutInstitutionalParagraph}</p>
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-stone-100 shadow-md">
          <Image
            src="/images/about/quienes-somos.jpg"
            alt="Local Rakenne"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </div>
  );
}
`,
  "app/preguntas-frecuentes/page.tsx": `// [AO-CHANGE] 2025-06-07 - Pagina Preguntas frecuentes (replica Wix)

import type { Metadata } from "next";
import FaqAccordion, { type FaqItem } from "@/components/faq/FaqAccordion";
import faqData from "@/content/faq.json";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description:
    "Respuestas sobre devoluciones, productos defectuosos y entregas en Rakenne, tu tienda de pinturas de confianza.",
};

const faqItems = faqData as FaqItem[];

export default function PreguntasFrecuentesPage() {
  return (
    <div className="bg-stone-50 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl">Preguntas frecuentes</h1>
        <p className="mt-3 text-lg text-stone-600">Las respuestas que necesitas</p>
        <div className="mt-8">
          <FaqAccordion items={faqItems} />
        </div>
      </div>
    </div>
  );
}
`,
  "components/contact/ContactMap.tsx": `// [AO-CHANGE] 2025-06-07 - Mapa Google embebido (Buenos Aires; TODO direccion exacta en lib/site.ts)

import { mapEmbedUrl } from "@/lib/site";

export default function ContactMap() {
  return (
    <div className="overflow-hidden rounded-lg border border-stone-200 bg-stone-100 shadow-sm">
      <iframe
        title="Ubicacion Rakenne en Buenos Aires"
        src={mapEmbedUrl}
        className="h-72 w-full sm:h-80"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
`,
  "components/layout/ScrollToTop.tsx": `// [AO-CHANGE] 2025-06-07 - Boton flotante volver arriba (visible tras scroll > 300px)

"use client";

import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 300);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="fixed bottom-6 right-6 z-50 rounded-full border border-stone-200 bg-white p-3 shadow-lg transition-colors hover:bg-stone-50"
      aria-label="Volver arriba"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg className="h-5 w-5 text-stone-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}
`,
  "content/faq.json": JSON.stringify(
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
        question:
          "\u00bfTienen servicio de entrega para todos los productos que manejan?",
        answer:
          "La disponibilidad de entrega depende del producto, la zona y el volumen del pedido. Consultanos por contacto o email con tu direcci\u00f3n y el listado de productos; te confirmamos opciones de retiro o env\u00edo sin compromiso.",
      },
    ],
    null,
    2,
  ),
  "components/faq/FaqAccordion.tsx": `"use client";

// [AO-CHANGE] 2025-06-07 - Acordeon FAQ accesible (button + panel, aria-expanded)

import { useState } from "react";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-stone-200 rounded-lg border border-stone-200 bg-white shadow-sm">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = \`faq-panel-\${item.id}\`;
        const buttonId = \`faq-button-\${item.id}\`;

        return (
          <div key={item.id}>
            <h2>
              <button
                id={buttonId}
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-stone-900 transition-colors hover:bg-stone-50"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span>{item.question}</span>
                <span
                  className="shrink-0 text-amber-800 transition-transform duration-200"
                  aria-hidden="true"
                  style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                >
                  \u25bc
                </span>
              </button>
            </h2>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 pb-4 text-stone-700"
            >
              <p className="leading-relaxed">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
`,
};

for (const [relativePath, content] of Object.entries(files)) {
  const fullPath = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, { encoding: "utf8" });
  console.log("OK:", relativePath);
}
