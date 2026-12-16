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
};

export default withContentCollections(withNextIntl(nextConfig));
