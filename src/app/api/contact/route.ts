import { NextResponse } from "next/server";
import { normalizeInquiry, validateInquiry, type Inquiry } from "@/lib/contact";
import { site } from "@/lib/site";

// Configuration (server-side only, never exposed to the browser):
//   RESEND_API_KEY      required. Resend API key.
//   CONTACT_TO_EMAIL    optional. Comma-separated recipients. Defaults to the site owner's inboxes.
//   CONTACT_FROM_EMAIL  optional. Sender on a domain verified in Resend, e.g. "hhive <hello@hhive.co>".
//                       Defaults to Resend's test sender, which only delivers to the Resend account owner.

const DEFAULT_TO = "viralfusion18@gmail.com,hassanazad917@gmail.com";
const DEFAULT_FROM = "Website inquiries <onboarding@resend.dev>";
const MIN_FILL_MS = 3000; // humans take longer than this to fill the form
const RATE_LIMIT = { max: 5, windowMs: 15 * 60 * 1000 };

// Simple per-instance rate limit. Good enough against casual abuse on a single server;
// replace with a shared store if the site runs on many instances.
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT.max;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

const labels: [keyof Inquiry, string][] = [
  ["name", "Name"],
  ["email", "Email"],
  ["company", "Company"],
  ["website", "Website"],
  ["problem", "Problem to solve"],
  ["process", "Process to automate"],
  ["tools", "Current tools"],
  ["timeline", "Timeline"],
  ["budget", "Budget"],
];

function renderEmail(i: Inquiry) {
  const rows = labels.map(([k, label]) => [label, i[k] || "(not provided)"] as const);
  const text = rows.map(([l, v]) => `${l}:\n${v}`).join("\n\n");
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#111">
<h2 style="margin:0 0 16px">New project inquiry</h2>
${rows
  .map(
    ([l, v]) =>
      `<p style="margin:0 0 14px"><strong>${escapeHtml(l)}</strong><br>${escapeHtml(v).replace(/\n/g, "<br>")}</p>`,
  )
  .join("\n")}
</div>`;
  return { text, html };
}

function fail(status: number, error: string, fields?: object) {
  return NextResponse.json({ ok: false, error, fields }, { status });
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail(400, "The form data couldn't be read. Refresh the page and try again.");
  }

  // Honeypot: a hidden field real visitors never fill. Answer as if it worked so bots don't adapt.
  if (typeof body.fax === "string" && body.fax.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const startedAt = Number(body.startedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return fail(400, "That was quicker than expected. Check your details and send the form again.");
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return fail(429, `Too many messages from this connection. Try again in 15 minutes or email ${site.email}.`);
  }

  const inquiry = normalizeInquiry(body);
  const errors = validateInquiry(inquiry);
  if (Object.keys(errors).length > 0) {
    return fail(422, "Some fields need attention.", errors);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set; inquiry not sent.");
    return fail(503, `The form isn't available right now. Email ${site.email} directly.`);
  }

  const to = (process.env.CONTACT_TO_EMAIL || DEFAULT_TO)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const { text, html } = renderEmail(inquiry);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
        to,
        reply_to: inquiry.email,
        subject: `New project inquiry: ${inquiry.company} (${inquiry.name})`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      console.error("[contact] Resend rejected the email:", res.status, await res.text());
      return fail(502, `Your message couldn't be sent. Try again, or email ${site.email} directly.`);
    }
  } catch (err) {
    console.error("[contact] Resend request failed:", err);
    return fail(502, `Your message couldn't be sent. Try again, or email ${site.email} directly.`);
  }

  return NextResponse.json({ ok: true });
}
