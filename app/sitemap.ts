import type { MetadataRoute } from "next";
import { poles } from "@/lib/poles";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/realisations/", "/chantier-en-cours/", "/contact/", ...poles.map((p) => `/services/${p.id}/`)];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
