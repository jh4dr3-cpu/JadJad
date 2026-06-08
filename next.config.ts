import type { NextConfig } from "next";
import { SECURITY_HEADERS } from "./lib/security/headers";

// [AO-CHANGE] 2025-06-07 - Config endurecida: sin X-Powered-By, cabeceras de seguridad

const nextConfig: NextConfig = {
  poweredByHeader: false,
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
