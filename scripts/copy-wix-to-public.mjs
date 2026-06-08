// [AO-CHANGE] 2025-06-07 - Copia imagenes Wix etiquetadas a public/images
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, "..");
const wixDir = path.join(projectRoot, "..", "imageneswix", "etiquetadas");
const publicDir = path.join(projectRoot, "public");

const COPIES = [
  { src: "logo-rakenne.png", dst: "images/logo/logo.png" },
  { src: "hero-casa2-edited.jpg", dst: "images/hero/hero-casa2-edited.jpg" },
  { src: "seccion-quienes-somos.jpg", dst: "images/about/quienes-somos.jpg" },
  { src: "producto-latex-acrilico.png", dst: "images/productos/latex-acrilico.png" },
  { src: "producto-pintura-texturada.jpg", dst: "images/productos/pintura-texturada.jpg" },
  {
    src: "producto-revestimiento-granito.jpg",
    dst: "images/productos/revestimiento-granito.jpg",
  },
  { src: "producto-fondo-mg-fijador.png", dst: "images/productos/fondo-mg.png" },
  { src: "producto-fondo-mg-fijador.png", dst: "images/productos/fijador-sellador.png" },
  { src: "icono-facebook.png", dst: "images/social/facebook.png" },
  { src: "icono-linkedin.png", dst: "images/social/linkedin.png" },
  { src: "icono-twitter.png", dst: "images/social/twitter.png" },
];

function ensureDir(filePath) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function copyFile(srcName, dstRel) {
  const src = path.join(wixDir, srcName);
  const dst = path.join(publicDir, dstRel);

  if (!fs.existsSync(src)) {
    throw new Error(`Falta en imageneswix/etiquetadas: ${srcName}`);
  }

  ensureDir(dst);
  fs.copyFileSync(src, dst);
  console.log(`OK ${dstRel}`);
}

console.log("Origen:", wixDir);
console.log("Destino:", path.join(publicDir, "images"));
console.log("");

for (const item of COPIES) {
  copyFile(item.src, item.dst);
}

console.log("\nCopia Wix -> public completada.");
