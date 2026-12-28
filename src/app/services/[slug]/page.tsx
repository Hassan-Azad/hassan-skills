import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/ui/CtaBand";
import FaqList from "@/components/ui/FaqList";
import FlowDiagram from "@/components/ui/FlowDiagram";
import JsonLd from "@/components/ui/JsonLd";
import TrackedLink from "@/components/ui/TrackedLink";
import PageHero from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { getService, services } from "@/data/services";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, personId } from "@/lib/seo";
import { SITE_URL, primaryCta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.navLabel,
            serviceType: service.navLabel,
            description: service.metaDescription,
            url: `${SITE_URL}${path}`,
            provider: { "@id": personId },
            areaServed: "Worldwide",
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: service.navLabel, path },
          ]),
          faqJsonLd(service.faqs),
        ]}
      />

      {/* Intro */}
      <PageHero>
        <nav aria-label="Breadcrumb" className="text-sm text-dim">
          <Link href="/" className="hover:text-fg">Home</Link>
          <span aria-hidden className="mx-2">/</span>
          <span aria-current="page" className="text-mute">{service.navLabel}</span>
        </nav>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h1 className="rise text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-[3.6rem]">{service.title}</h1>
          <div className="rise space-y-4 text-lg text-mute" style={{ animationDelay: "0.15s" }}>
            {service.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <div className="pt-2">
              <TrackedLink href={primaryCta.href} location={`service_${service.slug}_intro`} className="btn-primary">
                {primaryCta.label}
              </TrackedLink>
            </div>
          </div>
        </div>
      </PageHero>

      {/* Flow */}
      <section className="container-page pb-20">
        <FlowDiagram steps={service.flow} title={service.flowTitle} />
      </section>

      {/* Capabilities */}
      <section className="border-t border-line bg-raised/50">
        <div className="container-page py-20">
          <Reveal>
            <h2 className="text-3xl font-semibold sm:text-4xl">What I build</h2>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {service.capabilities.map((c) => (
              <RevealItem
                key={c.title}
                className="card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-signal/40 hover:shadow-lift"
              >
                <span aria-hidden className="mb-4 block h-1 w-8 rounded-full bg-gradient-to-r from-signal to-agent" />
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-mute">{c.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Use cases */}
      <section className="container-page py-20">
        <Reveal>
          <h2 className="text-3xl font-semibold sm:text-4xl">Where it&apos;s used</h2>
        </Reveal>
        <RevealGroup className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2">
          {service.useCases.map((u) => (
            <RevealItem key={u.title} className="border-l-2 border-agent/60 pl-5">
              <h3 className="text-lg font-semibold">{u.title}</h3>
              <p className="mt-2 text-mute">{u.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Oversight + deliverables */}
      <section className="border-t border-line">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-2">
          <Reveal className="rounded-xl border border-human/40 bg-human/[0.06] p-7 shadow-card">
            <h2 className="text-2xl font-semibold">Human oversight and safety</h2>
            <ul className="mt-5 space-y-3">
              {service.oversight.map((o) => (
                <li key={o} className="flex gap-3 text-mute">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-human" />
                  {o}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="p-7 lg:p-0 lg:pt-7">
            <h2 className="text-2xl font-semibold">What you receive</h2>
            <ul className="mt-5 space-y-3">
              {service.deliverables.map((d) => (
                <li key={d} className="flex gap-3 text-mute">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-agent" />
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-raised/50">
        <div className="container-page grid gap-10 py-20 lg:grid-cols-[1fr_2fr]">
          <h2 className="text-3xl font-semibold sm:text-4xl">Common questions</h2>
          <FaqList faqs={service.faqs} />
        </div>
      </section>

      {/* Related */}
      <section className="container-page py-16">
        <h2 className="text-xl font-semibold">Related services</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {others.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="card group block h-full p-5 transition-all duration-300 hover:-translate-y-1 hover:border-signal/40 hover:shadow-lift">
                <span className="font-display font-semibold text-fg group-hover:text-signal">{s.navLabel}</span>
                <span className="mt-1 block text-sm text-mute">{s.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand location={`service_${service.slug}_footer`} />
    </>
  );
}
