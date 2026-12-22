import type { NextConfig } from "next";

// Sitio 100 % estático: `npm run build` deja todo en /out.
const config: NextConfig = { output: "export", trailingSlash: true, images: { unoptimized: true }, poweredByHeader: false };
export default config;
