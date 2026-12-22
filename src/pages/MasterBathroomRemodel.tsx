import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { Link } from "@/lib/router-compat";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { RelatedPages } from "@/components/RelatedPages";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SeoHead } from "@/components/SeoHead";
import { AreaLinkedText } from "@/components/AreaLinkedText";
import { Button } from "@/components/ui/button";
import boldremo1 from "@/assets/boldremo-1.webp";
import boldremo9 from "@/assets/boldremo-9.webp";

const included = [
  "$75 design consult, credited to your job if you sign.",
  "Your layout is planned before work starts.",
  "Fixed written scope and price. Changes happen only by written change order, before that work.",
  "A topical waterproofing system on every shower.",
  "Licensed trades, and permits where applicable.",
  "Updates and photos as the work goes.",
  "The site is cleaned and protected every day.",
  "Workdays and a target finish date in writing.",
  "Final walkthrough and punch list completion.",
  "2-year workmanship warranty.",
];

const questions = [
  {
    question: "Do you do curbless showers?",
    answer: "Yes, and we explain the pros and cons. Pros: no step and an open look. Cons: the floor has to be recessed or sloped right, and water control and drain upkeep matter more. We will tell you if it fits your bathroom.",
  },
  {
    question: "Can I have a freestanding tub?",
    answer: "Yes. A freestanding tub is a good option in a full master bath. We plan the layout and plumbing for it before work starts.",
  },
  {
    question: "What does the $75 design consult cover?",
    answer: "We visit, measure the space and talk through your layout, tile and fixtures. You get a written proposal after we see the space. The $75 is credited to your job if you sign.",
  },
  {
    question: "Which areas do you serve?",
    answer: "Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble and Rice Military.",
  },
  {
    question: "How much does a master bath remodel cost?",
    answer: "Full master bath remodels from $30,000. The exact numbers are in your written proposal after we see the space. Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: questions.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    {
      "@type": "Service",
      name: "Master Bathroom Remodel",
      description: "Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you.",
      serviceType: "Master bathroom remodeling",
      areaServed: "Houston, TX",
      provider: { "@id": "https://www.boldremo.com/#organization" },
      offers: {
        "@type": "Offer",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 30000,
          priceCurrency: "USD",
        },
      },
    },
    {
      "@type": "Service",
      name: "Guest & Hall Bath Remodel",
      description: "Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you.",
      serviceType: "Guest and hall bathroom remodeling",
      areaServed: "Houston, TX",
      provider: { "@id": "https://www.boldremo.com/#organization" },
      offers: {
        "@type": "Offer",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 15000,
          priceCurrency: "USD",
        },
      },
    },
  ],
};

const MasterBathroomRemodel = () => (
  <>
    <SeoHead path="/master-bathroom-remodel-houston" jsonLd={jsonLd} />
    <BreadcrumbSchema items={[{ name: "Master Bathroom Remodel", path: "/master-bathroom-remodel-houston" }]} />
    <Header />
    <main>
      <section className="pt-32 pb-16 bg-muted">
        <div className="container-custom max-w-4xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold text-foreground mb-6 text-center">
            Master Bathroom Remodel in Houston
          </h1>
          <p className="text-lg text-foreground/85 leading-relaxed mb-6">
            Full master bath remodels from $30,000. One team does the work, and the owner, Stan, is hands-on. This is for homeowners who want a full master bath done right, with a smooth process.
          </p>
          <p className="text-base text-foreground/80 leading-relaxed mb-6">
            Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you.
          </p>
          <Button asChild size="lg">
            <Link to="/contact">Book Bathroom Consult</Link>
          </Button>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom max-w-4xl space-y-14">
          <article>
            <h2 className="text-3xl font-serif font-semibold text-foreground mb-4">
              What's included
            </h2>
            <ul className="space-y-4 text-muted-foreground leading-relaxed list-disc pl-5">
              {included.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="aspect-square overflow-hidden rounded-lg border border-border">
              <ResponsiveImage
                src={boldremo1}
                webpSrc={boldremo1}
                alt="Glass walk-in shower with porcelain tile and freestanding tub in Houston TX"
                className="w-full h-full object-cover"
                width={400}
                height={400}
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg border border-border">
              <ResponsiveImage
                src={boldremo9}
                webpSrc={boldremo9}
                alt="Spa-style master bathroom with porcelain floors and glass shower in Kingwood TX"
                className="w-full h-full object-cover"
                width={400}
                height={400}
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
          </div>

          <article>
            <h2 className="text-3xl font-serif font-semibold text-foreground mb-4">
              Good to know
            </h2>
            <ul className="space-y-4 text-muted-foreground leading-relaxed list-disc pl-5">
              <li>The finish date is a target, not a promise.</li>
              <li>Hidden problems found at demo are priced in writing before that work. We cannot guarantee the price before demo.</li>
            </ul>
          </article>

          <article>
            <h2 className="text-3xl font-serif font-semibold text-foreground mb-4">
              Is this a fit?
            </h2>
            <div className="space-y-5">
              <p className="text-muted-foreground leading-relaxed">Good fit: a full master bath, quality work and a smooth process.</p>
              <p className="text-muted-foreground leading-relaxed">Not a fit: the cheapest bid, or refresh-only jobs.</p>
            </div>
          </article>

          <article>
            <h2 className="text-3xl font-serif font-semibold text-foreground mb-4">
              Common questions
            </h2>
            <div className="space-y-5">
              {questions.map(({ question, answer }) => (
                <div key={question}>
                  <p className="font-medium text-foreground">{question}</p>
                  <p className="text-muted-foreground leading-relaxed">
                    {question === "Which areas do you serve?" ? <AreaLinkedText text={answer} /> : answer}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="pb-16 bg-background">
        <div className="container-custom max-w-3xl">
          <RelatedPages
            links={[
              { label: "Bathroom remodel cost guide", to: "/bathroom-remodel-cost-houston/" },
              { label: "Is BoldREMO a fit?", to: "/bathroom-fit/" },
              { label: "Our work gallery", to: "/gallery/" },
            ]}
          />
        </div>
      </section>

      <CTASection />
    </main>
    <Footer />
  </>
);

export default MasterBathroomRemodel;