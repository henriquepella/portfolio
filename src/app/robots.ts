import type { MetadataRoute } from "next";
import { isIndexable, siteConfig } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  // Preview and development deployments stay out of search results.
  if (!isIndexable) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
