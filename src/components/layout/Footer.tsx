import Link from "next/link";
import { services } from "@/data/services";
import { mainNav, site } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-mute">{site.role}. {site.tagline}</p>
        </div>

        <nav aria-label="Services">
          <p className="mb-3 font-display font-semibold text-fg">Services</p>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-mute hover:text-fg">
                  {s.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 font-display font-semibold text-fg">Contact</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="text-mute hover:text-fg">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-mute hover:text-fg">
                LinkedIn
              </a>
            </li>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-mute hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-page border-t border-line py-6 text-sm text-dim">
        © {new Date().getFullYear()} {site.name}. Working remotely with clients worldwide.
      </div>
    </footer>
  );
}
