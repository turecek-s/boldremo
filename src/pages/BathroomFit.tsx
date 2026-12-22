import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { useRef, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SeoHead } from "@/components/SeoHead";
import { pricingTiers } from "@/components/PricingSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { trackEvent } from "@/lib/analytics";
import { Link } from "@/lib/router-compat";

const BATHROOM_OPTIONS = ["Master", "Guest/hall", "Other"];
const AREA_OPTIONS = [
  "Kingwood",
  "Humble",
  "Atascocita",
  "The Heights",
  "Memorial",
  "Bellaire",
  "River Oaks",
  "West Houston",
  "Other",
];
const OWNER_OPTIONS = ["Yes", "No"];
const BUDGET_OPTIONS = ["$15k+", "$30k+", "$50k+", "Not sure"];
const HEARD_OPTIONS = ["Google", "Referral", "Nextdoor", "Facebook", "Yelp", "Drove by", "Other"];

const fullMasterTier = pricingTiers[0]!;
const spaMasterTier = pricingTiers[1]!;
const guestHallTier = pricingTiers[2]!;

export function getMatchingTierTitles(bathroom: string, budget: string): string[] {
  if (bathroom === "Guest/hall") {
    return [guestHallTier.title];
  }

  if (bathroom === "Master") {
    if (budget === "$50k+") return [spaMasterTier.title];
    if (budget === "$15k+" || budget === "$30k+" || budget === "Not sure") {
      return [fullMasterTier.title];
    }
  }

  if (bathroom === "Other") {
    if (budget === "$15k+") return [guestHallTier.title];
    if (budget === "$30k+") return [fullMasterTier.title];
    if (budget === "$50k+") return [spaMasterTier.title];
    if (budget === "Not sure") {
      return [fullMasterTier.title, spaMasterTier.title, guestHallTier.title];
    }
  }

  return [];
}

type SendStatus = "idle" | "sending" | "sent" | "failed";

interface FitSubmission {
  body: Record<string, unknown>;
  tierShown: string;
  area: string;
}

