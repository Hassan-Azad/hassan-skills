// Shared by the contact form (for instant feedback) and the API route (the real check).

export const timelineOptions = [
  "As soon as possible",
  "Within a month",
  "In 1–3 months",
  "Just exploring for now",
] as const;

export const budgetOptions = [
  "Under $2,000",
  "$2,000 – $5,000",
  "$5,000 – $15,000",
  "Over $15,000",
  "Not sure yet",
] as const;

export interface Inquiry {
  name: string;
  email: string;
  company: string;
  website: string;
  problem: string;
  process: string;
  tools: string;
  timeline: string;
  budget: string;
}

export type InquiryErrors = Partial<Record<keyof Inquiry, string>>;

const limits: Record<keyof Inquiry, number> = {
  name: 100,
  email: 200,
  company: 150,
  website: 200,
  problem: 3000,
  process: 3000,
  tools: 500,
  timeline: 50,
  budget: 50,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Trims every field and keeps only known keys, so nothing unexpected reaches the email. */
export function normalizeInquiry(input: unknown): Inquiry {
  const src = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const get = (k: keyof Inquiry) => (typeof src[k] === "string" ? (src[k] as string).trim() : "");
  return {
    name: get("name"),
    email: get("email"),
    company: get("company"),
    website: get("website"),
    problem: get("problem"),
    process: get("process"),
    tools: get("tools"),
    timeline: get("timeline"),
    budget: get("budget"),
  };
}

export function validateInquiry(i: Inquiry): InquiryErrors {
  const errors: InquiryErrors = {};
  if (!i.name) errors.name = "Enter your name.";
  if (!i.email) errors.email = "Enter your business email.";
  else if (!EMAIL_RE.test(i.email)) errors.email = "Enter a valid email address, like name@company.com.";
  if (!i.company) errors.company = "Enter your company name.";
  if (i.problem.length < 10) errors.problem = "Describe the problem in a sentence or two.";
  if (i.process.length < 10) errors.process = "Describe the process you'd like to automate in a sentence or two.";
  if (!i.timeline || !(timelineOptions as readonly string[]).includes(i.timeline)) errors.timeline = "Choose a timeline.";
  if (i.budget && !(budgetOptions as readonly string[]).includes(i.budget)) errors.budget = "Choose a budget range.";

  for (const key of Object.keys(limits) as (keyof Inquiry)[]) {
    if (i[key].length > limits[key] && !errors[key]) {
      errors[key] = `Keep this under ${limits[key]} characters.`;
    }
  }
  return errors;
}
