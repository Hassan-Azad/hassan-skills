import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/projects";

// Served at /robots.txt; points crawlers to the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
