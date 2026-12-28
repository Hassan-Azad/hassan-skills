"use client";
import { useState } from "react";
import { RotateCcw } from "lucide-react";

type Kind = "trigger" | "ai" | "tool" | "rule" | "human" | "done";

const kindStyle: Record<Kind, string> = {
  trigger: "text-dim",
  ai: "text-agent",
  tool: "text-agent",
  rule: "text-fg",
  human: "text-human",
  done: "text-fg",
};

// A simulated run of a lead-qualification agent. Company and email are fictional
// (.example domain is reserved for examples), and the panel is labelled as simulated.
const steps: { t: string; kind: Kind; label: string; text: string; sub?: string }[] = [
  {
    t: "0.0s",
    kind: "trigger",
    label: "email",
    text: "New enquiry from sam@northwind-dental.example",
    sub: "“We miss a lot of calls after hours. Can AI help?”",
  },
  { t: "0.8s", kind: "ai", label: "classify", text: "Sales enquiry, interest: voice receptionist" },
  { t: "1.4s", kind: "tool", label: "crm.search", text: "No existing record for Northwind Dental" },
  { t: "2.6s", kind: "tool", label: "web.research", text: "3 clinics, online booking, open 6 days" },
  { t: "3.1s", kind: "rule", label: "qualify", text: "Matches ideal-customer rules: qualified" },
  { t: "4.2s", kind: "ai", label: "draft", text: "Reply drafted with two discovery-call slots" },
  { t: "4.3s", kind: "human", label: "approval", text: "Sales lead approved the reply" },
  { t: "4.9s", kind: "done", label: "done", text: "Reply sent, CRM record created, team notified" },
];

const STEP_DELAY = 0.55; // seconds between lines during the reveal

export default function AgentTrace() {
  const [run, setRun] = useState(0);

  // The "dark" class re-scopes the theme tokens, so this panel stays dark in both themes.
  return (
    <figure className="dark relative overflow-hidden rounded-xl border border-line bg-panel text-fg shadow-lift ring-1 ring-black/5">
      <figcaption className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
        <span className="flex items-center gap-2.5 font-mono text-xs text-mute">
          <span className="relative flex h-2 w-2" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-agent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-agent" />
          </span>
          lead-qualifier agent run
        </span>
        <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-dim">Simulated example</span>
      </figcaption>

      <ol key={run} className="space-y-0 px-4 py-4 font-mono text-[0.8rem] leading-relaxed sm:px-5">
        {steps.map((s, i) => (
          <li
            key={s.label + i}
            className="trace-line grid grid-cols-[3rem_6.5rem_1fr] gap-x-3 border-l border-line py-1.5 pl-3 max-sm:grid-cols-[2.6rem_1fr]"
            style={{ animationDelay: `${0.4 + i * STEP_DELAY}s` }}
          >
            <span className="text-dim">{s.t}</span>
            <span className={`${kindStyle[s.kind]} max-sm:hidden`}>{s.label}</span>
            <span className="text-fg/90">
              <span className={`${kindStyle[s.kind]} sm:hidden`}>{s.label} </span>
              {s.text}
              {s.sub && <span className="mt-0.5 block font-body italic text-mute">{s.sub}</span>}
            </span>
          </li>
        ))}
      </ol>

      {/* Progress bar fills while the run plays. */}
      <div key={`bar-${run}`} className="h-0.5 bg-line" aria-hidden>
        <div
          className="trace-bar h-full origin-left bg-gradient-to-r from-agent via-signal to-human"
          style={{ animation: `trace-progress ${0.4 + steps.length * STEP_DELAY}s linear both` }}
        />
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-3 text-xs text-dim sm:px-5">
        <span className="flex flex-wrap gap-x-4 gap-y-1">
          <span><span className="text-agent">●</span> AI step</span>
          <span><span className="text-human">●</span> Person approves</span>
        </span>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-mute hover:text-fg"
        >
          <RotateCcw size={13} aria-hidden />
          Replay
        </button>
      </div>
    </figure>
  );
}
