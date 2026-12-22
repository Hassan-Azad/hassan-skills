"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionWrapper, { SectionHeading } from "@/components/ui/SectionWrapper";
import { projects } from "@/data/projects";
import { StatusBadge, ProjectTags, VisitButton } from "@/components/ui/ProjectParts";

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <SectionHeading
        label="My Work"
        title="Featured"
        highlight="Projects"
        subtitle="Products I've built and shipped."
        centered
      />

      <div className="grid gap-5">
        {projects.map((project, i) => {
          const detailHref = `/projects/${project.slug}`;
          return (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              whileHover={{ y: -5 }}
              className="group relative grid md:grid-cols-2 rounded-2xl bg-[#0d1525] border border-white/[0.06] overflow-hidden transition-all duration-300 hover:border-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/10"
            >
              {/* Image */}
              <Link
                href={detailHref}
                aria-label={`${project.title} project details`}
                className="relative block aspect-[1200/630] md:aspect-auto md:min-h-full overflow-hidden bg-[#1b2230]"
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-left transition-transform duration-500 group-hover:scale-[1.03]"
                  priority={i === 0}
                />
              </Link>

              {/* Content */}
              <div className="relative p-7 md:p-9 flex flex-col">
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-cyan-500/10 via-transparent to-transparent pointer-events-none opacity-50" />

                <StatusBadge status={project.status} className="mb-4" />

                <h3 className="relative font-display font-bold text-white text-2xl mb-2">
                  <Link href={detailHref} className="hover:text-cyan-300 transition-colors">
                    {project.title}
                  </Link>
                </h3>
                <p className="relative text-cyan-300 text-sm font-medium mb-4">
                  {project.tagline}
                </p>
                <p className="relative text-slate-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                <ProjectTags tags={project.tags} className="mb-7" />

                <div className="relative mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
                  <VisitButton href={project.href}>{project.cta}</VisitButton>
                  <Link
                    href={detailHref}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors"
                  >
                    View details
                    <span className="sr-only">: {project.title}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
