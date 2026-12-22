import { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function StatusBadge({ status, className = "" }: { status: string; className?: string }) {
  return (
    <span
      className={`relative inline-flex w-fit items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
      {status}
    </span>
  );
}

export function ProjectTags({ tags, className = "" }: { tags: string[]; className?: string }) {
  return (
    <ul className={`relative flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-cyan-500/10 text-cyan-400"
        >
          <span className="w-1 h-1 rounded-full bg-cyan-400" />
          {tag}
        </li>
      ))}
    </ul>
  );
}

/** External link to a live product: followed (no nofollow), opens in a new tab. */
export function VisitButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="inline-flex w-fit items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-semibold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
    >
      {children}
      <ArrowUpRight size={16} />
    </a>
  );
}
