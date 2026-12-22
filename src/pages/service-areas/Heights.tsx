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


const Heights = () => {
  const services = [
    "Historic home bathroom renovations",
    "Custom tile installation",
    "Vintage-modern bathroom designs",
    "Vanity and countertop installation",
    "Plumbing fixture upgrades",
    "Flooring services",
  ];

  const neighborhoods = [
    "Houston Heights",
    "Woodland Heights",
    "Norhill",
    "Sunset Heights",
    "Shady Acres",
    "Timbergrove",
  ];

  return (
    <>
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[{ name: "Bathroom Remodeling in The Heights", path: "/service-areas/heights" }]} />
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 bg-primary text-primary-foreground">
          <div className="container-custom">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-primary-foreground/80 mb-4">
                <MapPin className="h-5 w-5" />
                <span>Serving Houston Heights, TX</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
                Bathroom Remodeling in Houston Heights
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8">
                Keep the character of your Heights home and get a bathroom that works for today. <BrandName /> remodels bathrooms in bungalows and craftsman homes, and checks the older plumbing before work starts so there are fewer surprises.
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
                  Historic Heights Bathroom Renovation Specialists
                </h2>
                <p className="text-muted-foreground mb-6">
                  Heights homes have character worth keeping, and bathrooms that were built for another era. We update the bathroom so it is easier to use every day, while keeping the details that make the house special.
                </p>
                <p className="text-muted-foreground mb-8">
                  Whether you own a classic Victorian bungalow or a newly built home in the Heights, one team handles the whole job, and the finished bathroom fits the style of your home.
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
                  alt="Bathroom remodeling in Houston Heights"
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
              Why Heights Homeowners Choose <BrandName />
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Historic Home Expertise</h3>
                <p className="text-muted-foreground">
                  Fewer surprises once the walls are open. We look at the original plumbing before work starts, and licensed and registered plumbers and electricians handle that part of the job.
                </p>
              </div>
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Design Flexibility</h3>
                <p className="text-muted-foreground">
                  A bathroom that suits you and suits the house. From vintage clawfoot tubs to modern fixtures, we install the style you choose so it looks at home in a Heights house.
                </p>
              </div>
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Respectful Process</h3>
                <p className="text-muted-foreground">
                  Your home is looked after while we work. We keep work areas clean, give you clear updates, and stand behind the finished job with a 2-year workmanship warranty.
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
                What Heights Bathroom Remodels Usually Look Like
              </h2>
              <p>
                The Heights is a mix of 1920s bungalows, mid-century cottages, and new construction squeezed onto old lots, no two bathrooms we work on look alike. In original Heights homes the recurring job is opening up a tight hall bath, dealing with cast iron drains and galvanized supply lines, and fitting a usable shower into a footprint built when people bathed in tubs. In renovated or new-build Heights homes the work shifts toward design-driven master baths: walk-in showers, freestanding tubs, large-format porcelain, and new vanities.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                What <BrandName /> Brings to the Heights
              </h3>
              <p>
                You get a bathroom that looks straight and true, even when the house itself is not. We have experience working in old houses that aren't square, plumb, or level, and the patience to make the finished bathroom look like it is. We know which inspectors handle this part of the city, we plan demo around tight street parking and narrow side yards, and we coordinate the plumbers and electricians needed when you open a 1925 wall and find surprises.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                How Our Pricing Works
              </h3>
              <p>
                Old houses hide enough surprises without the bill adding more. Our labor and installation materials are priced on their own line, apart from your finishes. You choose your finishes (tile, vanity, fixtures, lighting, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you. We put them in. We never mark up materials we didn't purchase.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                How to Get Started
              </h3>
              <p>
                Every Heights bathroom is a little different, so we start with what you've got. Text or email photos of the existing room, rough dimensions, and the changes you have in mind, and we can usually give you a ballpark by phone in about ten minutes. For exact numbers, book a $75 in-person consultation: we walk the space, talk through materials, and follow up with a written proposal.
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
              Serving All Heights Neighborhoods
            </h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-8">
              We provide bathroom remodeling services throughout the greater Heights area and surrounding neighborhoods.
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

        <AreasWeServe exclude="/service-areas/heights" />

        {/* CTA Section */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Ready to Remodel Your Heights Bathroom?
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

export default Heights;
