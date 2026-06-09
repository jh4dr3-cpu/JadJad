import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";
import { SECURITY_HEADERS } from "./lib/security/headers";

// [AO-CHANGE] 2025-06-07 - Config endurecida: sin X-Powered-By, cabeceras de seguridad

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    root: projectRoot,
  },
  outputFileTracingExcludes: {
    "*": ["./public/**"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: Object.entries(SECURITY_HEADERS).map(([key, value]) => ({ key, value })),
      },
    ];
  },
};

export default nextConfig;
