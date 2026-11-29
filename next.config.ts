import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
