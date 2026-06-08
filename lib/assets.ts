// [AO-CHANGE] 2025-06-07 - Verificacion de assets en public/

import fs from "fs";
import path from "path";

export function publicAssetExists(publicPath: string): boolean {
  const relative = publicPath.startsWith("/") ? publicPath.slice(1) : publicPath;
  return fs.existsSync(path.join(process.cwd(), "public", relative));
}
