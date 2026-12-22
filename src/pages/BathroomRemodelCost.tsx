import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { Link } from "@/lib/router-compat";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { SeoHead } from "@/components/SeoHead";
import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why do remodel quotes vary so much?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because scope, materials, and layout changes all drive cost. A quote without seeing your bathroom is just a guess.",
      },
    },
    {
      "@type": "Question",
      name: "Can I supply all my own materials?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We install customer-supplied finish materials.",
      },
    },
    {
      "@type": "Question",
      name: "How long does a remodel take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the scope, layout changes, and materials. We set the schedule in your written proposal before work starts.",
      },
    },
  ],
};

const BathroomRemodelCost = () => {
  return (
    <>
      <SeoHead path="/bathroom-remodel-cost-houston" jsonLd={faqJsonLd} />
      <BreadcrumbSchema items={[{ name: "Bathroom Remodel Cost", path: "/bathroom-remodel-cost-houston" }]} />
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-muted">
          <div className="container-custom max-w-4xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold text-foreground mb-6 text-center">
              Houston Bathroom Remodel Cost: What to Budget
            </h1>
            <p className="text-lg text-foreground/85 leading-relaxed">
              Houston bathroom remodel cost depends on the size of the bathroom and the
              scope of the work. Here's how BoldREMO breaks it down so you know what to
              expect before you call anyone.
            </p>
            <p className="text-lg text-foreground mt-4">
              Not sure which option fits your bathroom?{" "}
              <Link
                to="/bathroom-fit/"
                className="text-primary underline font-medium"
              >
                See if BoldREMO is a fit
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Content sections */}
        <section className="section-padding bg-background">
          <div className="container-custom max-w-4xl space-y-14">
            <article>
              <h2 className="text-3xl font-serif font-semibold text-foreground mb-4">
                How BoldREMO Pricing Works
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                BoldREMO charges for labor and installation materials, waterproofing,
                GoBoard, thinset, grout, shower glass, and everything needed to do the
                job right. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers. This means you control the look
                and the material budget. We control the quality of the work.
              </p>
            </article>

            <article>
              <h2 className="text-3xl font-serif font-semibold text-foreground mb-4">
                What You Pay BoldREMO, Labor and Installation Materials
              </h2>
              <div className="space-y-3 text-muted-foreground leading-relaxed">
                <p>Guest &amp; Hall Bath Remodel, from $15,000. Most guest and hall baths run $15,000 to $22,000, about 5 to 10 workdays.</p>
                <p>Full <Link to="/master-bathroom-remodel-houston/" className="text-primary underline underline-offset-2 hover:text-primary/80">master bath remodels</Link> from $30,000.</p>
                <p>
                  <strong className="text-foreground">Spa-style master bath</strong> with premium
                  finishes and heated floors: $50,000 and up.
                </p>
                <p>Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you.</p>
              </div>
            </article>

            <article>
              <h2 className="text-3xl font-serif font-semibold text-foreground mb-4">
                What You Budget for Finish Materials
              </h2>
              <div className="space-y-3 text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground">Smaller bathroom</strong> (guest or
                  secondary bath): $2,000 to $6,000 for tile, toilet, vanity, fixtures,
                  and mirror.
                </p>
                <p>
                  <strong className="text-foreground">Master bathroom:</strong> $5,000 to
                  $20,000+ depending on tile selection, fixture grade, and custom elements.
                </p>
                <p>
                  Material costs vary significantly based on where you shop and what you
                  choose. We are happy to point you toward Houston suppliers we trust.
                </p>
              </div>
            </article>

            <article>
              <h2 className="text-3xl font-serif font-semibold text-foreground mb-4">
                Total All-In Investment
              </h2>
              <div className="space-y-3 text-muted-foreground leading-relaxed">
                <p>Guest &amp; Hall Bath Remodel, from $15,000. Most guest and hall baths run $15,000 to $22,000, about 5 to 10 workdays.</p>
                <p>Full master bath remodels from $30,000.</p>
                <p>
                  <strong className="text-foreground">Spa-style master bath:</strong> $50,000 and up.
                </p>
                <p>
                  These are realistic ranges based on completed BoldREMO projects in Houston.
                </p>
                <p>Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you.</p>
              </div>
            </article>

            <article>
              <h2 className="text-3xl font-serif font-semibold text-foreground mb-4">
                What Drives Cost Up
              </h2>
              <div className="space-y-3 text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground">Layout changes</strong> that require
                  moving plumbing.
                </p>
                <p>
                  <strong className="text-foreground">Larger tile formats</strong> requiring
                  more precision labor.
                </p>
                <p>
                  <strong className="text-foreground">Custom shower details</strong>,
                  multiple showerheads, built-in benches, specialty niches.
                </p>
                <p>
                  <strong className="text-foreground">Heated floors.</strong>
                </p>
                <p>
                  <strong className="text-foreground">Quality stone or imported tile.</strong>
                </p>
                <p>
                  <strong className="text-foreground">Size of the bathroom.</strong>
                </p>
              </div>
            </article>

            <article>
              <h2 className="text-3xl font-serif font-semibold text-foreground mb-4">
                A Few Things People Ask
              </h2>
              <div className="space-y-5">
                <div>
                  <p className="font-medium text-foreground">
                    Why do remodel quotes vary so much?
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Because scope, materials, and layout changes all drive cost. A quote
                    without seeing your bathroom is just a guess.
                  </p>
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    Can I supply all my own materials?
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Yes. We install customer-supplied finish materials.
                  </p>
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    How long does a remodel take?
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    It depends on the scope, layout changes, and materials. We set the schedule in your written proposal before work starts.
                  </p>
                </div>
              </div>
            </article>

            <article>
              <h2 className="text-3xl font-serif font-semibold text-foreground mb-4">
                How to Get an Accurate Number
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Call (832) 513-5737 for a free rough estimate by phone, most scopes take
                about 10 minutes to ballpark. For exact pricing, schedule a $75 in-person
                consultation. We measure, assess, discuss materials, and give you a written
                proposal. The $75 is credited to your project.
              </p>
            </article>

            <div className="bg-card border border-border rounded-lg p-8 text-center">
              <p className="text-lg text-foreground mb-6">
                Not sure which option fits your bathroom?{" "}
                <Link
                  to="/bathroom-fit/"
                  className="text-primary underline font-medium"
                >
                  See if BoldREMO is a fit
                </Link>
                .
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                  <a href="tel:+18325135737">
                    <Phone className="mr-2 h-4 w-4" />
                    Call (832) 513-5737
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="mailto:info@boldremo.com">
                    <Mail className="mr-2 h-4 w-4" />
                    info@boldremo.com
                  </a>
                </Button>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                We serve The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble, Rice Military and all of Houston.
              </p>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
};

export default BathroomRemodelCost;
