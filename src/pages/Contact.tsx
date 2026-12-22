import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SeoHead } from "@/components/SeoHead";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trackEvent } from "@/lib/analytics";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";
import { useState } from "react";
import { Link } from "@/lib/router-compat";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const JOB_TYPES = ["Full bathroom remodel", "Tub to shower", "Shower remodel", "Kitchen", "Other"];
const TIMINGS = ["ASAP", "1 to 3 months", "3 to 6 months", "Just planning"];
const DESIGN_IDEAS = ["Yes", "Somewhat", "Not yet"];

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [jobType, setJobType] = useState("");
  const [timing, setTiming] = useState("");
  const [designIdea, setDesignIdea] = useState("");


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const phoneValue = formData.get("phone") as string | null;

    if (smsConsent && (!phoneValue || phoneValue.trim().length === 0)) {
      toast({
        title: "Phone number required",
        description: "Please provide a phone number if you opt in to SMS updates.",
        variant: "destructive",
      });
      return;
    }

    if (!jobType || !timing || !designIdea) {
      toast({
        title: "Please check your form",
        description: "Please choose a job type, your timing, and whether you have a design idea.",
        variant: "destructive",
      });
      return;
    }

    const area = ((formData.get("area") as string | null) ?? "").trim().slice(0, 60);

    setIsSubmitting(true);

    try {
      const { data: responseData, error } = await supabase.functions.invoke('send-contact-email', {
        body: {
          firstName: formData.get("firstName"),
          lastName: formData.get("lastName"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          message: formData.get("message"),
          smsConsent: smsConsent,
          jobType,
          ...(area ? { area } : {}),
          timing,
          designIdea,
          website: formData.get("website"), // honeypot field
        },
      });


      if (error) throw error;
      
      // Check for validation errors from the edge function
      if (responseData?.error) {
        const errorMessage = responseData.details?.join(", ") || responseData.error;
        toast({
          title: "Please check your form",
          description: errorMessage,
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Message Sent!",
        description: "Thank you for contacting us. We'll get back to you shortly.",
      });
      trackEvent("generate_lead", { job_type: jobType, area });
      (e.target as HTMLFormElement).reset();
      setSmsConsent(false);
      setJobType("");
      setTiming("");
      setDesignIdea("");

    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead path="/contact" />
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[{ name: "Contact", path: "/contact" }]} />
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-muted">
          <div className="container-custom text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold text-foreground mb-4">
              Book Your Bathroom Consult
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Tell us what is not working in your bathroom. We will talk through a bathroom that stays dry, is easier to use, and is built by one team. Get a free rough estimate by phone or email, or book a $75 in-person design consultation (credited toward your project).
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <h2 className="text-3xl font-serif font-semibold text-foreground mb-6">
                  Get In Touch
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong>Free Rough Estimates:</strong> Know roughly where you stand before anyone visits. Call or email us for a quick estimate on straightforward projects.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  <strong>$75 Design Consultation:</strong> Leave with a clear plan for your bathroom. Book an in-person visit where we assess your space, talk through what you want, and create a personalized plan. This fee is credited toward your project if you move forward with us.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                      <a
                        href="tel:+18325135737"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        (832) 513-5737
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Email</h3>
                      <a
                        href="mailto:info@boldremo.com"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        info@boldremo.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Service Areas</h3>
                      <p className="text-muted-foreground">
                        Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble & Rice Military
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Hours</h3>
                      <p className="text-muted-foreground">
                        Monday - Friday: 8:00 AM - 6:00 PM
                      </p>
                      <p className="text-muted-foreground">
                        Saturday: 9:00 AM - 2:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-card border border-border rounded-lg p-8">
                {/* SMS CTA */}
                <div className="mb-8 rounded-lg border border-primary/30 bg-primary/5 p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="h-5 w-5 text-primary" />
                    </div>
                    <p className="text-foreground font-serif text-lg leading-relaxed">
                      Text us directly at{" "}
                      <a
                        href="sms:+12817332812"
                        className="text-primary font-semibold underline underline-offset-4 hover:opacity-80 transition-opacity"
                      >
                        (281) 733-2812
                      </a>{" "}
                      for fast estimates, project updates, and appointment scheduling!
                    </p>
                  </div>
                </div>
                <h2 className="text-2xl font-serif font-semibold text-foreground mb-6">
                  Book Design Consultation
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* Honeypot field - hidden from users, bots will fill it */}
                  <div className="absolute -left-[9999px]" aria-hidden="true">
                    <Label htmlFor="website">Website</Label>
                    <Input id="website" name="website" tabIndex={-1} autoComplete="off" />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" name="firstName" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" name="lastName" required />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" required />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone (optional)</Label>
                    <Input id="phone" name="phone" type="tel" />
                  </div>

                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="smsConsent"
                      name="smsConsent"
                      checked={smsConsent}
                      onCheckedChange={(checked) => setSmsConsent(checked === true)}
                      className="mt-1"
                    />
                    <Label
                      htmlFor="smsConsent"
                      className="text-xs font-normal leading-relaxed text-muted-foreground"
                    >
                      By providing your phone number and checking this box, you agree to receive SMS communications regarding your project estimate from BoldREMO at (281) 733-2812. Message frequency varies. Message and data rates may apply. Text STOP to unsubscribe or HELP for support. View our{" "}
                      <Link to="/privacy-policy" className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity">
                        Privacy Policy
                      </Link>{" "}
                      and{" "}
                      <Link to="/terms" className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity">
                        Terms of Service
                      </Link>
                      .
                    </Label>
                  </div>

                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="jobType">Job type</Label>
                      <Select value={jobType} onValueChange={setJobType}>
                        <SelectTrigger id="jobType" aria-required="true">
                          <SelectValue placeholder="Select one" />
                        </SelectTrigger>
                        <SelectContent>
                          {JOB_TYPES.map((option) => (
                            <SelectItem key={option} value={option}>{option}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="area">Area or neighborhood (optional)</Label>
                      <Input id="area" name="area" maxLength={60} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="timing">Timing</Label>
                    <Select value={timing} onValueChange={setTiming}>
                      <SelectTrigger id="timing" aria-required="true">
                        <SelectValue placeholder="Select one" />
                      </SelectTrigger>
                      <SelectContent>
                        {TIMINGS.map((option) => (
                          <SelectItem key={option} value={option}>{option}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="designIdea">Do you have a clear idea of the design or materials?</Label>
                    <Select value={designIdea} onValueChange={setDesignIdea}>
                      <SelectTrigger id="designIdea" aria-required="true">
                        <SelectValue placeholder="Select one" />
                      </SelectTrigger>
                      <SelectContent>
                        {DESIGN_IDEAS.map((option) => (
                          <SelectItem key={option} value={option}>{option}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Tell us about your project</Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Describe your bathroom remodeling needs..."
                      required
                      minLength={10}
                    />
                    <p className="text-xs text-muted-foreground">Minimum 10 characters</p>
                  </div>
                  
                  <p className="text-xs text-muted-foreground">We don't take drywall or painting-only jobs.</p>

                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
