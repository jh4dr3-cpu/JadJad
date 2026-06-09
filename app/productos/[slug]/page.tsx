// [AO-CHANGE] 2025-06-07 - Detalle de producto con galeria

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/productos/ProductGallery";
import { publicAssetExists } from "@/lib/assets";
import { getGalleryImages } from "@/lib/gallery";
import { getProductBySlug, getProducts } from "@/lib/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Producto no encontrado" };
  }

  return {
    title: product.name,
    description: product.shortDescription || product.description.slice(0, 160),
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const galleryImages = getGalleryImages(product.galleryFolder);
  const canImage = `/images/latas/${product.slug}.png`;
  const hasCanImage = publicAssetExists(canImage);

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Link
          href="/productos"
          className="mb-6 inline-block text-sm font-medium text-amber-800 hover:underline"
        >
          &larr; Volver a productos
        </Link>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-stone-100">
            <Image
              src={product.cardImage}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          <div>
            <span className="text-sm font-medium uppercase tracking-wide text-amber-800">
              {product.category}
            </span>
            <h1 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">{product.name}</h1>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-stone-700 whitespace-pre-line">
              {product.description}
            </div>
            <Link
              href="/contacto"
              className="mt-8 inline-block rounded-md bg-amber-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-900"
            >
              Consultar
            </Link>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="mb-6 text-xl font-semibold text-stone-900">Galeria de aplicacion</h2>
          <ProductGallery images={galleryImages} productName={product.name} />
        </section>

        {hasCanImage && (
          <section className="mt-12">
            <h2 className="mb-6 text-xl font-semibold text-stone-900">Presentacion</h2>
            <div className="relative mx-auto aspect-[3/4] max-w-xs overflow-hidden rounded-lg bg-stone-100">
              <Image
                src={canImage}
                alt={`Lata ${product.name}`}
                fill
                className="object-contain p-4"
                sizes="320px"
              />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
