"use client";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { track } from "@/lib/analytics";
import {
  budgetOptions,
  normalizeInquiry,
  timelineOptions,
  validateInquiry,
  type Inquiry,
  type InquiryErrors,
} from "@/lib/contact";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const empty: Inquiry = {
  name: "",
  email: "",
  company: "",
  website: "",
  problem: "",
  process: "",
  tools: "",
  timeline: "",
  budget: "",
};

const inputClass =
  "w-full rounded-lg border border-line bg-ink px-3.5 py-3 text-fg placeholder:text-dim focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal aria-[invalid=true]:border-red-400";

function Field({
  id,
  label,
  optional,
  hint,
  error,
  children,
}: {
  id: keyof Inquiry;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium text-fg">
        {label}
        {optional && <span className="font-normal text-dim"> (optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mb-2 text-sm text-dim">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [form, setForm] = useState<Inquiry>(empty);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const startedAt = useRef(0);
  const fax = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  const set = (k: keyof Inquiry) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const a11y = (k: keyof Inquiry, hint = false) => ({
    id: k,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": [hint ? `${k}-hint` : "", errors[k] ? `${k}-error` : ""].filter(Boolean).join(" ") || undefined,
  });

  const focusFirstError = (errs: InquiryErrors) => {
    const first = (Object.keys(empty) as (keyof Inquiry)[]).find((k) => errs[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const inquiry = normalizeInquiry(form);
    const clientErrors = validateInquiry(inquiry);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus("idle");
      focusFirstError(clientErrors);
      return;
    }

    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...inquiry, fax: fax.current?.value ?? "", startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: boolean; error?: string; fields?: InquiryErrors }
        | null;

      if (res.ok && data?.ok) {
        setStatus("sent");
        setForm(empty);
        track("contact_submit_success", { timeline: inquiry.timeline, budget: inquiry.budget || "none" });
        return;
      }
      if (data?.fields) {
        setErrors(data.fields);
        focusFirstError(data.fields);
      }
      setStatus("error");
      setMessage(data?.error ?? `Your message couldn't be sent. Try again, or email ${site.email} directly.`);
      track("contact_submit_error", { status: res.status });
    } catch {
      setStatus("error");
      setMessage(`Your message couldn't be sent. Check your connection and try again, or email ${site.email}.`);
      track("contact_submit_error", { status: 0 });
    }
  }

  if (status === "sent") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-xl border border-line bg-panel p-8 focus:outline-none"
      >
        <CheckCircle2 className="text-agent" size={32} aria-hidden />
        <h2 className="mt-4 text-2xl font-semibold">Inquiry sent</h2>
        <p className="mt-3 max-w-prose text-mute">
          Thanks. I&apos;ve received your project details and will reply by email. {site.responseTime} If it&apos;s a
          good fit, the reply will include times for a discovery call.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="link mt-6 text-sm">
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6 rounded-xl border border-line bg-panel p-6 sm:p-8">
      {status === "error" && message && (
        <div role="alert" className="rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {message}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <input {...a11y("name")} type="text" autoComplete="name" value={form.name} onChange={set("name")} className={inputClass} />
        </Field>
        <Field id="email" label="Business email" error={errors.email}>
          <input {...a11y("email")} type="email" autoComplete="email" value={form.email} onChange={set("email")} className={inputClass} />
        </Field>
        <Field id="company" label="Company name" error={errors.company}>
          <input {...a11y("company")} type="text" autoComplete="organization" value={form.company} onChange={set("company")} className={inputClass} />
        </Field>
        <Field id="website" label="Website" optional error={errors.website}>
          <input {...a11y("website")} type="text" inputMode="url" autoComplete="url" placeholder="company.com" value={form.website} onChange={set("website")} className={inputClass} />
        </Field>
      </div>

      <Field id="problem" label="What problem do you want to solve?" error={errors.problem}>
        <textarea {...a11y("problem")} rows={3} value={form.problem} onChange={set("problem")} className={inputClass} />
      </Field>

      <Field
        id="process"
        label="What process would you like to automate?"
        hint="For example: replying to enquiries, booking appointments, entering data into your CRM."
        error={errors.process}
      >
        <textarea {...a11y("process", true)} rows={3} value={form.process} onChange={set("process")} className={inputClass} />
      </Field>

      <Field id="tools" label="Tools or software you use today" optional error={errors.tools}>
        <input {...a11y("tools")} type="text" placeholder="HubSpot, Gmail, Google Sheets…" value={form.tools} onChange={set("tools")} className={inputClass} />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="timeline" label="Expected timeline" error={errors.timeline}>
          <select {...a11y("timeline")} value={form.timeline} onChange={set("timeline")} className={inputClass}>
            <option value="">Choose one</option>
            {timelineOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field id="budget" label="Budget range" optional error={errors.budget}>
          <select {...a11y("budget")} value={form.budget} onChange={set("budget")} className={inputClass}>
            <option value="">Prefer not to say</option>
            {budgetOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </Field>
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="fax">Fax</label>
        <input ref={fax} id="fax" name="fax" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-dim">Your details are used only to reply to this inquiry.</p>
        <button type="submit" disabled={status === "sending"} className="btn-primary disabled:cursor-not-allowed disabled:opacity-70">
          {status === "sending" ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden />
              Sending inquiry
            </>
          ) : (
            "Send inquiry"
          )}
        </button>
      </div>
    </form>
  );
}
