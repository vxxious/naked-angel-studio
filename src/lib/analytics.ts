type EventName =
  | "select_size"
  | "change_quantity"
  | "quick_add"
  | "add_to_cart";

type EventParams = Record<string, string | number | boolean | null | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Lightweight analytics dispatcher. Sends to gtag/dataLayer when present and
 * always emits a DOM CustomEvent so other listeners (or tests) can observe it.
 */
export function track(event: EventName, params: EventParams = {}) {
  if (typeof window === "undefined") return;

  const payload = { ...params };

  if (typeof window.gtag === "function") {
    window.gtag("event", event, payload);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event, ...payload });
  }

  window.dispatchEvent(new CustomEvent("analytics", { detail: { event, ...payload } }));
}
