import Image from "next/image";
import Link from "next/link";
import AgentTrace from "@/components/home/AgentTrace";
import AgentArchitecture from "@/components/home/AgentArchitecture";
import CtaBand from "@/components/ui/CtaBand";
import FaqList from "@/components/ui/FaqList";
import JsonLd from "@/components/ui/JsonLd";
import TrackedLink from "@/components/ui/TrackedLink";
import { homeFaqs } from "@/data/faq";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { faqJsonLd } from "@/lib/seo";
import { primaryCta } from "@/lib/site";

const outcomes = [
  {
    title: "Respond while the lead is still interested",
    body: "Agents reply, qualify and book in minutes, at any hour, so enquiries don't wait for someone to be free.",
  },
  {
    title: "Take repetitive work off your team",
    body: "Copying data between tools, sorting requests and writing routine replies is handled automatically.",
  },
  {
    title: "Keep people in control",
    body: "You decide what the AI may do alone and what needs approval. Every action is logged and reviewable.",
  },
];

const problems = [
  {
    problem: "Leads wait hours for a first reply",
    answer: "An agent qualifies each enquiry, answers from your information and routes good fits to sales with a summary.",
    href: "/services/ai-agent-development",
  },
  {
    problem: "Calls go unanswered after hours",
    answer: "A voice assistant answers, handles common questions and books appointments straight into your calendar.",
    href: "/services/voice-ai-agents",
  },
  {
    problem: "Support repeats the same answers all day",
    answer: "Routine questions are answered from your knowledge base; the rest reach your team already triaged.",
    href: "/services/ai-agent-development",
  },
  {
    problem: "Booking appointments takes back-and-forth",
    answer: "By phone, chat or email, the assistant finds a slot that works, confirms it and sends reminders.",
    href: "/services/voice-ai-agents",
  },
  {
    problem: "Staff copy data between tools by hand",
    answer: "Workflows read emails and documents, update your CRM and spreadsheets, and flag anything uncertain.",
    href: "/services/business-process-automation",
  },
  {
    problem: "Answers are buried in documents",
    answer: "An internal assistant lets your team ask questions in plain language and get sourced answers.",
    href: "/services/business-process-automation",
  },
];

const process = [
  { title: "Discovery call", body: "We look at the process, the tools involved and what success means for you." },
  { title: "Proposal", body: "A written scope, approach, timeline and cost. If AI isn't the right fit, I'll say so." },
  { title: "Build and connect", body: "I build the agent or workflow and integrate it with your systems, sharing progress as I go." },
  { title: "Test with real cases", body: "We check it against real examples and agree approval rules before go-live." },
  { title: "Launch and improve", body: "Deployed, monitored and tuned on real usage, with documentation for your team." },
];

const stack = [
  { group: "AI models", items: ["OpenAI", "Anthropic Claude", "Google Gemini", "Open-source models"] },
  { group: "Agent building blocks", items: ["Tool calling", "MCP servers", "Retrieval (RAG)", "Evaluations"] },
  { group: "Voice", items: ["Real-time speech APIs", "Speech-to-text", "Text-to-speech", "Twilio telephony"] },
  { group: "Build and deploy", items: ["Next.js and React", "Node.js and Python", "Postgres, MongoDB, Supabase", "AWS, Vercel, Render, Docker"] },
];

