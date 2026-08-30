import type { NextConfig } from "next";

/**
 * `npm run build` + `npm start`  → app Next.js normal.
 * `npm run export`               → gera HTML estático puro em /out,
 *                                  para hospedar em qualquer lugar
 *                                  (Hostinger, cPanel, Netlify, S3...).
 */
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = isStatic
  ? {
      output: "export",
      // o otimizador de imagem do Next precisa de servidor; no export ele sai
      images: { unoptimized: true },
      trailingSlash: true,
      // caminhos relativos: assim a pasta abre direto pelo file://,
      // sem precisar de servidor, e também funciona em subpasta na hospedagem
      assetPrefix: ".",
    }
  : {};

export default nextConfig;
