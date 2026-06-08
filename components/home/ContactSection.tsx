// [AO-CHANGE] 2025-06-07 - Seccion de contacto embebida en inicio

import ContactForm from "@/components/contact/ContactForm";
import { contactIntro, email } from "@/lib/site";

export default function ContactSection() {
  return (
    <section className="bg-stone-50 py-12 sm:py-16" id="contacto">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center text-2xl font-bold text-stone-900 sm:text-3xl">Contacto</h2>
        <p className="mt-4 text-center text-stone-700">{contactIntro}</p>
        <p className="mt-2 text-center text-sm text-stone-600">
          <a href={`mailto:${email}`} className="font-medium text-amber-800 hover:underline">
            {email}
          </a>
        </p>
        <div className="mt-8 rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
