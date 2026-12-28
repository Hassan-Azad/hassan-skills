import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

// How a production agent is put together. HTML/CSS so it stays crisp, responsive
// and readable by search engines. Packets travelling along the connectors show data flow.

const triggers = ["Email or form", "Phone call", "Chat message", "Schedule or webhook"];
const tools = ["CRM", "Calendar", "Helpdesk", "Database", "Docs and files", "Your APIs and MCP servers"];

function Column({ title, items, note }: { title: string; items: string[]; note: string }) {
  return (
    <div className="h-full rounded-lg border border-line bg-panel p-4">
      <p className="font-display font-semibold text-fg">{title}</p>
      <p className="mb-3 text-sm text-dim">{note}</p>
      <ul className="space-y-1.5">
        {items.map((i) => (
          <li
            key={i}
            className="rounded-md border border-line bg-ink/60 px-3 py-1.5 font-mono text-xs text-mute transition-colors hover:border-agent/50 hover:text-fg"
          >
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Connector({ delay = "0s" }: { delay?: string }) {
  return (
    <div aria-hidden className="relative flex items-center justify-center">
      {/* desktop: horizontal */}
      <div className="relative hidden h-0.5 w-10 bg-line lg:block">
        <span className="packet-x absolute -top-[3px] h-2 w-2 -translate-x-1/2 rounded-full bg-agent shadow-[0_0_10px_rgb(var(--agent))]" style={{ animationDelay: delay }} />
      </div>
      {/* mobile: vertical */}
      <div className="relative h-8 w-0.5 bg-line lg:hidden">
        <span className="packet-y absolute -left-[3px] h-2 w-2 -translate-y-1/2 rounded-full bg-agent shadow-[0_0_10px_rgb(var(--agent))]" style={{ animationDelay: delay }} />
      </div>
    </div>
  );
}

export default function AgentArchitecture() {
  return (
    <figure className="grid-paper card p-5 sm:p-8">
      <RevealGroup className="grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1.3fr_auto_1fr]" stagger={0.12}>
        <RevealItem>
          <Column title="Triggers" note="What starts the work" items={triggers} />
        </RevealItem>
        <RevealItem className="flex">
          <Connector />
        </RevealItem>
        <RevealItem>
          <div className="relative h-full rounded-lg border border-agent/50 bg-agent/[0.06] p-4">
            <span aria-hidden className="absolute -inset-px -z-10 rounded-lg bg-agent/20 blur-xl" />
            <p className="flex items-center gap-2 font-display font-semibold text-agent">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-agent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-agent" />
              </span>
              AI agent
            </p>
            <p className="mb-3 text-sm text-dim">Decides the next step and acts</p>
            <dl className="space-y-2 text-sm">
              {[
                ["Model", "OpenAI, Claude, Gemini or open-source, chosen per task"],
                ["Instructions", "Your process, tone and business rules"],
                ["Knowledge", "Retrieval over your documents and records"],
                ["Memory", "Context scoped to the task and customer"],
                ["Guardrails", "Tool permissions, input and output checks"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-md border border-line bg-panel px-3 py-2">
                  <dt className="font-medium text-fg">{k}</dt>
                  <dd className="text-mute">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </RevealItem>
        <RevealItem className="flex">
          <Connector delay="1.2s" />
        </RevealItem>
        <RevealItem>
          <Column title="Tools" note="Where it takes action" items={tools} />
        </RevealItem>
      </RevealGroup>

      <RevealGroup className="mt-3 grid gap-3 sm:grid-cols-2" stagger={0.12}>
        <RevealItem className="rounded-lg border border-human/50 bg-human/[0.07] p-4">
          <p className="font-display font-semibold text-human">Human approval</p>
          <p className="mt-1 text-sm text-mute">
            Sensitive actions such as sending, paying or deleting wait for a person. Unclear cases are escalated, not
            guessed.
          </p>
        </RevealItem>
        <RevealItem className="rounded-lg border border-line bg-panel p-4">
          <p className="font-display font-semibold text-fg">Logs and evaluation</p>
          <p className="mt-1 text-sm text-mute">
            Every run is traced, so you can see what the agent did and why, and quality is measured against real
            examples.
          </p>
        </RevealItem>
      </RevealGroup>
      <figcaption className="sr-only">
        Architecture of an AI agent: triggers start the work, the agent uses a model, instructions, knowledge, memory
        and guardrails to decide, takes action in your tools, asks a person to approve sensitive actions, and logs
        every run.
      </figcaption>
    </figure>
  );
}
