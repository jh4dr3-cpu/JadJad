// [AO-CHANGE] 2025-06-07 - Genera gallery-manifest.json sin fs en runtime (deploy Vercel)
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const galleryRoot = path.join(root, "public", "images", "galeria");
const out = path.join(root, "content", "gallery-manifest.json");
const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

const manifest = {};

if (fs.existsSync(galleryRoot)) {
  for (const folder of fs.readdirSync(galleryRoot, { withFileTypes: true })) {
    if (!folder.isDirectory()) continue;
    const files = fs
      .readdirSync(path.join(galleryRoot, folder.name))
      .filter((file) => IMAGE_EXTENSIONS.includes(path.extname(file).toLowerCase()))
      .sort()
      .map((file) => `/images/galeria/${folder.name}/${file}`);
    manifest[folder.name] = files;
  }
}

fs.writeFileSync(out, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
console.log("OK content/gallery-manifest.json", Object.keys(manifest));
