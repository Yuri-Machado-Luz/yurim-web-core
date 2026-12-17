import { withContentCollections } from "@content-collections/next";
import createNextIntlPlugin from "next-intl/plugin";

import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Fontes lidas em runtime pela rota /og/[kind] (next/og).
  outputFileTracingIncludes: {
    "/og/[kind]": [
      "./node_modules/@fontsource/fraunces/files/fraunces-latin-700-normal.woff",
      "./node_modules/@fontsource/inter/files/inter-latin-500-normal.woff",
      "./node_modules/.pnpm/@fontsource+fraunces@*/node_modules/@fontsource/fraunces/files/fraunces-latin-700-normal.woff",
      "./node_modules/.pnpm/@fontsource+inter@*/node_modules/@fontsource/inter/files/inter-latin-500-normal.woff",
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "motion", "radix-ui"],
  },
  async headers() {
    const cspReportOnly = [
      "default-src 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "style-src 'self' 'unsafe-inline'",
      "script-src 'self' 'unsafe-inline'",
      // Contato passa por POST /api/contato (mesma origem); o
      // EmailJS é chamado só pelo servidor, fora do browser.
      "connect-src 'self'",
    ].join("; ");

    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
          },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Content-Security-Policy-Report-Only",
            value: cspReportOnly,
          },
        ],
      },
    ];
  },
};

export default withContentCollections(withNextIntl(nextConfig));
