// [AO-CHANGE] 2025-06-07 - Galeria de imagenes de aplicacion

import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
  if (images.length === 0) {
    return (
      <p className="text-sm text-stone-500">
        Galeria de aplicacion proximamente disponible.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((src) => (
        <div
          key={src}
          className="relative aspect-[4/3] overflow-hidden rounded-lg bg-stone-100"
        >
          <Image
            src={src}
            alt={`${productName} - aplicacion`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      ))}
    </div>
  );
}
