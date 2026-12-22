import type { StaticImageData } from "next/image";
import reportHiveImage from "../../public/projects/reporthive.png";

export const SITE_URL = "https://www.hhive.co";

export interface Project {
  /** URL segment for the detail page: /projects/<slug> */
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  status: string;
  /** Text of the button that opens the live product. */
  cta: string;
  href: string;
  image: StaticImageData;
  imageAlt: string;
  /** Used for the sitemap's lastModified. Update it when the entry changes. */
  updated: string;
}

// Order here is the order on the site: keep live products first.
export const projects: Project[] = [
  {
    slug: "reporthive",
    title: "ReportHive",
    tagline: "Service reports from your phone, written for you in minutes",
    description:
      "A web app for field technicians and contractors. Talk through the job, add photos, and get a professional PDF report ready to send to your customer. 5 reports free.",
    tags: ["SaaS", "Web App", "AI", "Field Service"],
    status: "Live",
    cta: "Visit ReportHive",
    href: "https://report.hhive.co/?utm_source=hhive&utm_medium=referral&utm_campaign=portfolio",
    image: reportHiveImage,
    imageAlt: "ReportHive service report app",
    updated: "2026-12-22",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
