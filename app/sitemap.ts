import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/content";
import { abs, CATEGORIES } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles();
  return [
    { url: abs(), changeFrequency: "weekly", priority: 1 },
    ...CATEGORIES.map((c) => ({
      url: abs(`/topics/${c.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...articles.map((a) => ({
      url: abs(`/${a.slug}`),
      lastModified: new Date(a.updated),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
