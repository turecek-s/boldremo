import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { Link } from "@/lib/router-compat";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import { Button } from "@/components/ui/button";
import { BrandName } from "@/components/BrandName";
import { Phone, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import serviceBathroom from "@/assets/service-bathroom.jpg";
import { RelatedPages } from "@/components/RelatedPages";
import { AreasWeServe } from "@/components/AreasWeServe";
const relatedLinks = [
  { label: "Tub to shower conversion", to: "/tub-to-shower-conversion-houston/" },
  { label: "Bathroom remodel cost guide", to: "/bathroom-remodel-cost-houston/" },
  { label: "Our work gallery", to: "/gallery/" },
  { label: "Walk-in tub installation", to: "/blog/walk-in-tub-installation-houston/" },
];


const Bellaire = () => {
  const services = [
    "Custom bathroom renovations",
    "Custom tile installation",
    "Spa-inspired bathroom designs",
    "Vanity and countertop installation",
    "Plumbing fixture upgrades",
    "Flooring services",
  ];

  const neighborhoods = [
    "Bellaire",
    "Meyerland",
    "Braeswood Place",
    "Southside Place",
    "Medical Center Area",
  ];

  return (
    <>
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[{ name: "Bathroom Remodeling in Bellaire", path: "/service-areas/bellaire" }]} />
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 bg-primary text-primary-foreground">
          <div className="container-custom">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-primary-foreground/80 mb-4">
                <MapPin className="h-5 w-5" />
                <span>Serving Bellaire, TX</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
                Bathroom Remodeling in Bellaire, Texas
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8">
                Hall baths that are easy to clean and hold up to daily family use, and master baths that make mornings easier. <BrandName /> remodels bathrooms in Bellaire homes, with one team handling the job.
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
                  Bellaire's Premier Bathroom Renovation Team
                </h2>
                <p className="text-muted-foreground mb-6">
                  A Bellaire bathroom gets used hard, every day, by the whole family. We build it to keep up: tile that is easy to wipe down, proper waterproofing on every shower, and a layout that helps the morning rush go smoothly.
                </p>
                <p className="text-muted-foreground mb-8">
                  We plan the bathroom around how your household lives. One team does the work, with plumbing and electrical handled by licensed and registered plumbers and electricians.
                </p>
                <p className="text-foreground font-medium mb-8">
                  City of Bellaire Registered Builder / General Contractor (Registration #REG14189)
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
                  alt="Bathroom remodeling in Bellaire TX"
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
              Why Bellaire Homeowners Choose <BrandName />
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Built for Family Life</h3>
                <p className="text-muted-foreground">
                  A bathroom that stands up to kids, guests, and busy mornings. Full bathroom remodels are our core work, in original ranch homes and newer two-story homes alike.
                </p>
              </div>
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Done Right Behind the Tile</h3>
                <p className="text-muted-foreground">
                  No leaks to worry about later. Every shower is properly waterproofed before tile goes on, and every job carries a 2-year workmanship warranty. If something we installed fails, we return and put it right.
                </p>
              </div>
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Less Disruption at Home</h3>
                <p className="text-muted-foreground">
                  Your family's routine stays on track. We contain dust, protect floors and stair railings, and work around the school day.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Neighborhood Detail */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto space-y-6 text-muted-foreground">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                What Bellaire Bathroom Remodels Usually Look Like
              </h2>
              <p>
                Bellaire is largely teardowns and new-builds at this point, but plenty of the original ranch homes are still standing and getting renovated rather than replaced. In the older homes, the jobs are usually master bath gut renovations, knocking out a wall to steal closet space, adding a walk-in shower, doubling up the vanity, and modernizing the plumbing. In the newer two-story homes built in the last fifteen years, the work is more about refreshing builder-grade finishes that aged faster than the house did: tile that looks dated, hardware that's chipping, mirrors and lighting chosen for resale rather than for living.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                What <BrandName /> Brings to Bellaire
              </h3>
              <p>
                Your house stays livable while the bathroom is being rebuilt. We protect floors, woodwork, and stair railings on the way to second-floor bathrooms, we keep dust contained, and we work around the school-day schedule for families who can't have a job site loud at pickup time. We're used to coordinating with the City of Bellaire's permitting process when scope requires it. BoldREMO is a City of Bellaire Registered Builder / General Contractor (Registration #REG14189). This is a city registration, not a state license.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                How Our Pricing Works
              </h3>
              <p>
                Family budgets deserve clear numbers. We price our labor and installation materials as one part of the bill, and your finishes as another. You choose your finishes (tile, vanity, fixtures, lighting, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you. We handle the installation. There's no markup on materials we didn't buy.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                How to Get Started
              </h3>
              <p>
                Getting a number doesn't have to wait for a free evening. Send photos, rough dimensions, and a short list of what you'd change whenever it's convenient, and we'll call with a rough estimate that takes about ten minutes. When you're ready for exact pricing, we set up a $75 in-person consultation at a time that works around your family's schedule, measure the space, and write up a proposal.
              </p>
              <p className="text-foreground font-medium pt-2">
                Call (832) 513-5737 for a free rough estimate by phone, or book a $75 in-person consultation credited to your project.
              </p>
            </div>
          </div>
        </section>

        {/* Areas Served */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-8">
              Serving Bellaire & Surrounding Areas
            </h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-8">
              We provide bathroom remodeling services throughout Bellaire and the surrounding Southwest Houston communities.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {neighborhoods.map((neighborhood) => (
                <span
                  key={neighborhood}
                  className="px-4 py-2 bg-muted rounded-full text-foreground"
                >
                  {neighborhood}
                </span>
              ))}
            </div>
          </div>
        </section>


        <section className="pb-16 bg-background">
          <div className="container-custom max-w-3xl">
            <RelatedPages links={relatedLinks} />
          </div>
        </section>

        <AreasWeServe exclude="/service-areas/bellaire" />

        {/* CTA Section */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Ready for Your Bellaire Bathroom Transformation?
            </h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-8">
              Get a free rough estimate by phone or email, or book a $75 design consultation (credited toward your project).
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

export default Bellaire;
