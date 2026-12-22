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


const RiverOaks = () => {
  const services = [
    "Estate bathroom renovations",
    "Custom tile and stonework",
    "Quality fixture installation",
    "Master suite transformations",
    "Designer vanity installation",
    "Premium flooring services",
  ];

  const neighborhoods = [
    "River Oaks",
    "Tanglewood",
    "Galleria Area",
    "Highland Village",
    "Upper Kirby",
  ];

  return (
    <>
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[{ name: "Bathroom Remodeling in River Oaks", path: "/service-areas/river-oaks" }]} />
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 bg-primary text-primary-foreground">
          <div className="container-custom">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-primary-foreground/80 mb-4">
                <MapPin className="h-5 w-5" />
                <span>Serving River Oaks, TX</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
                Bathroom Remodeling in River Oaks
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8">
                A finished bathroom that matches the plan. <BrandName /> builds River Oaks bathrooms to your drawings or your designer's, with careful work in a lived-in home and clear updates along the way.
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
                  River Oaks' Exclusive Bathroom Renovation Partner
                </h2>
                <p className="text-muted-foreground mb-6">
                  You have a plan for the room, and the finished bathroom should match it. We follow the drawings exactly, keep tile lines straight and grout joints consistent, and build every shower with proper waterproofing under the tile.
                </p>
                <p className="text-muted-foreground mb-8">
                  From master suites to guest bathrooms, one team handles the job, with plumbing and electrical done by licensed and registered plumbers and electricians. You hear from us as the work moves along, so you always know where it stands.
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
                  alt="Bathroom remodeling in River Oaks Houston"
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
              Why River Oaks Estates Trust <BrandName />
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Careful Craftsmanship</h3>
                <p className="text-muted-foreground">
                  Details that look right from across the room. Tile lines read straight, grout joints stay consistent, and hardware lands where the drawings put it.
                </p>
              </div>
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Built to the Drawings</h3>
                <p className="text-muted-foreground">
                  The design you approved is the bathroom you get. We work with your designer, architect, or decorator and do not try to redirect the design.
                </p>
              </div>
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Discreet Service</h3>
                <p className="text-muted-foreground">
                  Your home and your privacy are respected. We protect finished floors, art, and woodwork, and our work is covered by a 2-year workmanship warranty, so we return if anything we installed needs attention.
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
                What River Oaks Bathroom Remodels Usually Look Like
              </h2>
              <p>
                River Oaks bathrooms are usually the largest and most detailed work we do. The homes range from original 1920s and 30s estates to extensive recent rebuilds, and the bathroom projects reflect that, primary suite renovations with a walk-in shower, custom tile, a new vanity, freestanding tubs in proper alcoves, heated floors, and lighting designed by the homeowner's designer. Guest bath and powder room updates also come up regularly, often as part of a broader interior refresh.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                What <BrandName /> Brings to River Oaks
              </h3>
              <p>
                We work directly with the designers, architects, and decorators you've already hired, we follow their drawings exactly, and we don't try to redirect the design. We're meticulous about protecting finished floors, art, and woodwork in the rest of the house. We meet the standard of finish River Oaks homeowners expect, tile lines that read straight from across the room, consistent grout joints, and hardware that lands where it's supposed to land.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                How Our Pricing Works
              </h3>
              <p>
                Our pricing is built to sit cleanly alongside your design team's budget. Labor and installation materials are billed by us; you choose your finishes (tile, vanity, fixtures, glass), and you can buy them yourself or let us source them through our trade suppliers, ordered, checked and delivered for you. That way the line between our work and your tile, fixtures, and cabinetry is always visible, and we never mark up materials we didn't buy.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                How to Get Started
              </h3>
              <p>
                Projects here often start with your designer. Have them send drawings and a finish schedule, or send photos and dimensions yourself along with the changes you're considering. We'll follow with a rough estimate by phone. For exact pricing, we arrange a $75 in-person consultation to walk the space, then deliver a written proposal your designer can review.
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
              Serving River Oaks & Nearby Communities
            </h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-8">
              We remodel bathrooms throughout River Oaks and the nearby communities listed below.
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

        <AreasWeServe exclude="/service-areas/river-oaks" />

        {/* CTA Section */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Ready to Elevate Your River Oaks Bathroom?
            </h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-8">
              Send us your drawings, or tell us what you have in mind. We will reply with a clear next step.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" variant="secondary">
                <Link to="/contact">Schedule Consultation</Link>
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

export default RiverOaks;
