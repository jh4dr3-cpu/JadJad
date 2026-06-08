// [AO-CHANGE] 2025-06-07 - Seccion Quienes somos (imagen Wix imageneswix)

import Image from "next/image";
import { aboutParagraphs, aboutTitle } from "@/lib/site";

export default function AboutSection() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 className="text-2xl font-bold text-stone-900 sm:text-3xl">{aboutTitle}</h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-stone-700">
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
    </section>
  );
}
