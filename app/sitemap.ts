import type { MetadataRoute } from "next";
import { marketSitemap } from "@/lib/sitemap";

/** /sitemap.xml: the UK (root) market. Each other market has its own, e.g. /us/sitemap.xml. */
export default function sitemap(): MetadataRoute.Sitemap {
  return marketSitemap("uk");
}
