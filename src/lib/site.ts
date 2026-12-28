// Business details used across the site, metadata and structured data.
// Keep this accurate: everything here is public and feeds JSON-LD.

export const SITE_URL = "https://www.hhive.co";

export const site = {
  name: "Hassan Azad",
  brand: "hhive",
  role: "AI Agent Engineering & Business Automation",
  tagline: "I build practical AI systems that connect intelligence with real business workflows.",
  description:
    "Hassan Azad designs and builds AI agents, voice AI assistants and business automations that qualify leads, serve customers and take repetitive work off your team.",
  email: "hassanazad917@gmail.com",
  linkedin: "https://www.linkedin.com/in/hassan-azad000",
  responseTime: "I usually reply within 24 hours.",
} as const;

export const primaryCta = { label: "Book a discovery call", href: "/contact" } as const;

export const mainNav = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
