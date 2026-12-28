import type { Faq } from "@/data/services";

/** Native disclosure widgets: accessible, crawlable, and no JavaScript needed. */
export default function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-lg font-semibold text-fg [&::-webkit-details-marker]:hidden">
            {f.q}
            <span
              aria-hidden
              className="mt-1 grid h-6 w-6 flex-none place-items-center rounded-full border border-line text-mute transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-prose text-mute">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
