"use client";
import Link from "next/link";
import type { ComponentProps } from "react";
import { track } from "@/lib/analytics";

type Props = ComponentProps<typeof Link> & { location: string };

/** A link that records a cta_click event with where on the site it was clicked. */
export default function TrackedLink({ location, onClick, ...props }: Props) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        track("cta_click", { location, href: String(props.href) });
        onClick?.(e);
      }}
    />
  );
}
