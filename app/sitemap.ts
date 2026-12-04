import type { MetadataRoute } from "next";
import { projects, siteUrl } from "@/data/profile";

// Served automatically at /sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${siteUrl}/opengraph-image.png`, ...projects.map((p) => `${siteUrl}${p.image}`)],
    },
    { url: `${siteUrl}/resume`, changeFrequency: "monthly", priority: 0.9 },
    ...projects.map((p) => ({
      url: `${siteUrl}/projects/${p.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
      images: [`${siteUrl}${p.image}`],
    })),
  ];
}
