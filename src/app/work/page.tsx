import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/ui/CtaBand";
import JsonLd from "@/components/ui/JsonLd";
import { projects } from "@/data/projects";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work and Case Studies: AI Agents and AI Products",
  description:
    "AI systems built and running in production, with the problem, solution and architecture behind each one.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }])} />
      <section className="container-page pb-16 pt-12 md:pt-16">
        <h1 className="text-4xl font-semibold sm:text-5xl lg:text-[3.6rem]">Work</h1>
        <p className="mt-5 max-w-prose text-lg text-mute">
          Real systems, not mockups. Each case study explains the problem, how the solution works and what it&apos;s
          built from. Each is labelled as a live product, client project or demo.
        </p>
      </section>

      <section className="container-page pb-24">
        <ul className="grid gap-8">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/work/${p.slug}`}
                className="group grid overflow-hidden rounded-xl border border-line bg-panel hover:border-mute/50 md:grid-cols-2"
              >
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-full w-full object-cover object-left"
                />
                <div className="flex flex-col p-7 md:p-9">
                  <p className="text-sm text-agent">{p.kind}</p>
                  <h2 className="mt-2 text-2xl font-semibold group-hover:text-signal">{p.title}</h2>
                  <p className="mt-2 text-fg/90">{p.tagline}</p>
                  <p className="mt-4 text-mute">{p.description}</p>
                  <p className="mt-auto pt-6 text-sm text-dim">{p.tags.join(", ")}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand location="work_footer" />
    </>
  );
}
