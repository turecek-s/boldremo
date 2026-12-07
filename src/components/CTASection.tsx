import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";

export const CTASection = () => {
  return (
    <section className="section-padding bg-secondary" aria-labelledby="cta-heading">
      <div className="container-custom text-center">
        <h2 id="cta-heading" className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-foreground mb-4 text-balance">
          Ready for a bathroom that works better every day?
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
          Tell us about your bathroom. We will reply with a clear next step.
        </p>
        <Button asChild size="lg" className="min-w-[200px]">
          <Link to="/contact">Book Bathroom Consult</Link>
        </Button>
      </div>
    </section>
  );
};
