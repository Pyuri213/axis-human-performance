const META_STANDARD_EVENTS = {
  lead_generated: "Lead",
  whatsapp_handoff: "Contact",
};

/**
 * Safe analytics wrapper: pushes to window.dataLayer (GTM/GA4)
 * and window.fbq (Meta Pixel) when available; no-op otherwise.
 */
export function track(event, props = {}) {
  if (typeof window === "undefined") return;

  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event, ...props });
    }
  } catch {
    // Ignore analytics errors so UX is never blocked
  }

  try {
    if (typeof window.fbq === "function") {
      const standardEvent = META_STANDARD_EVENTS[event];
      if (standardEvent) {
        window.fbq("track", standardEvent, props);
      } else {
        window.fbq("trackCustom", event, props);
      }
    }
  } catch {
    // Ignore pixel errors so UX is never blocked
  }
}
