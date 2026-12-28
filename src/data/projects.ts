import type { StaticImageData } from "next/image";
import reportHiveImage from "../../public/projects/reporthive.png";
import type { FlowStep } from "./services";

export { SITE_URL } from "@/lib/site";

export type ProjectKind = "Live product" | "Client project" | "Demo";

export interface Project {
  /** URL segment for the case study: /work/<slug> */
  slug: string;
  title: string;
  tagline: string;
  /** Short summary for cards and meta description. */
  description: string;
  kind: ProjectKind;
  tags: string[];
  /** Text of the button that opens the live product. */
  cta: string;
  href: string;
  image: StaticImageData;
  imageAlt: string;
  /** Case-study sections. Only publish facts that are verified. */
  problem: string;
  solution: string;
  flow: FlowStep[];
  capabilities: string[];
  /** Verified outcomes only. Leave empty rather than estimate. */
  results: string[];
  /** Used for the sitemap's lastModified. Update it when the entry changes. */
  updated: string;
}

// Order here is the order on the site: keep the strongest agent work first.
export const projects: Project[] = [
  {
    slug: "reporthive",
    title: "ReportHive",
    tagline: "Service reports from your phone, written by AI in minutes",
    description:
      "A live AI product for field technicians and contractors: talk through the job, add photos, and get a professional PDF report ready to send to the customer.",
    kind: "Live product",
    tags: ["AI workflow", "Voice input", "Document generation", "SaaS"],
    cta: "Visit ReportHive",
    href: "https://report.hhive.co/?utm_source=hhive&utm_medium=referral&utm_campaign=portfolio",
    image: reportHiveImage,
    imageAlt: "ReportHive app showing an AI-written service report",
    problem:
      "Field technicians and contractors finish a job and then have to write it up. Typing a clear, professional report on a phone takes time they would rather spend on the next job, and quick notes often leave customers without a proper record of the work.",
    solution:
      "ReportHive turns the technician's spoken description of the job and their photos into a structured, professional PDF report. The technician talks naturally; the AI organises what was said into a report the customer can read, and the technician reviews it before sending.",
    flow: [
      { kind: "trigger", label: "Job finished", detail: "Technician opens ReportHive on their phone" },
      { kind: "agent", label: "Voice and photos", detail: "Talks through the job and attaches photos" },
      { kind: "tool", label: "AI writes", detail: "Speech becomes a structured service report" },
      { kind: "human", label: "Review", detail: "Technician checks and edits before sending" },
      { kind: "result", label: "PDF report", detail: "Professional report ready for the customer" },
    ],
    capabilities: [
      "Voice-first input designed for use on site",
      "AI structuring of unorganised spoken notes into a consistent report",
      "Photo attachments placed in the report",
      "PDF generation ready to share with customers",
      "Accounts, usage limits and a free tier of five reports",
    ],
    results: [],
    updated: "2026-12-28",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
