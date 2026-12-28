import Link from "next/link";
import CtaBand from "@/components/ui/CtaBand";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Hassan Azad: AI Agent Engineer",
  description:
    "Hassan Azad is an independent AI engineer with a full-stack background, building AI agents, voice assistants and business automations.",
  path: "/about",
});

const principles = [
  {
    title: "Start with the business problem",
    body: "The goal is fewer missed leads or hours saved, not AI for its own sake. If a simpler solution works better, I'll recommend it.",
  },
  {
    title: "Build for production, not for the demo",
    body: "Error handling, permissions, logging and evaluation are part of the build from day one.",
  },
  {
    title: "Keep people in the loop",
    body: "AI handles the repetitive work; people approve what matters. Clear limits are what make an agent trustworthy.",
  },
  {
    title: "Stay model-agnostic",
    body: "AI models change quickly. Systems are designed so the model can be swapped without rebuilding everything around it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />

      <PageHero>
      <div className="grid gap-12 pb-4 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="rise text-4xl font-semibold sm:text-5xl lg:text-[3.6rem]">About</h1>
          <p className="mt-6 text-2xl leading-snug text-fg/90">{site.tagline}</p>
          <div className="mt-8 max-w-prose space-y-5 text-mute">
            <p>
              I&apos;m Hassan Azad, an independent AI engineer. I design and build AI agents, voice assistants and
              automations that take on real work inside businesses: answering customers, qualifying leads, processing
              documents and keeping systems in sync.
            </p>
            <p>
              My background is full-stack software engineering. That matters for AI work, because an agent is only
              useful when it&apos;s properly connected to the frontend, backend, databases and third-party tools around
              it. I can take a system from the first architecture sketch to deployment and maintenance, without
              handoffs between vendors.
            </p>
            <p>
              I also build my own AI products. <Link href="/work/reporthive" className="link">ReportHive</Link>, a live
              app that turns a technician&apos;s spoken notes into professional service reports, is one of them.
            </p>
          </div>
        </div>

        <aside className="card rise self-start p-7" style={{ animationDelay: "0.15s" }}>
          <h2 className="text-lg font-semibold">Background</h2>
          <dl className="mt-5 space-y-4 text-sm">
            <div>
              <dt className="text-dim">Focus</dt>
              <dd className="mt-0.5 text-fg">AI agents, voice AI, business process automation</dd>
            </div>
            <div>
              <dt className="text-dim">Engineering</dt>
              <dd className="mt-0.5 text-fg">Full-stack: React, Next.js, TypeScript, Node.js, Python</dd>
            </div>
            <div>
              <dt className="text-dim">AI</dt>
              <dd className="mt-0.5 text-fg">LLM applications, tool calling, real-time voice, retrieval, evaluation</dd>
            </div>
            <div>
              <dt className="text-dim">Experience</dt>
              <dd className="mt-0.5 text-fg">3+ years building production software</dd>
            </div>
            <div>
              <dt className="text-dim">Education</dt>
              <dd className="mt-0.5 text-fg">B.Sc. in Computer Science</dd>
            </div>
            <div>
              <dt className="text-dim">Working with</dt>
              <dd className="mt-0.5 text-fg">Clients worldwide, remotely</dd>
            </div>
          </dl>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="link mt-6 inline-block text-sm">
            LinkedIn profile
          </a>
        </aside>
      </div>
      </PageHero>

      <section className="border-t border-line bg-raised/50">
        <div className="container-page py-20">
          <h2 className="text-3xl font-semibold sm:text-4xl">How I work</h2>
          <div className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title}>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-mute">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand location="about_footer" />
    </>
  );
}
