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

const RiceMilitary = () => {
  return (
    <>
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[{ name: "Bathroom Remodeling in Rice Military", path: "/service-areas/rice-military" }]} />
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 bg-primary text-primary-foreground">
          <div className="container-custom">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-primary-foreground/80 mb-4">
                <MapPin className="h-5 w-5" />
                <span>Serving Rice Military, Houston</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
                Bathroom Remodeling in Rice Military, Houston
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8">
                Custom showers, tile and full bathroom remodels for Rice Military homes, done by one team. Stan, the owner of <BrandName />, is hands-on from the first measurement to the final walkthrough.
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
                  Rice Military Bathroom Remodeling by One Team
                </h2>
                <p className="text-muted-foreground mb-6">
                  We focus on full bathroom remodels. For Rice Military homeowners that means master baths, guest and hall baths, custom showers, tub-to-shower conversions, walk-in tubs and tile, with the same team on the job from the first day to the final walkthrough.
                </p>
                <p className="text-muted-foreground mb-8">
                  BoldREMO is fully insured, and our approach is Insured, Licensed Trades: plumbing and electrical work is done by licensed and registered plumbers and electricians.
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
              Why Rice Military Homeowners Choose <BrandName />
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Hands-On Owner</h3>
                <p className="text-muted-foreground">
                  Stan is hands-on from the first measurement to the final walkthrough, so the person you meet at the consult stays responsible for the finished bathroom.
                </p>
              </div>
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Waterproofed Showers</h3>
                <p className="text-muted-foreground">
                  Proper waterproofing goes in on every shower before tile, and the work is backed by a 2-year workmanship warranty.
                </p>
              </div>
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">No Surprise Changes</h3>
                <p className="text-muted-foreground">
                  Your written proposal lists itemized costs. Anything that changes is agreed by written change order before that work is done.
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
                Bathroom Projects We Take On in Rice Military
              </h2>
              <p>
                The projects we take on here are full remodels: master bathrooms, guest and hall bathrooms, custom walk-in showers, tub-to-shower conversions, walk-in tub installations and bathroom tile and floors. We install vanities, sinks and fixtures as part of the remodel. Drywall or painting-only jobs and refresh-only jobs are not a fit for us.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                What <BrandName /> Brings to Rice Military
              </h3>
              <p>
                One team for the whole job, proper waterproofing on every shower, permits handled where applicable, and clear updates as the work moves along. Hidden problems found at demolition are priced in writing before we touch them.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                How Our Pricing Works
              </h3>
              <p>
                Our starting prices are $15,000 for a guest or hall bath remodel, $30,000 for a full master bath remodel, and $50,000 and up for a spa-style master bath. Labor, waterproofing and setting materials are included. Finishes such as tile, vanity, fixtures and glass are separate, and you can buy them directly or let us source them through our trade suppliers. Final pricing is confirmed in a written proposal after an in-home consult.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                How to Get Started
              </h3>
              <p>
                Call, email or text us for a free rough estimate, with no home visit required. For firm numbers, the next step is a $75 design consult at your home, where we measure, assess the plumbing and electrical, and go over layout, tile and fixtures. That $75 is credited to your project if you go ahead, and you receive a written proposal afterward.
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

        <AreasWeServe exclude="/service-areas/rice-military" />

        {/* CTA Section */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Ready to Remodel Your Rice Military Bathroom?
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

export default RiceMilitary;
