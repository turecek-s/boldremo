import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { ArrowRight } from "lucide-react";
import boldremo7 from "@/assets/boldremo-7.webp";
import boldremo8 from "@/assets/boldremo-8.webp";
import serviceBathroom from "@/assets/service-bathroom.jpg";

const packages = [
  {
    title: "Guest & Hall Bath Remodel",
    price: "from $15,000",
    description: "Most guest and hall baths run $15,000 to $22,000, about 5 to 10 workdays.",
    features: ["Full demolition", "Proper waterproofing", "New tile flooring & walls", "Updated fixtures & hardware"],
    image: boldremo8,
    alt: "Guest bathroom remodel with new tile and fixtures in Houston TX",
  },
  {
    title: "Full Master Bath Remodel",
    price: "from $30,000",
    description: "A full gut master bath with a new shower, proper waterproofing, tile, vanity and fixtures.",
    features: ["Full demolition", "Custom tile work", "New vanity & storage", "Layout modifications"],
    image: boldremo7,
    alt: "Full master bathroom remodel with custom tile and new vanity in Houston TX",
    popular: true,
  },
  {
    title: "Spa-style Master Bath",
    price: "$50,000+",
    description: "A more comfortable bathroom you actually look forward to using, with the extras already listed in this package.",
    features: ["Heated flooring", "Frameless glass shower", "Premium materials", "Smart home integration"],
    image: serviceBathroom,
    alt: "Spa-style master bath remodel with heated floors and frameless glass shower in Houston TX",
  },
];

export const ServicesSection = () => {
  return (
    <section className="section-padding bg-muted" aria-labelledby="services-heading">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 id="services-heading" className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-foreground mb-6">
            Our Remodeling Packages
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Choose the package that fits how you want to use the room. Each one includes careful work and attention to the details that make the bathroom last.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg) => (
            <div
              key={pkg.title}
              className={`relative bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col ${
                pkg.popular ? "ring-2 ring-primary lg:scale-105" : ""
              }`}
            >
              {pkg.popular && (
                <span className="absolute top-4 right-4 z-10 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <div className="aspect-[4/3] overflow-hidden">
                <ResponsiveImage
                  src={pkg.image}
                  alt={pkg.alt}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-serif font-semibold text-foreground mb-1">
                  {pkg.title}
                </h3>
                <p className="text-lg font-serif font-bold text-primary mb-3">{pkg.price}</p>
                <p className="text-muted-foreground text-sm mb-4">
                  {pkg.description}
                </p>
                <ul className="space-y-2 mb-6 flex-grow">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button asChild variant={pkg.popular ? "default" : "outline"} className="w-full h-auto min-h-10 whitespace-normal py-2">
                  <Link to="/contact" className="flex items-center justify-center gap-2 text-center">
                    See If This Fits My Home
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
