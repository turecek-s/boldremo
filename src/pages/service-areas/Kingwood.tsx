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
  { label: "Kingwood bathroom remodel: before and after", to: "/blog/kingwood-bathroom-remodel/" },
  { label: "Walk-in tub installation", to: "/blog/walk-in-tub-installation-houston/" },
];


const Kingwood = () => {
  const services = [
    "Complete bathroom renovations",
    "Custom tile installation",
    "Shower and tub conversions",
    "Vanity and countertop installation",
    "Plumbing fixture upgrades",
    "Flooring services",
  ];

  const neighborhoods = [
    "Kingwood",
    "Kings Manor",
    "Elm Grove",
    "Forest Cove",
    "Greentree Village",
    "Hunters Ridge",
  ];

  return (
    <>
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[{ name: "Bathroom Remodeling in Kingwood", path: "/service-areas/kingwood" }]} />
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 bg-primary text-primary-foreground">
          <div className="container-custom">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-primary-foreground/80 mb-4">
                <MapPin className="h-5 w-5" />
                <span>Serving Kingwood, TX</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
                Bathroom Remodeling in Kingwood, Texas
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8">
                A master bath that is easier to use and a walk-in shower that stays dry. <BrandName /> remodels Kingwood bathrooms with one team that stays with the job.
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
                  Kingwood's Trusted Bathroom Remodeling Experts
                </h2>
                <p className="text-muted-foreground mb-6">
                  If your Kingwood bathroom still has a garden tub nobody uses or a worn fiberglass surround, you can have a room that works better every day. Whether you're updating a <Link to="/master-bathroom-remodel-houston/" className="text-primary underline underline-offset-2 hover:text-primary/80">master bath</Link> in Kings Manor or renovating a guest bathroom in Forest Cove, BoldREMO brings over a decade of hands-on experience to every project.
                </p>
                <p className="text-muted-foreground mb-8">
                  We build for Kingwood conditions. Showers are properly waterproofed to handle the humidity, and tile work is planned around the soil movement that affects older foundations here, so the finished bathroom holds up.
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
                  alt="Bathroom remodeling project in Kingwood TX"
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
              Why Kingwood Homeowners Choose <BrandName />
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Local Expertise</h3>
                <p className="text-muted-foreground">
                  A bathroom planned for a Kingwood house. We know Kingwood homes and local building codes, and we plan tile work around the soil movement that affects older foundations here.
                </p>
              </div>
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Quality Materials</h3>
                <p className="text-muted-foreground">
                  A shower that stays dry starts behind the tile. We use proper waterproofing and installation materials that stand up to Houston's humidity, and plumbing is done by licensed and registered plumbers.
                </p>
              </div>
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Transparent Pricing</h3>
                <p className="text-muted-foreground">
                  No surprises. You get a detailed estimate upfront and daily updates during the job. After we finish, a 2-year workmanship warranty means we come back if our work needs fixing.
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
                What Kingwood Bathroom Remodels Usually Look Like
              </h2>
              <p>
                Most Kingwood homes were built between the 1970s and early 2000s, and the bathrooms we're called into still reflect their era, beige tile, builder-grade vanities, garden tubs nobody uses, and fiberglass shower surrounds that have seen better days. The most common project we do here is a full master bath update: pulling the old tub-and-shower combo, building a larger walk-in shower with a bench and niche, replacing the double vanity, and re-tiling the floor. Guest bath refreshes and powder room updates are close behind, often timed with a kitchen project or before listing the home.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                What <BrandName /> Brings to Kingwood
              </h3>
              <p>
                We work clean in homes where you're still living, and communicate daily about what's happening. We're familiar with the soil movement issues that affect older Kingwood foundations and how that shows up in tile work, and we plan for it instead of pretending it isn't there.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                How Our Pricing Works
              </h3>
              <p>
                Here's how it works. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you. We bill separately for labor and the installation materials that go behind them: thinset, grout, backerboard, fasteners, and plumbing rough-in parts. If we didn't buy it, we don't mark it up.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                How to Get Started
              </h3>
              <p>
                Start simple: snap a few photos of the bathroom, jot down rough measurements, or just tell us what bugs you about it. A ten-minute phone call usually gets you a ballpark. If that works for you, we'll come out for a $75 in-person consultation, take real measurements, and put a written proposal in your hands.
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
              Serving All Kingwood Neighborhoods
            </h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-8">
              From established neighborhoods to newer developments, we provide bathroom remodeling services throughout the Kingwood area.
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

        <AreasWeServe exclude="/service-areas/kingwood" />

        {/* CTA Section */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Ready to Remodel Your Kingwood Bathroom?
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

export default Kingwood;
