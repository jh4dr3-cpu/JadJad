// [AO-CHANGE] 2025-06-07 - Listado de productos

import type { Metadata } from "next";
import ProductCard from "@/components/productos/ProductCard";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Productos",
  description:
    "Catalogo de pinturas Rakenne: latex acrilico, texturada, revestimiento granito y complementos.",
};

export default function ProductosPage() {
  const products = getProducts();

  return (
    <div className="bg-stone-50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h1 className="mb-8 text-3xl font-bold text-stone-900 sm:text-4xl">Productos</h1>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
