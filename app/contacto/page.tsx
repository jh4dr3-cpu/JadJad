// [AO-CHANGE] 2025-06-07 - Pagina de contacto con formulario y mapa embebido

import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import ContactMap from "@/components/contact/ContactMap";
import { contactIntro, email } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta a Rakenne para consultas sobre pinturas, productos y proyectos de remodelación.",
};

export default function ContactoPage() {
  return (
    <div className="bg-stone-50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl">Contacto</h1>
        <p className="mt-4 max-w-3xl text-stone-700">{contactIntro}</p>
        <p className="mt-2 text-sm text-stone-600">
          <a href={`mailto:${email}`} className="font-medium text-amber-800 hover:underline">
            {email}
          </a>
        </p>
        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
            <ContactForm />
          </div>
          <ContactMap />
        </div>
      </div>
    </div>
  );
}
