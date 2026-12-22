import type { MetadataRoute } from "next";
import { projects, SITE_URL } from "@/data/projects";

// Served at /sitemap.xml. New projects in src/data/projects.ts are added automatically.
export default function sitemap(): MetadataRoute.Sitemap {
  const latestProject = projects.reduce(
    (latest, p) => (p.updated > latest ? p.updated : latest),
    "1970-01-01",
  );

  return [
    {
      url: SITE_URL,
      lastModified: new Date(latestProject),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects.map((p) => ({
      url: `${SITE_URL}/projects/${p.slug}`,
      lastModified: new Date(p.updated),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
