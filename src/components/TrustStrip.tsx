import { Shield, Star, Clock, MapPin, BadgeCheck } from "lucide-react";

const trustItems = [
  {
    icon: Shield,
    title: "Protected and done to code",
    description: "Fully insured, with licensed and registered plumbers and electricians",
  },
  {
    icon: Star,
    title: "Built to stay dry",
    description: "Proper waterproofing on every shower",
  },
  {
    icon: Clock,
    title: "Less guessing",
    description: "One team, and clear updates while the work is underway",
  },
  {
    icon: MapPin,
    title: "A local craftsman",
    description: "Houston-based. Stan is hands-on on your job",
  },
  {
    icon: BadgeCheck,
    title: "2-Year Workmanship Warranty",
    description: "If something we installed isn't right, we come back and make it right.",
  },
];

export const TrustStrip = () => {
  return (
    <section className="py-12 bg-primary/5" aria-label="Trust indicators">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
          {trustItems.map((item) => (
            <div key={item.title} className="flex flex-col items-center text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-3">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="font-serif font-semibold text-foreground text-sm sm:text-base">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-xs sm:text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
