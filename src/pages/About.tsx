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
  "Quality craftsmanship on every project",
  "Transparent pricing with no hidden costs",
  "Insured, with licensed plumbers and electricians",
  "Personalized designs for your unique space",
  "Timely project completion",
  "Customer satisfaction guarantee",
];

const About = () => {
  return (
    <>
      <SeoHead path="/about" />
      <LocalBusinessSchema />
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-muted">
          <div className="container-custom text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold text-foreground mb-4">
              About <BrandName />
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Houston's trusted partner for bathroom remodeling and home renovation.
            </p>
          </div>
        </section>

        {/* About Content */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-foreground mb-6">
                  Your Vision, Our Expertise
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  At <BrandName />, we believe that your bathroom should be more than just a functional space. It should be a sanctuary that reflects your personal style and meets your unique needs.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Serving Houston, Heights, Bellaire, River Oaks, Kingwood & Memorial, our team of skilled craftsmen brings years of experience in bathroom remodeling, tile installation, and home renovation. We're committed to transforming your vision into reality with precision, care, and attention to detail.
                </p>
                <ul className="space-y-3">
                  {values.map((value) => (
                    <li key={value} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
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
                  Stan – Lead Craftsman & Owner
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Hi, I'm Stan, and I started <BrandName /> with a simple mission: to bring honest, high-quality craftsmanship to every home I work in. With over a decade of hands-on experience in bathroom remodeling and tile installation, I've built my reputation on doing the job right, the first time.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  I believe every project is personal. When you invite me into your home, you're trusting me with your vision, and I take that seriously. I'm not just a contractor. I'm the one who will be there from the first measurement to the final tile, making sure every detail exceeds your expectations.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  When I'm not transforming bathrooms across Houston, you'll find me spending time with my family and staying up-to-date on the latest design trends and materials. I'm proud to serve Houston, Heights, Bellaire, River Oaks, Kingwood & Memorial, and I'd love to help bring your dream bathroom to life.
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