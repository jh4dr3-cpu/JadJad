// [AO-CHANGE] 2025-06-07 - Hero con imagen casa2-edited del Wix (imageneswix)

import Image from "next/image";
import { heroSubtitle, heroTitle } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative min-h-[320px] w-full overflow-hidden sm:min-h-[420px] lg:min-h-[520px]">
      <Image
        src="/images/hero/hero-casa2-edited.jpg"
        alt="Rakenne pinturas"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-stone-900/50" />
      <div className="relative mx-auto flex h-full max-w-6xl items-center px-4 py-20 sm:px-6 sm:py-28">
        <div className="max-w-2xl text-white">
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {heroTitle}
          </h1>
          <p className="mt-4 text-lg text-stone-100 sm:text-xl">{heroSubtitle}</p>
        </div>
      </div>
    </section>
  );
}
