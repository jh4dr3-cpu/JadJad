"use client";

// [AO-CHANGE] 2025-06-07 - Carrusel horizontal de 5 productos en inicio (flechas Anterior/Siguiente)

import ProductCard from "@/components/productos/ProductCard";
import type { Product } from "@/lib/products";
import { useRef } from "react";

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByCard(direction: "prev" | "next") {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-carousel-card]");
    const gap = 24;
    const step = (card?.offsetWidth ?? track.clientWidth) + gap;
    track.scrollBy({ left: direction === "next" ? step : -step, behavior: "smooth" });
  }

  return (
    <section className="bg-stone-50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-8 text-center text-2xl font-bold text-stone-900 sm:text-3xl">
          Nuestros productos
        </h2>
        <div className="relative">
          <button
            type="button"
            className="absolute -left-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-stone-200 bg-white p-2 shadow-md transition-colors hover:bg-stone-50 sm:flex"
            aria-label="Anterior"
            onClick={() => scrollByCard("prev")}
          >
            <svg className="h-5 w-5 text-stone-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {products.map((product) => (
              <div
                key={product.slug}
                data-carousel-card
                className="w-full shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(20%-19.2px)]"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          <button
            type="button"
            className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-stone-200 bg-white p-2 shadow-md transition-colors hover:bg-stone-50 sm:flex"
            aria-label="Siguiente"
            onClick={() => scrollByCard("next")}
          >
            <svg className="h-5 w-5 text-stone-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        <div className="mt-4 flex justify-center gap-3 sm:hidden">
          <button
            type="button"
            className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-sm"
            aria-label="Anterior"
            onClick={() => scrollByCard("prev")}
          >
            Anterior
          </button>
          <button
            type="button"
            className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-sm"
            aria-label="Siguiente"
            onClick={() => scrollByCard("next")}
          >
            Siguiente
          </button>
        </div>
      </div>
    </section>
  );
}