const BathroomFit = () => {
  const { toast } = useToast();
  const [sendStatus, setSendStatus] = useState<SendStatus>("idle");
  const sendingRef = useRef(false);
  const submissionRef = useRef<FitSubmission | null>(null);
  const [bathroom, setBathroom] = useState("");
  const [area, setArea] = useState("");
  const [ownerOccupied, setOwnerOccupied] = useState("");
  const [budget, setBudget] = useState("");
  const [heardFrom, setHeardFrom] = useState("");
  const [matchedTierTitles, setMatchedTierTitles] = useState<string[]>([]);

  // Sends the saved answers in the background. The match result stays on screen whatever happens here.
  const sendSubmission = async () => {
    const submission = submissionRef.current;
    if (!submission || sendingRef.current) return;

    sendingRef.current = true;
    setSendStatus("sending");

    try {
      const { data: responseData, error } = await supabase.functions.invoke("send-contact-email", {
        body: submission.body,
      });

      if (error) throw error;
      if (responseData?.error) throw new Error("The fit form was not accepted");

      trackEvent("generate_lead", { job_type: "fit_form", area: submission.area });
      trackEvent("fit_form_submit", { tier: submission.tierShown });
      setSendStatus("sent");
    } catch (error) {
      console.error("Error submitting fit form:", error);
      setSendStatus("failed");
    } finally {
      sendingRef.current = false;
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (sendingRef.current || submissionRef.current) return;

    if (!bathroom || !budget || !heardFrom) {
      toast({
        title: "Please check your form",
        description: "Please choose your bathroom, rough budget, and how you heard about us.",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData(event.currentTarget);
    const fullName = String(formData.get("name") ?? "").trim();
    const nameParts = fullName.split(/\s+/).filter(Boolean);

    if (nameParts.length < 2) {
      toast({
        title: "Please check your form",
        description: "Please enter your first and last name",
        variant: "destructive",
      });
      return;
    }

    const email = String(formData.get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({
        title: "Please check your form",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    const phone = String(formData.get("phone") ?? "").trim();
    if (!/^[0-9\s()+\-]+$/.test(phone) || phone.replace(/\D/g, "").length < 10) {
      toast({
        title: "Please check your form",
        description: "Please enter a valid phone number with at least 10 digits.",
        variant: "destructive",
      });
      return;
    }

    const firstName = nameParts[0]!;
    const lastName = nameParts.slice(1).join(" ");
    const tierTitles = getMatchingTierTitles(bathroom, budget);
    const tierShown = tierTitles.length === 3 ? "All three" : tierTitles[0] ?? "All three";
    const message = [
      "Fit form answers for my bathroom remodel.",
      `Bathroom: ${bathroom}`,
      `Area: ${area || "Not given"}`,
      `Own and live in the home: ${ownerOccupied || "Not given"}`,
      `Rough budget: ${budget}`,
      `Heard about us: ${heardFrom}`,
      `Option shown: ${tierShown}`,
    ].join("\n");

    // TODO (backend owner): the contact function only reads firstName, lastName, email, phone, message, smsConsent, jobType, area. Fit answers travel inside message. The extra keys are for a future CRM field mapping.
    const body = {
      firstName,
      lastName,
      email,
      phone,
      message,
      smsConsent: false,
      jobType: `Fit form: ${bathroom} bath`,
      ...(area ? { area } : {}),
      website: formData.get("website"),
      source: "bathroom-fit",
      bathroom,
      ownerOccupied,
      budget,
      heardFrom,
      tierShown,
    };

    submissionRef.current = { body, tierShown, area };
    setMatchedTierTitles(tierTitles);
    window.scrollTo({ top: 0, behavior: "smooth" });
    void sendSubmission();
  };

  const matchedTiers = pricingTiers.filter((tier) => matchedTierTitles.includes(tier.title));

  return (
    <>
      <SeoHead path="/bathroom-fit" />
      <BreadcrumbSchema items={[{ name: "Bathroom Fit Check", path: "/bathroom-fit" }]} />
      <Header />
      <main>
        <section className="pt-32 pb-16 bg-muted">
          <div className="container-custom text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold text-foreground mb-4">
              Is BoldREMO a fit for your bathroom?
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Answer a few quick questions. We will show the option that matches your bathroom.
            </p>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto bg-card border border-border rounded-lg p-8">
              {matchedTiers.length > 0 ? (
                <div>
                  <div className="flex flex-col md:flex-row justify-center gap-8 mb-10">
                    {matchedTiers.map((tier) => (
                      <div
                        key={tier.title}
                        className="w-full md:max-w-sm bg-card border border-border rounded-lg p-8 text-center"
                      >
                        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-6">
                          <tier.icon className="h-7 w-7" />
                        </div>
                        <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                          {tier.title}
                        </h3>
                        <p className="text-2xl sm:text-3xl font-serif font-bold text-primary mb-2">
                          {tier.priceRange}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="text-center text-muted-foreground text-sm max-w-2xl mx-auto mb-6">
                    Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you.
                  </p>
                  <div className="text-center mb-8">
                    {sendStatus === "sending" && (
                      <p role="status" className="text-sm text-muted-foreground">
                        Sending your copy...
                      </p>
                    )}
                    {sendStatus === "sent" && (
                      <p role="status" className="text-sm text-muted-foreground">
                        Your answers have been sent to BoldREMO.
                      </p>
                    )}
                    {sendStatus === "failed" && (
                      <div
                        role="alert"
                        className="max-w-xl mx-auto rounded-lg border border-destructive/40 bg-destructive/5 p-4"
                      >
                        <p className="text-sm text-foreground mb-3">
                          We could not send your answers. Please call (832) 513-5737 or email info@boldremo.com so we get your request.
                        </p>
                        <Button type="button" variant="outline" size="sm" onClick={() => void sendSubmission()}>
                          Try again
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    <Button asChild size="lg">
                      <Link to="/contact">Book $75 design consult</Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="absolute -left-[9999px]" aria-hidden="true">
                    <Label htmlFor="website">Website</Label>
                    <Input id="website" name="website" tabIndex={-1} autoComplete="off" />
                  </div>

                  <div className="space-y-3">
                    <Label id="bathroom-label">Which bathroom?</Label>
                    <RadioGroup
                      value={bathroom}
                      onValueChange={setBathroom}
                      aria-labelledby="bathroom-label"
                      aria-required="true"
                      className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                    >
                      {BATHROOM_OPTIONS.map((option, index) => (
                        <div key={option} className="flex items-center gap-2">
                          <RadioGroupItem value={option} id={`bathroom-${index}`} />
                          <Label htmlFor={`bathroom-${index}`} className="font-normal">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="area">Area (optional)</Label>
                    <Select value={area} onValueChange={setArea}>
                      <SelectTrigger id="area">
                        <SelectValue placeholder="Select your area" />
                      </SelectTrigger>
                      <SelectContent>
                        {AREA_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label id="owner-label">Do you own and live in the home? (optional)</Label>
                    <RadioGroup
                      value={ownerOccupied}
                      onValueChange={setOwnerOccupied}
                      aria-labelledby="owner-label"
                      className="flex gap-6"
                    >
                      {OWNER_OPTIONS.map((option, index) => (
                        <div key={option} className="flex items-center gap-2">
                          <RadioGroupItem value={option} id={`owner-${index}`} />
                          <Label htmlFor={`owner-${index}`} className="font-normal">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="space-y-3">
                    <Label id="budget-label">Rough budget</Label>
                    <RadioGroup
                      value={budget}
                      onValueChange={setBudget}
                      aria-labelledby="budget-label"
                      aria-required="true"
                      className="grid grid-cols-2 gap-3"
                    >
                      {BUDGET_OPTIONS.map((option, index) => (
                        <div key={option} className="flex items-center gap-2">
                          <RadioGroupItem value={option} id={`budget-${index}`} />
                          <Label htmlFor={`budget-${index}`} className="font-normal">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="heardFrom">How did you hear about us?</Label>
                    <Select value={heardFrom} onValueChange={setHeardFrom}>
                      <SelectTrigger id="heardFrom" aria-required="true">
                        <SelectValue placeholder="Select one" />
                      </SelectTrigger>
                      <SelectContent>
                        {HEARD_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" autoComplete="name" maxLength={100} required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" autoComplete="email" maxLength={255} required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={20} required />
                  </div>

                  <Button type="submit" className="w-full">
                    See my match
                  </Button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default BathroomFit;
