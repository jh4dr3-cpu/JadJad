// [AO-CHANGE] 2025-06-07 - Convierte archivos Windows-1252 a UTF-8
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const decoder = new TextDecoder("windows-1252");
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");

const targets = [
  path.join(root, "AGENTE-PROMPTS.md"),
  path.join(root, "PROYECTO-WEB.md"),
];

for (const filePath of targets) {
  const bytes = fs.readFileSync(filePath);
  const text = decoder.decode(bytes);
  fs.writeFileSync(filePath, text, { encoding: "utf8" });
  console.log("Convertido a UTF-8:", filePath);
}
