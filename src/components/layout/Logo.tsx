import Link from "next/link";

/** Wordmark with a small node graph: an agent (cyan) connected to tools. */
export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Hassan Azad, home">
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden>
        <path d="M13 13 L4 5 M13 13 L22 6 M13 13 L13 23" stroke="#1E2942" strokeWidth="2" />
        <circle cx="4" cy="5" r="2.5" fill="#A3AEC4" />
        <circle cx="22" cy="6" r="2.5" fill="#A3AEC4" />
        <circle cx="13" cy="23" r="2.5" fill="#A08CF7" />
        <circle cx="13" cy="13" r="4.5" fill="#34D3E8" />
      </svg>
      <span className="font-display text-[1.05rem] font-semibold tracking-tight text-fg">Hassan Azad</span>
    </Link>
  );
}
