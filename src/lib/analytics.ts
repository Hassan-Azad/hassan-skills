// One place to record conversion events. No analytics vendor is loaded yet:
// once one is approved, wire it here (GA4 via dataLayer and Plausible are supported).

type EventProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    plausible?: (event: string, options?: { props?: EventProps }) => void;
  }
}

export type ConversionEvent = "cta_click" | "contact_submit_success" | "contact_submit_error";

export function track(event: ConversionEvent, props: EventProps = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer?.push({ event, ...props });
  window.plausible?.(event, { props });
}
