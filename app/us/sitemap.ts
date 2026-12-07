import type { MetadataRoute } from "next";
import { marketSitemap } from "@/lib/sitemap";

/** /us/sitemap.xml: submit this one to the /us/ Search Console property. */
export default function sitemap(): MetadataRoute.Sitemap {
  return marketSitemap("us");
}
