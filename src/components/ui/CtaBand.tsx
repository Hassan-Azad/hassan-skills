import TrackedLink from "./TrackedLink";
import { Reveal } from "@/components/motion/Reveal";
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
    <section className="container-page py-16 md:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1d4ed8] via-[#3b3fd8] to-[#6d4ce0] px-7 py-12 text-white shadow-lift sm:px-12 md:py-16">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="aurora absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#34d3e8]/40 blur-[90px]" />
            <div className="aurora-slow absolute -bottom-28 left-10 h-72 w-72 rounded-full bg-white/15 blur-[90px]" />
            <div className="absolute inset-0 opacity-[0.15] [background-image:linear-gradient(rgb(255_255_255/0.5)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.5)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(90deg,transparent,black)]" />
          </div>
          <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
              <p className="mt-4 max-w-prose text-white/80">{body}</p>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <TrackedLink
                href={primaryCta.href}
                location={location}
                className="btn bg-white text-[#1d4ed8] shadow-card hover:-translate-y-0.5 hover:shadow-lift"
              >
                {primaryCta.label}
              </TrackedLink>
              <p className="text-sm text-white/70">{site.responseTime}</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
