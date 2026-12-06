import { afterEach, describe, expect, it, vi } from "vitest";
import { handleContactLinkClick, trackEvent } from "@/lib/analytics";

function clickLink(html: string) {
  document.body.innerHTML = html;
  const inner = document.querySelector("[data-click]") as Element;
  handleContactLinkClick({ target: inner } as unknown as Event);
}

describe("lead click tracking", () => {
  afterEach(() => {
    delete window.gtag;
    document.body.innerHTML = "";
  });

  it("sends call_click for a tel: link with only page_path and location", () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    clickLink('<footer><a href="tel:+18325135737"><span data-click>(832) 513-5737</span></a></footer>');
    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith("event", "call_click", {
      page_path: window.location.pathname,
      location: "footer",
    });
    expect(JSON.stringify(gtag.mock.calls)).not.toContain("8325135737");
  });

  it("sends text_click for an sms: link", () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    clickLink('<nav data-analytics-location="mobile_bar"><a data-click href="sms:+12817332812">Text</a></nav>');
    expect(gtag).toHaveBeenCalledWith("event", "text_click", {
      page_path: window.location.pathname,
      location: "mobile_bar",
    });
  });

  it("ignores other links", () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    clickLink('<a data-click href="mailto:info@boldremo.com">Email</a>');
    expect(gtag).not.toHaveBeenCalled();
  });

  it("does nothing and does not throw when gtag is missing or fails", () => {
    expect(() => trackEvent("generate_lead", { job_type: "Kitchen" })).not.toThrow();
    window.gtag = () => {
      throw new Error("blocked");
    };
    expect(() => trackEvent("generate_lead", { job_type: "Kitchen" })).not.toThrow();
  });
});
