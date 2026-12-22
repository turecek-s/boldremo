import { Link } from "@/lib/router-compat";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { Button } from "@/components/ui/button";
import { BrandName } from "@/components/BrandName";
import { Phone, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import serviceBathroom from "@/assets/service-bathroom.jpg";
import { RelatedPages } from "@/components/RelatedPages";
import { AreasWeServe } from "@/components/AreasWeServe";

const relatedLinks = [
  { label: "Tub to shower conversion", to: "/tub-to-shower-conversion-houston/" },
  { label: "Master bathroom remodel", to: "/master-bathroom-remodel-houston/" },
  { label: "Bathroom remodel cost guide", to: "/bathroom-remodel-cost-houston/" },
  { label: "Our work gallery", to: "/gallery/" },
  { label: "Walk-in tub installation", to: "/blog/walk-in-tub-installation-houston/" },
];

const services = [
  "Full bathroom remodels",
  "Custom showers and walk-in showers",
  "Tub-to-shower conversions",
  "Walk-in tub installation",
  "Tile and bathroom floor installation",
  "Vanity, sink and fixture installation",
];

const Humble = () => {
  return (
    <>
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[{ name: "Bathroom Remodeling in Humble", path: "/service-areas/humble" }]} />
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 bg-primary text-primary-foreground">
          <div className="container-custom">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-primary-foreground/80 mb-4">
                <MapPin className="h-5 w-5" />
                <span>Serving Humble, TX</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
                Bathroom Remodeling in Humble, TX
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8">
                A bathroom that stays dry and is easier to use every day, built by one team. <BrandName /> remodels bathrooms in Humble, and the owner, Stan, is hands-on from the first measurement to the final walkthrough.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" variant="secondary">
                  <a href="tel:+18325135737" className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    (832) 513-5737
                  </a>
                </Button>
                <Button asChild size="lg" className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  <Link to="/contact">Book Bathroom Consult</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                  Full Bathroom Remodels for Humble Homes
                </h2>
                <p className="text-muted-foreground mb-6">
                  Full bathroom remodels are the core of our work. In Humble we take on master baths, guest and hall baths, custom showers, tub-to-shower conversions, walk-in tubs and tile, and one team carries the job from demolition to the last fixture.
                </p>
                <p className="text-muted-foreground mb-8">
                  We are Insured, Licensed Trades: BoldREMO is fully insured, and plumbing and electrical work is done by licensed and registered plumbers and electricians.
                </p>
                <ul className="space-y-3">
                  {services.map((service) => (
                    <li key={service} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <img
                  src={serviceBathroom}
                  alt="Bathroom remodel by BoldREMO with a glass shower and new tile"
                  className="rounded-lg shadow-lg w-full"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12">
              Why Humble Homeowners Choose <BrandName />
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">One Team, Hands-On Owner</h3>
                <p className="text-muted-foreground">
                  You are not left coordinating several contractors. One team handles the remodel, and Stan stays hands-on with the details from start to finish.
                </p>
              </div>
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Built to Stay Dry</h3>
                <p className="text-muted-foreground">
                  Every shower gets proper waterproofing before any tile goes on, and every BoldREMO job comes with a 2-year workmanship warranty.
                </p>
              </div>
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Clear Written Pricing</h3>
                <p className="text-muted-foreground">
                  After the in-home consult you get a written proposal with itemized costs. Changes happen only by written change order, before that work.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Detail */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto space-y-6 text-muted-foreground">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                What We Remodel in Humble
              </h2>
              <p>
                Most of our Humble work is the full bathroom: a new shower, new tile on the floor and walls, a new vanity and new fixtures. We also convert tubs to walk-in showers, install walk-in tubs for homeowners planning to stay in their home, and build custom showers with benches and niches. We don't take drywall or painting-only jobs, and we are not the right fit for refresh-only work.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                What <BrandName /> Brings to Humble
              </h3>
              <p>
                Proper waterproofing on every shower, permits handled where applicable, and clear updates while the work is underway. If hidden problems turn up at demolition, we price them in writing before that work starts.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                How Our Pricing Works
              </h3>
              <p>
                Guest and hall bath remodels start at $15,000, full master bath remodels start at $30,000, and spa-style master baths run $50,000 and up. Those prices include labor, waterproofing and setting materials. Finishes are separate: you choose your tile, vanity, fixtures and glass, and either buy them yourself or have us source them through our trade suppliers. Every home is different, so final pricing is confirmed after an in-home consult.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                How to Get Started
              </h3>
              <p>
                Start with a free rough estimate by phone, email or text. No home visit is needed for that step. When you want exact numbers, book the $75 design consult: we visit, measure, look at the plumbing and electrical, and talk through layout, tile and fixtures. The $75 is credited toward your project if you move forward, and a written proposal follows the visit.
              </p>
              <p className="text-foreground font-medium pt-2">
                Call (832) 513-5737 for a free rough estimate by phone, or book a $75 in-person consultation credited to your project.
              </p>
            </div>
          </div>
        </section>

        <section className="pb-16 bg-background">
          <div className="container-custom max-w-3xl">
            <RelatedPages links={relatedLinks} />
          </div>
        </section>

        <AreasWeServe exclude="/service-areas/humble" />

        {/* CTA Section */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Ready to Remodel Your Humble Bathroom?
            </h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-8">
              Get a free rough estimate by phone, email or text, or book a $75 design consultation (credited toward your project).
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" variant="secondary">
                <Link to="/contact">Book Bathroom Consult</Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link to="/gallery" className="flex items-center gap-2">
                  View Our Work
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Humble;
