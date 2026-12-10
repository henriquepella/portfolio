import type { MetadataRoute } from "next";
import { publicProjects } from "@/content/projects";
import { siteConfig } from "@/content/site";
import { localeTags, locales } from "@/content/translations";

const paths = [
  "",
  "/projects",
  "/about",
  "/contact",
  ...publicProjects.map((p) => `/projects/${p.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) => {
    const languages = Object.fromEntries(
      locales.map((l) => [localeTags[l], `${siteConfig.url}/${l}${path}`]),
    );
    return locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8,
      alternates: { languages },
    }));
  });
}
