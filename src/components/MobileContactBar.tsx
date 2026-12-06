import { MessageSquare, Phone } from "lucide-react";
import { useLocation } from "@/lib/router-compat";

// Phone-only bar pinned to the bottom of the screen. The spacer keeps it from covering page content.
export const MobileContactBar = () => {
  const location = useLocation();
  if (location.pathname.startsWith("/admin")) return null;

  return (
    <>
      <div className="h-[calc(4.5rem+env(safe-area-inset-bottom))] bg-primary md:hidden" aria-hidden="true" />
      <nav
        aria-label="Quick contact"
        data-analytics-location="mobile_bar"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] shadow-lg md:hidden"
      >
        <div className="grid grid-cols-2 gap-3 p-3">
          <a
            href="tel:+18325135737"
            className="flex h-12 items-center justify-center gap-2 rounded-md bg-primary text-base font-semibold text-primary-foreground"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call
          </a>
          <a
            href="sms:+12817332812"
            className="flex h-12 items-center justify-center gap-2 rounded-md border border-primary bg-background text-base font-semibold text-primary"
          >
            <MessageSquare className="h-5 w-5" aria-hidden="true" />
            Text
          </a>
        </div>
      </nav>
    </>
  );
};
