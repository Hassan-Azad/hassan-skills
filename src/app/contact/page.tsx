import ContactForm from "@/components/contact/ContactForm";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Discuss Your AI Automation Project",
  description:
    "Tell me about the process you want to automate with AI agents, voice AI or workflow automation, and I'll reply with next steps.",
  path: "/contact",
});

const next = [
  "I read your inquiry and reply by email, usually within 24 hours.",
  "If it looks like a good fit, we schedule a discovery call about your process and tools.",
  "You receive a written proposal with scope, approach, timeline and cost.",
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <PageHero>
      <div className="grid gap-12 pb-8 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <h1 className="rise text-4xl font-semibold sm:text-5xl">Discuss your AI automation project</h1>
          <p className="mt-5 text-lg text-mute">
            Share a few details about what you&apos;d like to automate. The more specific you are, the more useful my
            reply will be.
          </p>

          <h2 className="mt-10 text-lg font-semibold">What happens next</h2>
          <ol className="mt-4 space-y-4">
            {next.map((step, i) => (
              <li key={step} className="flex gap-4 text-mute">
                <span className="grid h-7 w-7 flex-none place-items-center rounded-full border border-line bg-panel font-mono text-xs text-signal shadow-card">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>

          <div className="mt-10 border-t border-line pt-6 text-sm text-mute">
            <p>Prefer email?</p>
            <a href={`mailto:${site.email}`} className="link mt-1 inline-block">
              {site.email}
            </a>
          </div>
        </div>

        <div className="rise" style={{ animationDelay: "0.15s" }}>
          <ContactForm />
        </div>
      </div>
      </PageHero>
    </>
  );
}
