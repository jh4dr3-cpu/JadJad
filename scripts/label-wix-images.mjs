// [AO-CHANGE] 2025-06-07 - Etiqueta imagenes Wix con nombres semanticos
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../imageneswix");
const mejoradas = path.join(root, "mejoradas");
const etiquetadas = path.join(root, "etiquetadas");

const MAP = [
  { id: "9820070b8da945ceb65985a0a410287a", name: "logo-rakenne.png" },
  { id: "a0c03cf35b2c4f8fa448c46dcc625edd", name: "hero-casa2-edited.jpg" },
  { id: "9850b9cad2e3423d8a034323a520879e", name: "fondo-seccion-01.jpg" },
  { id: "9fb96a5cf5bf4d0a8e3393bebe99be6d", name: "fondo-seccion-02.jpg" },
  { id: "91bbf6172899422ab9800d84e755af4e", name: "fondo-seccion-03.jpg" },
  { id: "0aeb435be5a146528114b2372a73a550", name: "producto-latex-acrilico.png" },
  { id: "da2eca963f204af2859aec5c61407b1e", name: "producto-pintura-texturada.jpg" },
  { id: "ebaaae29ae3240baa7371ab73a9f9d3b", name: "producto-revestimiento-granito.jpg" },
  { id: "968af0ec8ec0415a86d28a12af38d228", name: "producto-fondo-mg-fijador.png" },
  { id: "e12a42e89a57407fb8bdc5467a4666a8", name: "seccion-quienes-somos.jpg" },
  { id: "0fdef751204647a3bbd7eaa2827ed4f9", name: "icono-facebook.png" },
  { id: "6ea5b4a88f0b4f91945b40499aa0af00", name: "icono-linkedin.png" },
  { id: "c7d035ba85f6486680c2facedecdcf4d", name: "icono-twitter.png" },
];

if (!fs.existsSync(etiquetadas)) fs.mkdirSync(etiquetadas, { recursive: true });

const files = fs.readdirSync(mejoradas);
let copied = 0;

for (const item of MAP) {
  const source = files.find((f) => f.includes(item.id.split("_").pop().slice(0, 12)));
  if (!source) {
    console.warn("No encontrado:", item.name, item.id);
    continue;
  }
  const ext = path.extname(source);
  const dest = path.join(etiquetadas, item.name.replace(/\.[^.]+$/, "") + ext);
  fs.copyFileSync(path.join(mejoradas, source), dest);
  copied += 1;
  console.log("OK", item.name, "<-", source);
}

const mapeo = [
  "MAPEO IMAGENES WIX -> USO EN SITIO",
  "===================================",
  "",
  "logo-rakenne.png          -> Header / favicon base",
  "hero-casa2-edited.jpg     -> Hero principal (casa2_edited.jpg del Wix)",
  "fondo-seccion-01.jpg      -> Fondo decorativo seccion 1",
  "fondo-seccion-02.jpg      -> Fondo decorativo seccion 2",
  "fondo-seccion-03.jpg      -> Fondo decorativo seccion 3",
  "producto-latex-acrilico.png",
  "producto-pintura-texturada.jpg",
  "producto-revestimiento-granito.jpg",
  "producto-fondo-mg-fijador.png  -> Wix usa la misma imagen para Fondo MG y Fijador",
  "seccion-quienes-somos.jpg -> Imagen lateral Quienes somos",
  "icono-facebook.png / icono-linkedin.png / icono-twitter.png",
  "",
  `Copiadas a etiquetadas/: ${copied}/${MAP.length}`,
];

fs.writeFileSync(path.join(root, "MAPEO.txt"), mapeo.join("\n"), "utf8");
console.log("\n" + mapeo.join("\n"));
