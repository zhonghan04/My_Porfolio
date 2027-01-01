import type { MetadataRoute } from "next";
import { getAllPublishedSlugs } from "@/lib/supabase/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const slugs = await getAllPublishedSlugs();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, priority: 1 },
    { url: `${base}/projects`, priority: 0.9 },
    { url: `${base}/about`, priority: 0.8 },
    { url: `${base}/contact`, priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${base}/projects/${slug}`,
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes];
}
