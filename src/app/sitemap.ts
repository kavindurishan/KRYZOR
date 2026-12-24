import type { MetadataRoute } from "next";
import { getAllChapters, getPublicProducts } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://noverth.lk";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${baseUrl}/shop`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/chapters`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/our-story`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/lookbook`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/track-order`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/policies/delivery`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/policies/returns`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/policies/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: `${baseUrl}/policies/terms`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
  ];

  try {
    const [chapters, products] = await Promise.all([getAllChapters(), getPublicProducts()]);

    const chapterRoutes: MetadataRoute.Sitemap = chapters.map((ch) => ({
      url: `${baseUrl}/chapters/${ch.slug}`,
      lastModified: ch.updatedAt ? new Date(ch.updatedAt) : now,
      changeFrequency: "weekly",
      priority: 0.85,
    }));

    const productRoutes: MetadataRoute.Sitemap = products
      .filter((p) => p.status === "AVAILABLE")
      .map((p) => ({
        url: `${baseUrl}/products/${p.slug}`,
        lastModified: p.updatedAt ? new Date(p.updatedAt) : now,
        changeFrequency: "daily",
        priority: 0.8,
      }));

    return [...staticRoutes, ...chapterRoutes, ...productRoutes];
  } catch {
    return staticRoutes;
  }
}
