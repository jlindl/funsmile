import type { MetadataRoute } from "next";
import { marketIds, markets } from "@/lib/markets";
import { IS_PRODUCTION, SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Previews and local builds: block everything.
  if (!IS_PRODUCTION) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: marketIds.map((id) => `${SITE_URL}${markets[id].basePath}/sitemap.xml`),
    host: SITE_URL,
  };
}
