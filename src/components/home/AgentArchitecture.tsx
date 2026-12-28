// How a production agent is put together. Pure HTML/CSS so it stays crisp,
// responsive and readable by search engines.

const triggers = ["Email or form", "Phone call", "Chat message", "Schedule or webhook"];
const tools = ["CRM", "Calendar", "Helpdesk", "Database", "Docs and files", "Your APIs and MCP servers"];

function Column({ title, items, note }: { title: string; items: string[]; note: string }) {
  return (
    <div className="rounded-lg border border-line bg-ink/70 p-4">
      <p className="font-display font-semibold text-fg">{title}</p>
      <p className="mb-3 text-sm text-dim">{note}</p>
      <ul className="space-y-1.5">
        {items.map((i) => (
          <li key={i} className="rounded-md border border-line px-3 py-1.5 font-mono text-xs text-mute">
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Arrow() {
  return (
    <div aria-hidden className="flex items-center justify-center text-dim">
      <span className="hidden lg:block">⟶</span>
      <span className="lg:hidden">↓</span>
    </div>
  );
}

export default function AgentArchitecture() {
  return (
    <figure className="grid-paper rounded-xl border border-line bg-panel/60 p-5 sm:p-8">
      <div className="grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1.3fr_auto_1fr]">
        <Column title="Triggers" note="What starts the work" items={triggers} />
        <Arrow />
        <div className="rounded-lg border border-agent/50 bg-agent/[0.06] p-4">
          <p className="font-display font-semibold text-agent">AI agent</p>
          <p className="mb-3 text-sm text-dim">Decides the next step and acts</p>
          <dl className="space-y-2 text-sm">
            {[
              ["Model", "OpenAI, Claude, Gemini or open-source, chosen per task"],
              ["Instructions", "Your process, tone and business rules"],
              ["Knowledge", "Retrieval over your documents and records"],
              ["Memory", "Context scoped to the task and customer"],
              ["Guardrails", "Tool permissions, input and output checks"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-md border border-line bg-ink/70 px-3 py-2">
                <dt className="font-medium text-fg">{k}</dt>
                <dd className="text-mute">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Arrow />
        <Column title="Tools" note="Where it takes action" items={tools} />
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-human/50 bg-human/[0.07] p-4">
          <p className="font-display font-semibold text-human">Human approval</p>
          <p className="mt-1 text-sm text-mute">
            Sensitive actions such as sending, paying or deleting wait for a person. Unclear cases are escalated, not
            guessed.
          </p>
        </div>
        <div className="rounded-lg border border-line bg-ink/70 p-4">
          <p className="font-display font-semibold text-fg">Logs and evaluation</p>
          <p className="mt-1 text-sm text-mute">
            Every run is traced, so you can see what the agent did and why, and quality is measured against real
            examples.
          </p>
        </div>
      </div>
      <figcaption className="sr-only">
        Architecture of an AI agent: triggers start the work, the agent uses a model, instructions, knowledge, memory
        and guardrails to decide, takes action in your tools, asks a person to approve sensitive actions, and logs
        every run.
      </figcaption>
    </figure>
  );
}
