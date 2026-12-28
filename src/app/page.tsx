import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CalendarClock,
  Clock,
  Copy,
  FileSearch,
  MessagesSquare,
  PhoneCall,
  PhoneMissed,
  Repeat,
  ShieldCheck,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import AgentTrace from "@/components/home/AgentTrace";
import AgentArchitecture from "@/components/home/AgentArchitecture";
import Marquee from "@/components/home/Marquee";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import CtaBand from "@/components/ui/CtaBand";
import FaqList from "@/components/ui/FaqList";
import JsonLd from "@/components/ui/JsonLd";
import TrackedLink from "@/components/ui/TrackedLink";
import { homeFaqs } from "@/data/faq";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { faqJsonLd } from "@/lib/seo";
import { primaryCta } from "@/lib/site";

const outcomes: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Zap,
    title: "Respond while the lead is still interested",
    body: "Agents reply, qualify and book in minutes, at any hour, so enquiries don't wait for someone to be free.",
  },
  {
    icon: Repeat,
    title: "Take repetitive work off your team",
    body: "Copying data between tools, sorting requests and writing routine replies is handled automatically.",
  },
  {
    icon: ShieldCheck,
    title: "Keep people in control",
    body: "You decide what the AI may do alone and what needs approval. Every action is logged and reviewable.",
  },
];

const serviceIcons: Record<string, LucideIcon> = {
  "ai-agent-development": Bot,
  "voice-ai-agents": PhoneCall,
  "business-process-automation": Workflow,
};

