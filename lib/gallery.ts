// [AO-CHANGE] 2025-06-07 - Lectura de imagenes de galeria desde public/

import fs from "fs";
import path from "path";

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

export function getGalleryImages(folder: string | null): string[] {
  if (!folder) {
    return [];
  }

  const galleryPath = path.join(
    process.cwd(),
    "public",
    "images",
    "galeria",
    folder,
  );

  if (!fs.existsSync(galleryPath)) {
    return [];
  }

  return fs
    .readdirSync(galleryPath)
    .filter((file) =>
      IMAGE_EXTENSIONS.includes(path.extname(file).toLowerCase()),
    )
    .sort()
    .map((file) => `/images/galeria/${folder}/${file}`);
}
