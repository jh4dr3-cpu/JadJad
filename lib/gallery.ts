// [AO-CHANGE] 2025-06-07 - Galeria estatica (sin fs; evita bundle public/ en Vercel)

import galleryManifest from "@/content/gallery-manifest.json";

type GalleryManifest = Record<string, string[]>;

const manifest = galleryManifest as GalleryManifest;

export function getGalleryImages(folder: string | null): string[] {
  if (!folder) return [];
  return manifest[folder] ?? [];
}
