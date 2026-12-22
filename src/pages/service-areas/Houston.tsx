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
const relatedLinks = [
  { label: "Tub to shower conversion", to: "/tub-to-shower-conversion-houston/" },
  { label: "Bathroom remodel cost guide", to: "/bathroom-remodel-cost-houston/" },
  { label: "Our work gallery", to: "/gallery/" },
  { label: "Walk-in tub installation", to: "/blog/walk-in-tub-installation-houston/" },
];


const Houston = () => {
  const services = [
    "Complete bathroom renovations",
    "Custom tile installation",
    "Shower and tub conversions",
    "Vanity and countertop installation",
    "Plumbing fixture upgrades",
    "Flooring services",
  ];

  const serviceAreas = [
    { name: "Houston Heights", link: "/service-areas/heights", description: "1920s bungalows and newer builds" },
    { name: "Bellaire", link: "/service-areas/bellaire", description: "Original ranch homes and newer two-stories" },
    { name: "River Oaks", link: "/service-areas/river-oaks", description: "Built to your designer's drawings" },
    { name: "Kingwood", link: "/service-areas/kingwood", description: "Garden tubs out, walk-in showers in" },
    { name: "Memorial", link: "/service-areas/memorial", description: "Showers, tubs and full renovations" },
  ];

  return (
    <>
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[{ name: "Bathroom Remodeling in Houston", path: "/service-areas/houston" }]} />
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 bg-primary text-primary-foreground">
          <div className="container-custom">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-primary-foreground/80 mb-4">
                <MapPin className="h-5 w-5" />
                <span>Serving Greater Houston, TX</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
                Bathroom Remodeling in Houston, Texas
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8">
                A bathroom that stays dry in Houston humidity and is easier to use every day. <BrandName /> is one team that handles the whole remodel, from master baths to guest baths, throughout the Greater Houston area.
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
                  Houston's Premier Bathroom Remodeling Company
                </h2>
                <p className="text-muted-foreground mb-6">
                  Houston humidity is hard on bathrooms, so we build yours to handle it. Every shower gets proper waterproofing under the tile, and plumbing and electrical work is done by licensed and registered plumbers and electricians. You get a room that is easier to clean and easier to use, in a design that suits the style of your home.
                </p>
                <p className="text-muted-foreground mb-8">
                  Whether you live in a historic Heights bungalow, a Bellaire family home, or a River Oaks home, you deal with one team from start to finish. Stan is hands-on from the first measurement to the final walkthrough, so you are not managing several contractors.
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
                  alt="Bathroom remodeling project in Houston TX"
                  className="rounded-lg shadow-lg w-full"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="container-custom max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              What Houston homeowners deal with in older bathrooms
            </h2>
            <div className="space-y-6 text-muted-foreground">
              <p>
                Older Houston homes often have aging plumbing, worn subfloors, and bathrooms that were not waterproofed well. In Houston humidity, moisture behind tile can lead to soft floors and mold, so the prep matters as much as the finish. A new surface cannot solve a problem that is still hidden underneath it.
              </p>
              <p>
                Many homeowners want to replace a dated tub they rarely use with a walk-in shower that is easier to get in and out of. Full <Link to="/master-bathroom-remodel-houston/" className="text-primary underline underline-offset-2 hover:text-primary/80">master bathroom remodels</Link> and guest or hall bathroom remodels are common projects, especially when several finishes and fixtures are ready to be updated together. The right scope depends on how the room is used and what needs attention behind the walls.
              </p>
              <p>
                We check the subfloor and plumbing before new tile goes in, and every shower gets proper waterproof prep. Plumbing and electrical work is done by licensed and registered plumbers and electricians. You get a clear written scope before work starts, one team handles the job start to finish, and every job is backed by a 2-year workmanship warranty.
              </p>
              <p>
                That process helps us deal with the cause of wear, not just cover it up. It also gives you a clear picture of what is included before you approve the work. If you are comparing options for an older bathroom, <Link to="/bathroom-fit/" className="text-primary underline underline-offset-2 hover:text-primary/80">see if BoldREMO is a fit for your project</Link> and tell us what you want to change.
              </p>
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-4">
              Bathroom Remodeling Throughout Houston
            </h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
              We proudly serve homeowners across the Greater Houston area. Click on your neighborhood to learn more about our local services.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {serviceAreas.map((area) => (
                <Link
                  key={area.name}
                  to={area.link}
                  className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(20%-1.2rem)] bg-card p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center group"
                >
                  <MapPin className="h-8 w-8 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-serif font-bold mb-2 group-hover:text-primary transition-colors">
                    {area.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">{area.description}</p>
                  <span className="text-sm text-muted-foreground flex items-center justify-center gap-1">
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12">
              Why Houston Homeowners Choose <BrandName />
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-4">Local Expertise</h3>
                <p className="text-muted-foreground">
                  A bathroom built for this climate and this city. We know Houston homes, the building codes, and what humidity does to a bathroom that is not sealed properly.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-4">Quality Craftsmanship</h3>
                <p className="text-muted-foreground">
                  Done right the first time. Full bathroom remodels are our core work, and each job is backed by a 2-year workmanship warranty. If something we installed is not right, we come back and fix it.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-4">Transparent Process</h3>
                <p className="text-muted-foreground">
                  Less stress while the work is underway. You get clear communication, detailed estimates, and no surprises from start to finish.
                </p>
              </div>
            </div>
          </div>
        </section>


        <section className="section-padding bg-muted">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              How a Houston bathroom remodel starts
            </h2>
            <ol className="list-decimal pl-6 space-y-3 text-muted-foreground">
              <li>Free rough estimate: call, text or email for ballpark costs. No home visit needed.</li>
              <li>In-home design consult: Stan visits your home to measure and talk through the scope. The fee is credited toward your project.</li>
              <li>Written proposal: itemized costs, material selections and a clear timeline before any work starts.</li>
            </ol>
            <p className="text-muted-foreground mt-6">
              Looking for something specific? See all of our{" "}
              <Link to="/services" className="text-primary underline underline-offset-2 hover:text-primary/80">
                bathroom remodeling services
              </Link>.
            </p>
          </div>
        </section>

        <section className="pb-16 bg-background">
          <div className="container-custom max-w-3xl">
            <RelatedPages links={relatedLinks} />
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Ready to Transform Your Houston Bathroom?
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

export default Houston;
