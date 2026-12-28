"use client";
import type { FlowStep } from "@/data/services";
import { useInView } from "@/components/motion/Reveal";

// Colour encodes who acts at each step: cyan for the AI, violet for a person.
const kindStyle: Record<FlowStep["kind"], { dot: string; tag: string; name: string }> = {
  trigger: { dot: "border-dim bg-panel", tag: "text-dim", name: "Trigger" },
  agent: { dot: "border-agent bg-agent/25", tag: "text-agent", name: "AI" },
  tool: { dot: "border-agent bg-panel", tag: "text-agent", name: "Tool" },
  decision: { dot: "border-fg bg-panel rounded-none", tag: "text-fg", name: "Rule" },
  human: { dot: "border-human bg-human/30", tag: "text-human", name: "Person" },
  result: { dot: "border-fg bg-fg", tag: "text-fg", name: "Outcome" },
};

// Literal class names so Tailwind generates them.
const lgCols: Record<number, string> = {
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

/** An ordered workflow that draws itself step by step when it scrolls into view (CSS in globals.css). */
export default function FlowDiagram({ steps, title }: { steps: FlowStep[]; title: string }) {
  const ref = useInView<HTMLElement>();
  return (
    <figure ref={ref} data-flow className="grid-paper card p-6 sm:p-8">
      <figcaption className="mb-6 font-display text-lg font-semibold text-fg">{title}</figcaption>
      <ol className={`relative grid gap-6 lg:gap-4 ${lgCols[steps.length] ?? "lg:grid-cols-6"}`}>
        {steps.map((step, i) => {
          const s = kindStyle[step.kind];
          return (
            <li
              key={step.label}
              className="flow-step relative pl-8 lg:pl-0 lg:pt-8"
              style={{ "--i": i } as React.CSSProperties}
            >
              {i < steps.length - 1 && (
                <>
                  <span
                    aria-hidden
                    className="flow-line-y absolute left-[7px] top-5 h-[calc(100%+0.5rem)] w-0.5 bg-gradient-to-b from-agent/60 to-line lg:hidden"
                  />
                  <span
                    aria-hidden
                    className="flow-line-x absolute left-4 top-[7px] hidden h-0.5 w-[calc(100%+0.25rem)] bg-gradient-to-r from-agent/60 to-line lg:block"
                  />
                </>
              )}
              <span
                aria-hidden
                className={`flow-dot absolute left-0 top-1 z-10 h-[15px] w-[15px] rounded-full border-2 lg:top-0 ${s.dot} ${
                  step.kind === "decision" ? "flow-dot-diamond" : ""
                }`}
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
