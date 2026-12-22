import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { BrandName } from "@/components/BrandName";
import { SeoHead } from "@/components/SeoHead";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import { CheckCircle } from "lucide-react";
import boldremo9 from "@/assets/boldremo-9.webp";
import stanHeadshot from "@/assets/stan-headshot.webp";

const values = [
  "Done right the first time, with careful work on every project",
  "No surprises, with transparent pricing and no hidden costs",
  "Peace of mind: fully insured, with licensed and registered plumbers and electricians",
  "A bathroom that fits your home, designed around your space",
  "Clear updates while the work is underway",
  "2-year workmanship warranty",
  "City of Bellaire Registered Builder / General Contractor (Registration #REG14189)",
];

const About = () => {
  return (
    <>
      <SeoHead path="/about" />
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[{ name: "About", path: "/about" }]} />
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-muted">
          <div className="container-custom text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold text-foreground mb-4">
              About <BrandName />
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Bathrooms that stay dry and work better every day, built by one Houston team.
            </p>
          </div>
        </section>

        {/* About Content */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-foreground mb-6">
                  A Bathroom Done Right, by One Team
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  At <BrandName />, we build bathrooms that feel good to use, stay dry, and get finished without you managing several contractors. One team handles the job, and Stan is in your home from the first measurement to the final walkthrough.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  You are covered along the way. We are fully insured, and plumbing and electrical work is done by licensed and registered plumbers and electricians. Every BoldREMO job comes with a 2-year workmanship warranty. If something we installed isn't right, we come back and make it right. BoldREMO is a City of Bellaire Registered Builder / General Contractor (Registration #REG14189). This is a city registration, not a state license. Full bathroom remodels in Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble & Rice Military are the core of our work.
                </p>
                <ul className="space-y-3">
                  {values.map((value) => (
                    <li key={value} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <img
                  src={boldremo9}
                  alt="BoldREMO bathroom remodeling craftsmanship"
                  className="w-full rounded-lg shadow-xl"
                  width={659}
                  height={879}
                  loading="lazy"
                />
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
                  <div className="text-center">
                    <span className="block text-3xl font-bold">10+</span>
                    <span className="text-sm">Years Experience</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Meet the Founder */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative order-2 lg:order-1">
                <img
                  src={stanHeadshot}
                  alt="Stan - Lead Craftsman & Owner of BoldREMO"
                  className="w-full max-w-md mx-auto rounded-lg shadow-xl"
                  loading="lazy"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-foreground mb-4">
                  Meet the Founder
                </h2>
                <h3 className="text-xl font-semibold text-primary mb-6">
                  Stan, Lead Craftsman & Owner
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Hi, I'm Stan, and I started <BrandName /> with a simple mission: to bring honest, high-quality craftsmanship to every home I work in. With over a decade of hands-on experience in bathroom remodeling and tile installation, I've built my reputation on doing the job right, the first time.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  I believe every project is personal. When you invite me into your home, you're trusting me with your vision, and I take that seriously. I'm not just a contractor. I'm the one who will be there from the first measurement to the final tile, making sure every detail exceeds your expectations.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  When I'm not transforming bathrooms across Houston, you'll find me spending time with my family and staying up-to-date on the latest design trends and materials. I'm proud to serve Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble & Rice Military, and I'd love to help bring your dream bathroom to life.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
};

export default About;