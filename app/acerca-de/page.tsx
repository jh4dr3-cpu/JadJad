// [AO-CHANGE] 2025-06-07 - Pagina Acerca de (contenido Wix / lib/site.ts)

import type { Metadata } from "next";
import Image from "next/image";
import { aboutInstitutionalParagraph, aboutParagraphs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Acerca de",
  description:
    "Conocé a Rakenne: pinturas y revestimientos de calidad, asesoramiento profesional y compromiso con tu proyecto de remodelación.",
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
