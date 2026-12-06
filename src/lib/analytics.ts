// Small Google Analytics helper. Sends an event only when gtag is loaded, and never throws.
// Never pass names, emails, phone numbers or message text to these functions.

type EventParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: string, params: EventParams = {}): void {
  try {
    if (typeof window === "undefined" || typeof window.gtag !== "function") return;
    window.gtag("event", name, params);
  } catch {
    // Analytics must never break the page.
  }
}

// Where on the page a link sits: an explicit data-analytics-location wins, then header or footer.
function linkLocation(link: Element): string {
  const marked = link.closest("[data-analytics-location]");
  const explicit = marked?.getAttribute("data-analytics-location");
  if (explicit) return explicit;
  if (link.closest("header")) return "header";
  if (link.closest("footer")) return "footer";
  return "page";
}

export function handleContactLinkClick(event: Event): void {
  try {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest("a[href]");
    if (!link) return;
    const href = (link.getAttribute("href") ?? "").toLowerCase();
    const name = href.startsWith("tel:") ? "call_click" : href.startsWith("sms:") ? "text_click" : null;
    if (!name) return;
    trackEvent(name, { page_path: window.location.pathname, location: linkLocation(link) });
  } catch {
    // Analytics must never break the page.
  }
}

// One delegated listener for every tel: and sms: link on the site. Returns a cleanup function.
export function listenForContactLinkClicks(): () => void {
  if (typeof document === "undefined") return () => {};
  document.addEventListener("click", handleContactLinkClick);
  return () => document.removeEventListener("click", handleContactLinkClick);
}
