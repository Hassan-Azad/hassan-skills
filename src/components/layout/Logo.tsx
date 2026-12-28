import Link from "next/link";

/** Wordmark with a small node graph: an agent (cyan) connected to tools and a person (violet). */
export default function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Hassan Azad, home">
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden className="transition-transform duration-500 group-hover:rotate-[20deg]">
        <path d="M13 13 L4 5 M13 13 L22 6 M13 13 L13 23" className="stroke-line" strokeWidth="2" />
        <circle cx="4" cy="5" r="2.5" className="fill-dim" />
        <circle cx="22" cy="6" r="2.5" className="fill-dim" />
        <circle cx="13" cy="23" r="2.5" className="fill-human" />
        <circle cx="13" cy="13" r="4.5" className="fill-agent" />
      </svg>
      <span className="font-display text-[1.05rem] font-semibold tracking-tight text-fg">Hassan Azad</span>
    </Link>
  );
}