export default function Home() {
  const featured = projects[0];
  const primary = services.filter((s) => s.primary);
  const supporting = services.filter((s) => !s.primary);

  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />

      {/* Hero */}
      <section className="container-page grid gap-12 pb-20 pt-14 md:pt-20 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14 lg:pb-28">
        <div>
          <h1 className="text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl lg:text-[4.1rem]">
            AI agents, voice AI and automation built for your business
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg text-mute sm:text-xl">
            I design and build AI agents, voice assistants and connected workflows that qualify leads, serve customers
            and take repetitive work off your team.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <TrackedLink href={primaryCta.href} location="hero" className="btn-primary">
              {primaryCta.label}
            </TrackedLink>
            <Link href="#solutions" className="btn-secondary">
              Explore solutions
            </Link>
          </div>
          <p className="mt-8 max-w-[34rem] border-l-2 border-line pl-4 text-sm text-dim">
            Independent AI engineer. You work directly with the person who designs, builds and maintains your system.
          </p>
        </div>
        <AgentTrace />
      </section>

      {/* Outcomes */}
      <section className="border-y border-line bg-panel/50">
        <div className="container-page grid gap-10 py-14 md:grid-cols-3">
          {outcomes.map((o) => (
            <div key={o.title}>
              <h2 className="text-xl font-semibold">{o.title}</h2>
              <p className="mt-2 text-mute">{o.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="container-page py-20 md:py-28">
        <h2 className="max-w-2xl text-3xl font-semibold sm:text-[2.6rem] sm:leading-tight">
          What I build
        </h2>
        <p className="mt-4 max-w-prose text-mute">
          Three ways AI can take on work in your business, each built around your process and your tools.
        </p>
        <div className="mt-12 divide-y divide-line border-y border-line">
          {primary.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group grid gap-3 py-8 md:grid-cols-[1fr_1.4fr_auto] md:items-baseline md:gap-10"
            >
              <h3 className="text-2xl font-semibold group-hover:text-signal">{s.navLabel}</h3>
              <p className="text-mute">{s.summary}</p>
              <span className="text-sm font-medium text-signal">Learn more</span>
            </Link>
          ))}
        </div>
        {supporting.map((s) => (
          <p key={s.slug} className="mt-6 text-mute">
            Need a complete product, not only an agent?{" "}
            <Link href={`/services/${s.slug}`} className="link">
              Explore AI product development
            </Link>
            .
          </p>
        ))}
      </section>

      {/* Problems */}
      <section id="solutions" className="scroll-mt-20 border-t border-line bg-panel/40">
        <div className="container-page py-20 md:py-28">
          <h2 className="max-w-2xl text-3xl font-semibold sm:text-[2.6rem] sm:leading-tight">
            Problems AI agents solve well
          </h2>
          <p className="mt-4 max-w-prose text-mute">
            Start with a problem that costs you time or customers every week. These are the most common.
          </p>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {problems.map((p) => (
              <div key={p.problem} className="border-l-2 border-agent/60 pl-5">
                <h3 className="text-xl font-semibold">{p.problem}</h3>
                <p className="mt-2 text-mute">{p.answer}</p>
                <Link href={p.href} className="mt-3 inline-block text-sm font-medium text-signal hover:underline">
                  How this works
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="container-page py-20 md:py-28">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <h2 className="text-3xl font-semibold sm:text-[2.6rem] sm:leading-tight">
            What&apos;s inside a reliable agent
          </h2>
          <p className="text-mute">
            A demo can be built in an afternoon. A system your business can rely on needs the right knowledge, limited
            permissions, human approval where it matters, and a record of everything it does.
          </p>
        </div>
        <div className="mt-12">
          <AgentArchitecture />
        </div>
      </section>

      {/* Featured work */}
      {featured && (
        <section className="border-t border-line">
          <div className="container-page py-20 md:py-28">
            <h2 className="text-3xl font-semibold sm:text-[2.6rem] sm:leading-tight">Work in production</h2>
            <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
              <Link
                href={`/work/${featured.slug}`}
                className="block overflow-hidden rounded-xl border border-line bg-panel"
              >
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="h-auto w-full"
                />
              </Link>
              <div>
                <p className="text-sm text-agent">{featured.kind}</p>
                <h3 className="mt-2 text-3xl font-semibold">{featured.title}</h3>
                <p className="mt-2 text-lg text-fg/90">{featured.tagline}</p>
                <p className="mt-4 text-mute">{featured.description}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href={`/work/${featured.slug}`} className="btn-secondary">
                    Read the case study
                  </Link>
                  <a href={featured.href} target="_blank" rel="noopener" className="btn-secondary">
                    {featured.cta}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Process */}
      <section className="border-t border-line bg-panel/40">
        <div className="container-page py-20 md:py-28">
          <h2 className="text-3xl font-semibold sm:text-[2.6rem] sm:leading-tight">How a project works</h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((step, i) => (
              <li key={step.title}>
                <span className="font-mono text-sm text-dim">Step {i + 1}</span>
                <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-mute">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Stack */}
      <section className="container-page py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-3xl font-semibold sm:text-[2.6rem] sm:leading-tight">Technology and integrations</h2>
            <p className="mt-4 text-mute">
              Model-agnostic by design, so you can switch providers as the technology moves. If your software has an
              API, an agent can usually work with it.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {stack.map((g) => (
              <div key={g.group}>
                <h3 className="text-base font-semibold">{g.group}</h3>
                <ul className="mt-3 space-y-1.5 text-mute">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line">
        <div className="container-page grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_2fr]">
          <h2 className="text-3xl font-semibold sm:text-[2.6rem] sm:leading-tight">Questions businesses ask</h2>
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      <CtaBand location="home_footer" />
    </>
  );
}
