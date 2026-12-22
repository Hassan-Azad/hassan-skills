import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { StatusBadge, ProjectTags, VisitButton } from "@/components/ui/ProjectParts";
import { getProject, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

// Only the slugs in src/data/projects.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const title = `${project.title}: ${project.tagline}`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title,
      description: project.description,
      type: "website",
      url: `/projects/${project.slug}`,
      images: [{ url: project.image.src, width: project.image.width, height: project.image.height, alt: project.imageAlt }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <main className="relative overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-64 -left-64 w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-[120px]" />
        <div className="absolute top-1/2 -right-64 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <article className="max-w-4xl mx-auto px-5 sm:px-8 pt-28 md:pt-36 pb-20 md:pb-28">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors mb-10"
          >
            <ArrowLeft size={15} />
            All projects
          </Link>

          <StatusBadge status={project.status} className="mb-5" />

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-4">
            {project.title}
          </h1>
          <p className="text-xl sm:text-2xl text-cyan-300 font-medium leading-snug mb-8">
            {project.tagline}
          </p>

          <div className="relative rounded-2xl overflow-hidden border border-white/[0.06] bg-[#1b2230] mb-10 shadow-2xl">
            <Image
              src={project.image}
              alt={project.imageAlt}
              sizes="(min-width: 896px) 832px, 100vw"
              className="w-full h-auto"
              priority
            />
          </div>

          <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-3xl">
            {project.description}
          </p>

          <ProjectTags tags={project.tags} className="mb-10" />

          <VisitButton href={project.href}>{project.cta}</VisitButton>
        </article>

        <Footer />
      </div>
    </main>
  );
}
