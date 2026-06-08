// [AO-CHANGE] 2025-06-07 - Descarga y mejora imagenes del sitio Wix
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "../..");
const outBase = path.join(root, "imageneswix");
const origDir = path.join(outBase, "originales");
const mejoradasDir = path.join(outBase, "mejoradas");

const PAGES = [
  "https://rakenne.wixsite.com/rakenne",
  "https://rakenne.wixsite.com/rakenne/productos",
  "https://rakenne.wixsite.com/rakenne/contacto",
];

const URL_PATTERNS = [
  /https?:\/\/static\.wixstatic\.com\/media\/[a-zA-Z0-9_~.-]+/g,
  /https?:\/\/static\.wixstatic\.com\/[^"'\s)]+/g,
];

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function normalizeUrl(raw) {
  let url = raw
    .replace(/\\u0026/g, "&")
    .replace(/&amp;/g, "&")
    .replace(/%7E/g, "~")
    .split(/[\s"'<>]/)[0];

  if (!url.includes("static.wixstatic.com/media/")) return null;

  // Extraer solo el archivo base: .../media/<id>.<ext>
  const mediaMatch = url.match(
    /https?:\/\/static\.wixstatic\.com\/media\/([a-zA-Z0-9._~-]+\.(?:jpe?g|png|webp|gif))/i,
  );
  if (!mediaMatch) return null;

  const base = `https://static.wixstatic.com/media/${mediaMatch[1]}`;
  if (/\.(svg|ico)$/i.test(base)) return null;
  return base;
}

function extractUrlsFromHtml(html) {
  const urls = new Map();
  for (const pattern of URL_PATTERNS) {
    for (const match of html.match(pattern) ?? []) {
      const normalized = normalizeUrl(match);
      if (normalized) {
        const id = normalized.split("/media/")[1];
        urls.set(id, normalized);
      }
    }
  }
  return [...urls.values()];
}

async function fetchHtml(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res.text();
}

function slugify(name) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function extFromContentType(ct, url) {
  if (ct?.includes("png")) return ".png";
  if (ct?.includes("webp")) return ".webp";
  if (ct?.includes("gif")) return ".gif";
  if (ct?.includes("jpeg") || ct?.includes("jpg")) return ".jpg";
  const m = url.match(/\.(jpe?g|png|webp|gif)(\?|$)/i);
  return m ? `.${m[1].toLowerCase().replace("jpeg", "jpg")}` : ".jpg";
}

async function downloadImage(url, index) {
  const headers = {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    Referer: "https://rakenne.wixsite.com/",
    Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
  };

  let res = await fetch(url, { headers });
  if (!res.ok) {
    const alt = url.replace(/~mv2\.(jpe?g|png|webp)$/i, ".$1");
    if (alt !== url) res = await fetch(alt, { headers });
  }
  if (!res.ok) throw new Error(`Download failed ${res.status}`);

  const buffer = Buffer.from(await res.arrayBuffer());
  const ct = res.headers.get("content-type") ?? "";
  const id = url.split("/media/")[1]?.split("/")[0] ?? `img-${index}`;
  const ext = extFromContentType(ct, url);
  const baseName = slugify(id) || `img-${index}`;
  const fileName = `${String(index).padStart(3, "0")}-${baseName}${ext}`;
  const outPath = path.join(origDir, fileName);

  fs.writeFileSync(outPath, buffer);
  return { outPath, fileName, buffer, url };
}

async function enhanceImage(inputPath, outputPath) {
  const img = sharp(inputPath);
  const meta = await img.metadata();

  let pipeline = img
    .rotate()
    .sharpen({ sigma: 0.8, m1: 0.5, m2: 0.25 })
    .normalize()
    .modulate({ saturation: 1.05 });

  const minWidth = 1600;
  if ((meta.width ?? 0) < minWidth && (meta.width ?? 0) > 0) {
    const scale = Math.min(2, minWidth / meta.width);
    pipeline = pipeline.resize({
      width: Math.round(meta.width * scale),
      withoutEnlargement: false,
      kernel: sharp.kernel.lanczos3,
    });
  }

  const ext = path.extname(outputPath).toLowerCase();
  if (ext === ".png") {
    await pipeline.png({ compressionLevel: 6 }).toFile(outputPath);
  } else if (ext === ".webp") {
    await pipeline.webp({ quality: 92 }).toFile(outputPath);
  } else {
    await pipeline.jpeg({ quality: 92, mozjpeg: true }).toFile(outputPath);
  }

  const outMeta = await sharp(outputPath).metadata();
  return outMeta;
}

async function main() {
  ensureDir(origDir);
  ensureDir(mejoradasDir);

  const allUrls = new Set();

  for (const page of PAGES) {
    console.log(`Escaneando: ${page}`);
    try {
      const html = await fetchHtml(page);
      const urls = extractUrlsFromHtml(html);
      urls.forEach((u) => allUrls.add(u));
      console.log(`  -> ${urls.length} URLs en esta pagina`);
    } catch (err) {
      console.warn(`  AVISO: ${err.message}`);
    }
  }

  // Tambien parsear HTML guardado localmente si existe
  for (const local of ["_wix-home.html", "_wix-productos.html", "_wix-contacto.html"]) {
    const p = path.join(root, local);
    if (fs.existsSync(p)) {
      const urls = extractUrlsFromHtml(fs.readFileSync(p, "utf8"));
      urls.forEach((u) => allUrls.add(u));
    }
  }

  const urlList = [...allUrls].sort();
  console.log(`\nTotal URLs unicas: ${urlList.length}`);

  const manifest = [];
  let index = 1;

  for (const url of urlList) {
    const id = url.split("/media/")[1] ?? `img-${index}`;
    const existing = fs
      .readdirSync(origDir)
      .find((f) => f.includes(slugify(id.split(".")[0])));
    if (existing) {
      const outPath = path.join(origDir, existing);
      const mejoradaPath = path.join(mejoradasDir, existing);
      if (!fs.existsSync(mejoradaPath)) {
        await enhanceImage(outPath, mejoradaPath);
      }
      const meta = await sharp(mejoradaPath).metadata();
      manifest.push({
        index,
        fileName: existing,
        url,
        originalBytes: fs.statSync(outPath).size,
        mejoradaBytes: fs.statSync(mejoradaPath).size,
        width: meta.width,
        height: meta.height,
        cached: true,
      });
      console.log(`CACHE ${existing}`);
      index += 1;
      continue;
    }

    try {
      const { outPath, fileName } = await downloadImage(url, index);
      const mejoradaPath = path.join(mejoradasDir, fileName);
      const meta = await enhanceImage(outPath, mejoradaPath);

      manifest.push({
        index,
        fileName,
        url,
        originalBytes: fs.statSync(outPath).size,
        mejoradaBytes: fs.statSync(mejoradaPath).size,
        width: meta.width,
        height: meta.height,
      });

      console.log(`OK ${fileName} (${meta.width}x${meta.height})`);
      index += 1;
    } catch (err) {
      console.warn(`FALTA [${index}] ${url.slice(0, 80)}... -> ${err.message}`);
      manifest.push({ index, url, error: err.message });
      index += 1;
    }
  }

  const report = {
    fecha: new Date().toISOString(),
    paginas: PAGES,
    totalUrls: urlList.length,
    descargadas: manifest.filter((m) => !m.error).length,
    fallidas: manifest.filter((m) => m.error).length,
    archivos: manifest,
  };

  fs.writeFileSync(
    path.join(outBase, "manifest.json"),
    JSON.stringify(report, null, 2),
    "utf8",
  );

  fs.writeFileSync(
    path.join(outBase, "INVENTARIO.txt"),
    [
      "INVENTARIO IMAGENES WIX - Rakenne",
      "================================",
      `Fecha: ${report.fecha}`,
      `URLs encontradas: ${report.totalUrls}`,
      `Descargadas OK: ${report.descargadas}`,
      `Fallidas: ${report.fallidas}`,
      "",
      "Carpetas:",
      "  originales/  - descarga directa del Wix",
      "  mejoradas/   - sharpen + normalize + upscale suave",
      "",
      ...manifest
        .filter((m) => !m.error)
        .map(
          (m) =>
            `${m.fileName} | ${m.width}x${m.height} | orig ${Math.round(m.originalBytes / 1024)}KB | mej ${Math.round(m.mejoradaBytes / 1024)}KB`,
        ),
    ].join("\n"),
    "utf8",
  );

  console.log(`\nListo. Carpeta: ${outBase}`);
  console.log(`Descargadas: ${report.descargadas}/${report.totalUrls}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
