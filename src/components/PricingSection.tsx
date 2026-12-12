import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { Sparkles, Crown, Phone, Bath } from "lucide-react";

export const pricingTiers = [
  {
    icon: Sparkles,
    title: "Full Master Bath Remodel",
    priceRange: "From $30,000",
    description: "A full gut master bath with a new shower, proper waterproofing, tile, vanity and fixtures.",
    features: ["New shower with proper waterproofing", "New tile", "New vanity", "New fixtures"],
    popular: true,
    href: "/master-bathroom-remodel-houston/",
  },
  {
    icon: Crown,
    title: "Spa-style Master Bath",
    priceRange: "$35,000+",
    description: "Heated floors, premium finishes, custom showers",
    features: ["Heated flooring", "Frameless glass shower", "Premium materials", "Smart home features"],
  },
  {
    icon: Bath,
    title: "Guest & Hall Bath Remodel",
    priceRange: "from $15,000",
    description: "Most guest and hall baths run $15,000 to $22,000, about 5 to 10 workdays.",
    features: [],
    compact: true,
  },
];

export const PricingSection = () => {
  return (
    <section id="pricing" className="section-padding bg-background" aria-labelledby="pricing-heading">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 id="pricing-heading" className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-foreground mb-6">
            Typical Bathroom Remodel Costs in Houston
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Transparent pricing to help you plan your investment. These ranges reflect typical projects in the Houston area.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-10">
          {pricingTiers.map((tier) => (
            <div
              key={tier.title}
              className={`relative bg-card border rounded-lg p-8 text-center transition-all duration-300 hover:shadow-lg ${
                tier.popular ? "border-primary shadow-md ring-2 ring-primary/20" : "border-border"
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-6">
                <tier.icon className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                {tier.title}
              </h3>
              <p className="text-2xl sm:text-3xl font-serif font-bold text-primary mb-2">
                {tier.priceRange}
              </p>
              <p className="text-muted-foreground text-sm mb-6">
                {tier.description}
              </p>
              {tier.href && (
                <p className="mb-6">
                  <Link to={tier.href} className="text-primary underline underline-offset-2 hover:text-primary/80 text-sm">
                    See what's included
                  </Link>
                </p>
              )}
              {!tier.compact && (
                <>
                  <ul className="text-left space-y-2 mb-6">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant={tier.popular ? "default" : "outline"} className="w-full">
                    <Link to="/contact">Get Started</Link>
                  </Button>
                </>
              )}
            </div>
          ))}
        </div>

        <p className="text-center text-muted-foreground text-sm max-w-2xl mx-auto mb-6">
          Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you.
        </p>

        <p className="text-center text-muted-foreground text-sm max-w-2xl mx-auto">
          <em>Every home is different. Final pricing is confirmed after an in-home consult.</em>
        </p>
        <p className="text-center text-muted-foreground text-sm max-w-2xl mx-auto mt-2">
          You can also get a range based on your bathroom with our{" "}
          <Link
            to="/cost-calculator/"
            className="text-primary underline underline-offset-2 hover:text-primary/80"
          >
            cost calculator
          </Link>
          .
        </p>
      </div>
    </section>
  );
};
