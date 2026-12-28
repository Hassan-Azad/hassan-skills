import Link from "next/link";
import { services } from "@/data/services";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container-page py-24 md:py-32">
      <p className="font-mono text-sm text-dim">404</p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">This page doesn&apos;t exist</h1>
      <p className="mt-5 max-w-prose text-lg text-mute">
        The link may be old or mistyped. These pages are a good place to continue:
      </p>
      <ul className="mt-8 space-y-3">
        <li><Link href="/" className="link">Home</Link></li>
        {services.map((s) => (
          <li key={s.slug}>
            <Link href={`/services/${s.slug}`} className="link">{s.navLabel}</Link>
          </li>
        ))}
        <li><Link href="/contact" className="link">Contact</Link></li>
      </ul>
    </section>
  );
}
