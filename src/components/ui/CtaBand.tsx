import TrackedLink from "./TrackedLink";
import { primaryCta, site } from "@/lib/site";

export default function CtaBand({
  title = "Discuss your AI automation project",
  body = "Tell me which process takes too much of your team's time. I'll tell you honestly whether an agent or automation can help, and what it would take.",
  location,
}: {
  title?: string;
  body?: string;
  location: string;
}) {
  return (
    <section className="border-t border-line bg-panel">
      <div className="container-page grid gap-8 py-16 md:grid-cols-[1.4fr_1fr] md:items-end md:py-20">
        <div>
          <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-prose text-mute">{body}</p>
        </div>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <TrackedLink href={primaryCta.href} location={location} className="btn-primary">
            {primaryCta.label}
          </TrackedLink>
          <p className="text-sm text-dim">{site.responseTime}</p>
        </div>
      </div>
    </section>
  );
}
