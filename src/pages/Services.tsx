import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { Link } from "@/lib/router-compat";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { SeoHead } from "@/components/SeoHead";
import { AreaLinkedText } from "@/components/AreaLinkedText";
import { Button } from "@/components/ui/button";
import { Bath, Grid3X3, Paintbrush, Droplets, Wrench } from "lucide-react";

const services = [
  {
    icon: Bath,
    title: "Complete Bathroom Remodeling",
    description: "A complete bathroom that works for your home and your daily routine. One team handles the layout, waterproofing, tile, and fixtures, so you are not coordinating the job yourself.",
  },
  {
    icon: Grid3X3,
    title: "Tile & Flooring Installation",
    description: "Tile that holds up to Houston humidity, installed so water stays where it belongs. We set subway tile, mosaic patterns, large format tile, and bathroom floors.",
  },
  {
    icon: Droplets,
    title: "Custom Showers",
    description: "A shower you enjoy using every day, built with proper waterproofing under the tile. Choose a walk-in shower, a frameless glass enclosure, and custom tile work.",
  },
  {
    icon: Paintbrush,
    title: "Vanity & Cabinetry",
    description: "Storage that makes mornings easier, installed to fit the room. We install vanities and bathroom cabinets so everything has a place.",
  },
  {
    icon: Wrench,
    title: "Plumbing Fixtures",
    description: "Faucets, toilets, and sinks that work right and keep working. Every fixture is installed by licensed and registered plumbers.",
  },

];

const Services = () => {
  return (
    <>
      <SeoHead path="/services" />
      <BreadcrumbSchema items={[{ name: "Services", path: "/services" }]} />
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-muted">
          <div className="container-custom text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold text-foreground mb-4">
              Bathroom Remodeling Services in Houston
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              <AreaLinkedText text="Bathrooms that stay dry and are easier to use every day, built by one team. Bathroom remodeling in Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble & Rice Military." />
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section-padding bg-background" aria-labelledby="services-list">
          <h2 id="services-list" className="sr-only">Our Remodeling Services</h2>
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-6">
                    <service.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 text-center text-muted-foreground space-y-2">
              <p>
                We serve:{" "}
                <Link to="/service-areas/houston/" className="text-primary underline underline-offset-2 hover:text-primary/80">Houston</Link>,{" "}
                <Link to="/service-areas/heights/" className="text-primary underline underline-offset-2 hover:text-primary/80">The Heights</Link>,{" "}
                <Link to="/service-areas/bellaire/" className="text-primary underline underline-offset-2 hover:text-primary/80">Bellaire</Link>,{" "}
                <Link to="/service-areas/river-oaks/" className="text-primary underline underline-offset-2 hover:text-primary/80">River Oaks</Link>,{" "}
                <Link to="/service-areas/kingwood/" className="text-primary underline underline-offset-2 hover:text-primary/80">Kingwood</Link>,{" "}
                <Link to="/service-areas/memorial/" className="text-primary underline underline-offset-2 hover:text-primary/80">Memorial</Link>,{" "}
                <Link to="/service-areas/humble/" className="text-primary underline underline-offset-2 hover:text-primary/80">Humble</Link>,{" "}
                <Link to="/service-areas/rice-military/" className="text-primary underline underline-offset-2 hover:text-primary/80">Rice Military</Link>
              </p>
              <p>
                <Link to="/blog/kingwood-bathroom-remodel/" className="text-primary underline underline-offset-2 hover:text-primary/80">Before and after: a Kingwood bathroom remodel</Link>
              </p>
            </div>

            <div className="mt-16 text-center">
              <p className="text-lg text-muted-foreground mb-6">
                Ready to start your bathroom renovation project?
              </p>
              <Button asChild size="lg">
                <Link to="/contact">Book Bathroom Consult</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="section-padding bg-muted">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-6">How a Bathroom Project Works</h2>
              <ul className="space-y-4 text-muted-foreground leading-relaxed list-disc pl-5">
                <li><strong className="text-foreground">Rough estimate.</strong> Know roughly where you stand before anyone visits. Tell us about your bathroom by phone or email and we will give you a free rough price range.</li>
                <li><strong className="text-foreground">Design consultation.</strong> Get a plan that fits your home and how you use the room. We visit, measure the space and talk through layout, tile and fixtures. The consultation fee is credited toward your project if you move forward with us.</li>
                <li><strong className="text-foreground">Final price.</strong> No guesswork. Exact pricing is set after the consultation, once we have seen your space and agreed on the scope.</li>
                <li><strong className="text-foreground">Build.</strong> One team handles it all, so you are not managing several contractors. We take care of demolition, plumbing, waterproofing, tile, and the vanity and fixture installation.</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-6">What Bathroom Remodeling Costs in Houston</h2>
              <p className="text-muted-foreground leading-relaxed">Full master bath remodels from $30,000. <Link to="/bathroom-fit/" className="text-primary underline underline-offset-2 hover:text-primary/80">See if BoldREMO is a fit for your bathroom</Link>, or read our <Link to="/bathroom-remodel-cost-houston" className="text-primary underline underline-offset-2 hover:text-primary/80">bathroom remodel cost guide</Link>.</p>
              <p className="text-muted-foreground leading-relaxed">Guest &amp; Hall Bath Remodel, from $15,000. Most guest and hall baths run $15,000 to $22,000, about 5 to 10 workdays.</p>
              <p className="text-muted-foreground leading-relaxed">Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you.</p>

            </div>
          </div>
        </section>
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-6">Popular Bathroom Projects</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">A tub to shower conversion gives you a shower that is easier to step into and easier to clean. It is one of our most requested projects. See how the conversion works and what it costs on our <Link to="/tub-to-shower-conversion-houston/" className="text-primary underline underline-offset-2 hover:text-primary/80">tub to shower conversion page</Link>.</p>
              <p className="text-muted-foreground leading-relaxed mb-4">Walk-in tubs and aging-in-place bathrooms make bathing safer at home. They need extra care with floor leveling, waterproofing and door seal testing. Read <Link to="/blog/walk-in-tub-installation-houston" className="text-primary underline underline-offset-2 hover:text-primary/80">what goes into a walk-in tub installation</Link>.</p>
              <p className="text-muted-foreground leading-relaxed mb-4">Our main project is the full master bath. See what is included on our <Link to="/master-bathroom-remodel-houston/" className="text-primary underline underline-offset-2 hover:text-primary/80">master bathroom remodel page</Link>.</p>
              <p className="text-muted-foreground leading-relaxed"><AreaLinkedText text="We serve Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble & Rice Military." /></p>

            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
};

export default Services;
