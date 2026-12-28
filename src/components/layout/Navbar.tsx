"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { services } from "@/data/services";
import { mainNav, primaryCta } from "@/lib/site";
import TrackedLink from "@/components/ui/TrackedLink";
import Logo from "./Logo";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);

  // Close menus on navigation.
  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Close the services menu on outside click or Escape.
  useEffect(() => {
    if (!servicesOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setServicesOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkClass = (active: boolean) =>
    `rounded-md px-3 py-2 text-[0.95rem] transition-colors ${
      active ? "text-fg" : "text-mute hover:text-fg"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur-md">
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between gap-6">
        <Logo />

        <ul className="hidden items-center gap-1 md:flex">
          <li ref={servicesRef} className="relative">
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen((o) => !o)}
              className={`${linkClass(isActive("/services"))} inline-flex items-center gap-1`}
            >
              Services
              <ChevronDown size={15} className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            {servicesOpen && (
              <div
                id="services-menu"
                className="absolute left-0 top-full mt-2 w-[22rem] rounded-xl border border-line bg-panel p-2 shadow-2xl shadow-black/40"
              >
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="block rounded-lg px-3 py-2.5 hover:bg-raised"
                  >
                    <span className="block font-medium text-fg">{s.navLabel}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-dim">{s.summary}</span>
                  </Link>
                ))}
              </div>
            )}
          </li>
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={linkClass(isActive(item.href))}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <TrackedLink
          href={primaryCta.href}
          location="navbar"
          className="btn-primary hidden px-4 py-2 text-sm md:inline-flex"
        >
          {primaryCta.label}
        </TrackedLink>

        <button
          type="button"
          className="-mr-2 rounded-md p-2 text-mute hover:text-fg md:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-line bg-ink md:hidden">
          <div className="container-page flex flex-col py-4">
            <p className="px-3 pb-1 pt-2 text-sm text-dim">Services</p>
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-md px-3 py-2.5 text-fg hover:bg-panel">
                {s.navLabel}
              </Link>
            ))}
            <div className="my-3 h-px bg-line" />
            {mainNav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-md px-3 py-2.5 text-fg hover:bg-panel">
                {item.label}
              </Link>
            ))}
            <TrackedLink href={primaryCta.href} location="mobile_menu" className="btn-primary mt-4">
              {primaryCta.label}
            </TrackedLink>
          </div>
        </div>
      )}
    </header>
  );
}
