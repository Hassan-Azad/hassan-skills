import type { FlowStep } from "@/data/services";

// Colour encodes who acts at each step: cyan for the AI, violet for a person.
const kindStyle: Record<FlowStep["kind"], { dot: string; tag: string; name: string }> = {
  trigger: { dot: "border-dim bg-ink", tag: "text-dim", name: "Trigger" },
  agent: { dot: "border-agent bg-agent/20", tag: "text-agent", name: "AI" },
  tool: { dot: "border-agent bg-ink", tag: "text-agent", name: "Tool" },
  decision: { dot: "border-fg bg-ink rotate-45 rounded-none", tag: "text-fg", name: "Rule" },
  human: { dot: "border-human bg-human/25", tag: "text-human", name: "Person" },
  result: { dot: "border-fg bg-fg", tag: "text-fg", name: "Outcome" },
};

// Literal class names so Tailwind generates them.
const lgCols: Record<number, string> = {
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

/** An ordered workflow: vertical on small screens, horizontal on large ones. */
export default function FlowDiagram({ steps, title }: { steps: FlowStep[]; title: string }) {
  return (
    <figure className="grid-paper rounded-xl border border-line bg-panel/60 p-6 sm:p-8">
      <figcaption className="mb-6 font-display text-lg font-semibold text-fg">{title}</figcaption>
      <ol className={`relative grid gap-6 lg:gap-4 ${lgCols[steps.length] ?? "lg:grid-cols-6"}`}>
        {steps.map((step, i) => {
          const s = kindStyle[step.kind];
          return (
            <li key={step.label} className="relative pl-8 lg:pl-0 lg:pt-8">
              {/* connector */}
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-[7px] top-5 h-[calc(100%+0.5rem)] w-px bg-line lg:left-4 lg:top-[7px] lg:h-px lg:w-[calc(100%+0.25rem)]"
                />
              )}
              <span
                aria-hidden
                className={`absolute left-0 top-1 h-[15px] w-[15px] rounded-full border-2 lg:top-0 ${s.dot}`}
              />
              <p className={`font-mono text-xs ${s.tag}`}>
                {i + 1}. {s.name}
              </p>
              <p className="mt-1 font-display font-semibold text-fg">{step.label}</p>
              <p className="mt-1 text-sm leading-snug text-mute">{step.detail}</p>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