const problems: { icon: LucideIcon; problem: string; answer: string; href: string }[] = [
  {
    icon: Clock,
    problem: "Leads wait hours for a first reply",
    answer: "An agent qualifies each enquiry, answers from your information and routes good fits to sales with a summary.",
    href: "/services/ai-agent-development",
  },
  {
    icon: PhoneMissed,
    problem: "Calls go unanswered after hours",
    answer: "A voice assistant answers, handles common questions and books appointments straight into your calendar.",
    href: "/services/voice-ai-agents",
  },
  {
    icon: MessagesSquare,
    problem: "Support repeats the same answers all day",
    answer: "Routine questions are answered from your knowledge base; the rest reach your team already triaged.",
    href: "/services/ai-agent-development",
  },
  {
    icon: CalendarClock,
    problem: "Booking appointments takes back-and-forth",
    answer: "By phone, chat or email, the assistant finds a slot that works, confirms it and sends reminders.",
    href: "/services/voice-ai-agents",
  },
  {
    icon: Copy,
    problem: "Staff copy data between tools by hand",
    answer: "Workflows read emails and documents, update your CRM and spreadsheets, and flag anything uncertain.",
    href: "/services/business-process-automation",
  },
  {
    icon: FileSearch,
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

const headline = "AI agents, voice AI and automation built for your business";

export default function Home() {
  const featured = projects[0];
  const primary = services.filter((s) => s.primary);
  const supporting = services.filter((s) => !s.primary);

  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />

      {/* Hero */}
      <section className="relative -mt-16 overflow-hidden pt-16">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="grid-paper absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
          <div className="aurora absolute -left-[10%] -top-[20%] h-[34rem] w-[34rem] rounded-full bg-signal/20 blur-[110px]" />
          <div className="aurora-slow absolute right-[-8%] top-[10%] h-[30rem] w-[30rem] rounded-full bg-agent/20 blur-[110px]" />
          <div className="aurora absolute bottom-[-25%] left-[35%] h-[26rem] w-[26rem] rounded-full bg-human/15 blur-[110px]" />
        </div>

        <div className="container-page relative grid gap-12 pb-20 pt-14 md:pt-20 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14 lg:pb-28">
          <div>
            <p
              className="rise mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-panel/80 px-3 py-1 text-sm text-mute shadow-card backdrop-blur"
              style={{ animationDelay: "0s" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-agent" aria-hidden />
              Taking on new agent projects
            </p>
            <h1 className="text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl lg:text-[4.1rem]">
              {headline.split(" ").map((word, i) => (
                <Fragment key={i}>
                  <span className="rise inline-block" style={{ animationDelay: `${0.08 + i * 0.06}s` }}>
                    {word}
                  </span>{" "}
                </Fragment>
              ))}
            </h1>
            <p className="rise mt-6 max-w-[34rem] text-lg text-mute sm:text-xl" style={{ animationDelay: "0.4s" }}>
              I design and build AI agents, voice assistants and connected workflows that qualify leads, serve
              customers and take repetitive work off your team.
            </p>
            <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "0.5s" }}>
              <TrackedLink href={primaryCta.href} location="hero" className="btn-primary">
                {primaryCta.label}
              </TrackedLink>
              <Link href="#solutions" className="btn-secondary">
                Explore solutions
              </Link>
            </div>
            <p
              className="rise mt-8 max-w-[34rem] border-l-2 border-agent/50 pl-4 text-sm text-dim"
              style={{ animationDelay: "0.6s" }}
            >
              Independent AI engineer. You work directly with the person who designs, builds and maintains your system.
            </p>
          </div>
          <div className="rise" style={{ animationDelay: "0.25s" }}>
            <AgentTrace />
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="border-y border-line bg-panel">
        <RevealGroup className="container-page grid gap-10 py-14 md:grid-cols-3">
          {outcomes.map((o) => (
            <RevealItem key={o.title} className="flex gap-4">
              <span className="grid h-10 w-10 flex-none place-items-center rounded-lg bg-signal/10 text-signal">
                <o.icon size={19} aria-hidden />
              </span>
              <div>
                <h2 className="text-lg font-semibold">{o.title}</h2>
                <p className="mt-1.5 text-mute">{o.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Services */}
      <section className="container-page py-20 md:py-28">
        <Reveal>
          <h2 className="max-w-2xl text-3xl font-semibold sm:text-[2.6rem] sm:leading-tight">What I build</h2>
          <p className="mt-4 max-w-prose text-mute">
            Three ways AI can take on work in your business, each built around your process and your tools.
          </p>
        </Reveal>
        <RevealGroup className="mt-12 grid gap-4">
          {primary.map((s) => {
            const Icon = serviceIcons[s.slug] ?? Bot;
            return (
              <RevealItem key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="card group grid items-center gap-5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-signal/40 hover:shadow-lift md:grid-cols-[auto_1fr_1.4fr_auto] md:gap-8 md:p-8"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-signal/15 to-agent/15 text-signal transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon size={22} aria-hidden />
                  </span>
                  <h3 className="text-2xl font-semibold">{s.navLabel}</h3>
                  <p className="text-mute">{s.summary}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-signal">
                    Learn more
                    <ArrowRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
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
      <section id="solutions" className="scroll-mt-20 border-t border-line bg-raised/50">
        <div className="container-page py-20 md:py-28">
          <Reveal>
            <h2 className="max-w-2xl text-3xl font-semibold sm:text-[2.6rem] sm:leading-tight">
              Problems AI agents solve well
            </h2>
            <p className="mt-4 max-w-prose text-mute">
              Start with a problem that costs you time or customers every week. These are the most common.
            </p>
          </Reveal>
          <RevealGroup className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {problems.map((p) => (
              <RevealItem key={p.problem}>
                <Link
                  href={p.href}
                  className="card group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-agent/50 hover:shadow-lift"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-agent/10 text-agent">
                    <p.icon size={19} aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{p.problem}</h3>
                  <p className="mt-2 text-mute">{p.answer}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-signal">
                    How this works
                    <ArrowRight size={15} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Architecture */}
      <section className="container-page py-20 md:py-28">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <h2 className="text-3xl font-semibold sm:text-[2.6rem] sm:leading-tight">What&apos;s inside a reliable agent</h2>
          <p className="text-mute">
            A demo can be built in an afternoon. A system your business can rely on needs the right knowledge, limited
            permissions, human approval where it matters, and a record of everything it does.
          </p>
        </Reveal>
        <div className="mt-12">
          <AgentArchitecture />
        </div>
      </section>

      {/* Featured work */}
      {featured && (
        <section className="border-t border-line bg-panel">
          <div className="container-page py-20 md:py-28">
            <Reveal>
              <h2 className="text-3xl font-semibold sm:text-[2.6rem] sm:leading-tight">Work in production</h2>
            </Reveal>
            <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
              <Reveal>
                <Link
                  href={`/work/${featured.slug}`}
                  className="group block overflow-hidden rounded-xl border border-line bg-raised shadow-card transition-shadow duration-300 hover:shadow-lift"
                >
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt}
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </Link>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="inline-flex items-center gap-2 text-sm font-medium text-agent">
                  <span className="h-1.5 w-1.5 rounded-full bg-agent" aria-hidden />
                  {featured.kind}
                </p>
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
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* Process */}
      <section className="border-t border-line">
        <div className="container-page py-20 md:py-28">
          <Reveal>
            <h2 className="text-3xl font-semibold sm:text-[2.6rem] sm:leading-tight">How a project works</h2>
          </Reveal>
          <RevealGroup as="ol" className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5" stagger={0.1}>
            <span aria-hidden className="absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-signal/50 via-agent/50 to-human/50 lg:block" />
            {process.map((step, i) => (
              <RevealItem as="li" key={step.title} className="relative">
                <span className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-panel font-mono text-sm font-medium text-signal shadow-card">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-mute">{step.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Stack */}
      <section className="border-t border-line bg-raised/50 py-20 md:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <h2 className="text-3xl font-semibold sm:text-[2.6rem] sm:leading-tight">Technology and integrations</h2>
            <p className="mt-4 text-mute">
              Model-agnostic by design, so you can switch providers as the technology moves. If your software has an
              API, an agent can usually work with it.
            </p>
          </Reveal>
          <RevealGroup className="grid gap-8 sm:grid-cols-2">
            {stack.map((g) => (
              <RevealItem key={g.group}>
                <h3 className="text-base font-semibold">{g.group}</h3>
                <ul className="mt-3 space-y-1.5 text-mute">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
        <div className="mt-14">
          <Marquee
            items={[
              "HubSpot",
              "Salesforce",
              "Google Workspace",
              "Microsoft 365",
              "Slack",
              "Twilio",
              "Calendly",
              "Zendesk",
              "Notion",
              "Airtable",
              "Stripe",
              "Shopify",
              "Postgres",
              "Supabase",
            ]}
          />
          <p className="container-page mt-4 text-center text-sm text-dim">
            Examples of business software an agent can connect to through APIs or MCP.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line">
        <div className="container-page grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <h2 className="text-3xl font-semibold sm:text-[2.6rem] sm:leading-tight">Questions businesses ask</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <FaqList faqs={homeFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand location="home_footer" />
    </>
  );
}
