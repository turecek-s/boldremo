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


const Memorial = () => {
  const services = [
    "Complete bathroom renovations",
    "Custom tile installation",
    "Shower and tub conversions",
    "Vanity and countertop installation",
    "Plumbing fixture upgrades",
    "Flooring services",
  ];

  const neighborhoods = [
    "Memorial",
    "Memorial Villages",
    "Hunters Creek Village",
    "Bunker Hill Village",
    "Piney Point Village",
    "Memorial Park area",
  ];

  return (
    <>
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[{ name: "Bathroom Remodeling in Memorial", path: "/service-areas/memorial" }]} />
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 bg-primary text-primary-foreground">
          <div className="container-custom">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-primary-foreground/80 mb-4">
                <MapPin className="h-5 w-5" />
                <span>Serving Memorial, Houston</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
                Bathroom Remodeling in Memorial, Houston
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8">
                A bathroom that finally matches the rest of your Memorial home, from new-builds near Memorial Park to mid-century houses tucked behind mature oaks in the Villages. <BrandName /> checks what is behind the wall first and protects your driveway and landscaping while we work.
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
                  Memorial's Trusted Bathroom Remodeling Experts
                </h2>
                <p className="text-muted-foreground mb-6">
                  Whether your home is a brand new custom build or a ranch or contemporary house put up in the 1960s through the 1980s, you get a bathroom planned for that house. Memorial is a heavily wooded stretch of large lots and winding streets between Memorial Park and the Villages, and that mix is exactly why no two projects here look the same.
                </p>
                <p className="text-muted-foreground mb-8">
                  Your driveway, trees, and landscaping stay protected, because we plan Memorial jobs around the realities of the area: narrow driveways under mature trees, tight lot access for material deliveries, and older plumbing that needs a careful look before demo starts.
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
                  alt="Bathroom remodeling project in Memorial Houston"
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
              Why Memorial Homeowners Choose <BrandName />
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Local Expertise</h3>
                <p className="text-muted-foreground">
                  Permitting is handled for you. We know Memorial and the Villages, including the permitting differences between City of Houston addresses and the incorporated village municipalities.
                </p>
              </div>
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Quality Materials</h3>
                <p className="text-muted-foreground">
                  A bathroom that holds up on a shaded, slow-drying lot. We detail the waterproofing properly the first time, and a 2-year workmanship warranty covers you in case anything we installed needs a second look.
                </p>
              </div>
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif font-bold mb-4">Transparent Pricing</h3>
                <p className="text-muted-foreground">
                  A proposal that matches what is behind the wall. We check drain lines, supply lines, and the subfloor before we set the scope, then keep you informed throughout the project.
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
                What Memorial Bathroom Remodels Usually Look Like
              </h2>
              <p>
                Two kinds of projects dominate Memorial. The first is the older home update: a 1960s to 1980s house with original tile, a compartmentalized master bath, a sunken or garden tub nobody has filled in fifteen years, and a shower stall that is too small for the size of the house. We open the layout up, build a large walk-in shower with a bench and a recessed niche, replace the double vanity, and re-tile the floor so the bathroom finally matches the rest of the home. The second is finish-level work in newer custom builds, where the bones are fine but the owner wants a higher grade of tile, better lighting, and a shower that feels like a hotel.
              </p>
              <p>
                Guest baths and powder rooms come next, usually bundled with the master so the crew is only in the house once. Because Memorial lots are deep and shaded, we stage materials carefully and protect driveways, walkways, and landscaping around mature trees for the duration of the job.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                What <BrandName /> Brings to Memorial
              </h3>
              <p>
                We work clean in homes you are still living in, communicate daily about what is happening, and handle permitting and inspections without making it your problem. In older Memorial houses we check cast iron drain lines, galvanized supply runs, and subfloor condition before we commit to a scope, so the proposal you sign reflects what is actually behind the wall.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                How Our Pricing Works
              </h3>
              <p>
                You stay in control of the finish budget. You choose your finishes (tile, vanity, fixtures, glass), and you can buy them yourself or let us source them through our trade suppliers, ordered, checked and delivered for you, and our invoice covers labor plus the installation materials that hold it all together: thinset, grout, backerboard, fasteners, and plumbing rough-in parts. Two separate numbers, and no markup on anything we didn't buy.
              </p>
              <h3 className="text-2xl font-serif font-bold text-foreground pt-4">
                How to Get Started
              </h3>
              <p>
                The first step is a quick look. Send us photos and rough dimensions of the bathroom, or describe what you want to change, and we will talk through a ballpark on a ten-minute phone call. When you're ready for firm numbers, we visit for a $75 in-person consultation, measure the room, and follow up with a written proposal.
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
              Serving All Memorial Neighborhoods
            </h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-8">
              From the Memorial Park corridor to the Villages, we provide bathroom remodeling services throughout the Memorial area.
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

        <AreasWeServe exclude="/service-areas/memorial" />

        {/* CTA Section */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Ready to Remodel Your Memorial Bathroom?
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

export default Memorial;
