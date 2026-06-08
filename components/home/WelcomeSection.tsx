// [AO-CHANGE] 2025-06-07 - Seccion de bienvenida

import { welcomeText } from "@/lib/site";

export default function WelcomeSection() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="text-base leading-relaxed text-stone-700 sm:text-lg">{welcomeText}</p>
      </div>
    </section>
  );
}
