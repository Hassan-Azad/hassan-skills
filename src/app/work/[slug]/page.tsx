import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/ui/CtaBand";
import FlowDiagram from "@/components/ui/FlowDiagram";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { getProject, projects } from "@/data/projects";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Only the slugs in src/data/projects.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const meta = pageMetadata({
    title: `${project.title} Case Study`,
    description: project.description,
    path: `/work/${project.slug}`,
  });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      images: [{ url: project.image.src, width: project.image.width, height: project.image.height, alt: project.imageAlt }],
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const path = `/work/${project.slug}`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.title, path },
        ])}
      />

      <article>
        <PageHero>
        <header>
          <nav aria-label="Breadcrumb" className="text-sm text-dim">
            <Link href="/" className="hover:text-fg">Home</Link>
            <span aria-hidden className="mx-2">/</span>
            <Link href="/work" className="hover:text-fg">Work</Link>
            <span aria-hidden className="mx-2">/</span>
            <span aria-current="page" className="text-mute">{project.title}</span>
          </nav>
          <p className="mt-8 text-sm text-agent">{project.kind}</p>
          <h1 className="rise mt-2 text-4xl font-semibold sm:text-5xl lg:text-[3.6rem]">{project.title}</h1>
          <p className="mt-4 max-w-3xl text-xl text-fg/90 sm:text-2xl">{project.tagline}</p>
          <div className="mt-8">
            <a href={project.href} target="_blank" rel="noopener" className="btn-primary">
              {project.cta}
            </a>
          </div>
        </header>
        </PageHero>

        <div className="container-page">
          <div className="card overflow-hidden">
            <Image src={project.image} alt={project.imageAlt} sizes="(min-width: 1152px) 1088px, 100vw" className="h-auto w-full" priority />
          </div>
        </div>

        <div className="container-page grid gap-12 py-20 lg:grid-cols-2">
          <section>
            <h2 className="text-2xl font-semibold">The problem</h2>
            <p className="mt-4 text-mute">{project.problem}</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">The solution</h2>
            <p className="mt-4 text-mute">{project.solution}</p>
          </section>
        </div>

        <section className="container-page pb-20">
          <h2 className="sr-only">How it works</h2>
          <FlowDiagram steps={project.flow} title="How it works" />
        </section>

        <div className="border-t border-line bg-raised/50">
          <div className="container-page grid gap-12 py-20 lg:grid-cols-2">
            <section>
              <h2 className="text-2xl font-semibold">What was built</h2>
              <ul className="mt-5 space-y-3">
                {project.capabilities.map((c) => (
                  <li key={c} className="flex gap-3 text-mute">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-agent" />
                    {c}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="text-2xl font-semibold">Results</h2>
              {project.results.length > 0 ? (
                <ul className="mt-5 space-y-3">
                  {project.results.map((r) => (
                    <li key={r} className="text-mute">{r}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-mute">
                  {project.title} is live and open to the public, so you can try it yourself. I only publish usage or
                  performance figures once they&apos;re verified.
                </p>
              )}
            </section>
          </div>
        </div>
      </article>

      <CtaBand
        location={`work_${project.slug}_footer`}
        title="Want something like this for your business?"
        body="If your team spends time turning conversations, calls or documents into structured work, an AI workflow like this can take it on."
      />
    </>
  );
}
