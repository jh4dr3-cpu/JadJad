// [AO-CHANGE] 2025-06-07 - Pagina Preguntas frecuentes (replica Wix)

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
