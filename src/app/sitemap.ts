import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { SITE_URL } from "@/lib/site";

// Served at /sitemap.xml. New services and projects are added automatically.
// Update CONTENT_UPDATED when page copy changes meaningfully.
const CONTENT_UPDATED = "2026-12-28";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified = CONTENT_UPDATED) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(lastModified),
    priority,
  });

  return [
    page("", 1),
    ...services.map((s) => page(`/services/${s.slug}`, s.primary ? 0.9 : 0.7)),
    page("/work", 0.7),
    ...projects.map((p) => page(`/work/${p.slug}`, 0.7, p.updated)),
    page("/about", 0.6),
    page("/contact", 0.8),
  ];
}
