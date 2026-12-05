import type { NextConfig } from "next";

// GitHub Pages sert le site sous /next-cre_sarl : basePath seulement pour `npm run deploy` (Hostinger reste à la racine)
const basePath = process.env.npm_lifecycle_event === "deploy" ? "/next-cre_sarl" : "";

const nextConfig: NextConfig = {
  basePath,
  // next/image et les fichiers de public/ ne reçoivent pas basePath automatiquement : voir asset() dans lib/site.ts
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Hébergement mutualisé Hostinger (pas de Node.js) : on génère un site 100 % statique dans /out
  output: "export",
  // /contact -> /contact/index.html : fonctionne sur Apache sans réécriture d'URL
  trailingSlash: true,
  // Pas de serveur pour optimiser les images : elles sont déjà converties en WebP dans public/images
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
  },
  // cacheComponents / partialPrefetching retirés : incompatibles avec output: "export" (PPR)
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
