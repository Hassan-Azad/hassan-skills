"use client";
import { useEffect, useRef } from "react";

// Progressive enhancement: content is visible by default. Only when JavaScript runs
// (html.js, set in the layout's head script) is it hidden until it scrolls into view.
// CSS in globals.css does the animation; this only flags elements as "in view".

export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Already on screen (or no observer support, or a tall crawler viewport): show right away.
    if (!("IntersectionObserver" in window) || el.getBoundingClientRect().top < window.innerHeight) {
      setTimeout(() => (el.dataset.in = ""), 30);
      if (!("IntersectionObserver" in window)) return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.in = "";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** Fades and lifts its content into place the first time it scrolls into view. */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useInView<HTMLDivElement>();
  return (
    <div ref={ref} data-reveal className={className} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}

/** Reveals its RevealItem children one after another. */
export function RevealGroup({
  children,
  className = "",
  stagger = 0.08,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "ul" | "ol";
}) {
  const ref = useInView<HTMLElement>();
  const Tag = as as "div";
  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      data-reveal-group
      className={className}
      style={{ "--stagger": `${stagger}s` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}

export function RevealItem({
  children,
  className = "",
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const Tag = as as "div";
  return (
    <Tag data-reveal-item className={className}>
      {children}
    </Tag>
  );
}
