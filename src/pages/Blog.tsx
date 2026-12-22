import { AreaLinkedText } from "@/components/AreaLinkedText";
import { Link } from "@/lib/router-compat";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { SeoHead } from "@/components/SeoHead";
import { BLOG_POSTS } from "@/data/blog-posts";

const formatDate = (value: string) =>
  new Date(`${value}T12:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const Blog = () => {
  return (
    <>
      <SeoHead
        path="/blog"
        title="Blog | BoldREMO Bathroom Remodeling Houston"
        description="Bathroom remodeling guides, project breakdowns, and honest cost information from BoldREMO, Houston's bathroom remodeling company."
      />
      <Header />
      <main>
        <section className="pt-32 pb-16 bg-muted">
          <div className="container-custom max-w-4xl text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold text-foreground mb-6">
              BoldREMO Blog
            </h1>
            <p className="text-lg text-foreground/85 leading-relaxed">
              Project breakdowns, honest pricing, and practical guidance from
              our Houston bathroom remodeling crew.
            </p>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="container-custom max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[...BLOG_POSTS]
                .sort((a, b) => b.publishDate.localeCompare(a.publishDate))
                .map((post) => (
                <article
                  key={post.slug}
                  className="rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  {post.heroImage && (
                    <Link to={`/blog/${post.slug}`} className="block mb-5">
                      <img
                        src={post.heroImage}
                        alt={post.imageAlt}
                        width={1200}
                        height={900}
                        loading="lazy"
                        className="w-full aspect-[4/3] object-cover rounded-lg"
                      />
                    </Link>
                  )}
                  <p className="text-xs uppercase tracking-widest text-secondary mb-3">
                    {post.category}
                  </p>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-3">
                    <Link to={`/blog/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <time
                      dateTime={post.publishDate}
                      className="text-sm text-muted-foreground"
                    >
                      {formatDate(post.publishDate)}
                    </time>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-sm font-semibold text-foreground underline underline-offset-4"
                    >
                      Read post
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-muted">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-6">Guides to Start With</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">We write about real projects, honest pricing and what to ask before you hire a bathroom remodeler in Houston. If you are early in planning, these pages are a good place to start.</p>
              <ul className="space-y-3 text-muted-foreground leading-relaxed list-disc pl-5">
                <li><Link to="/bathroom-remodel-cost-houston" className="text-primary underline underline-offset-2 hover:text-primary/80">Bathroom remodel cost guide</Link>: What bathroom remodeling costs in Houston and what drives the price.</li>
                <li><Link to="/tub-to-shower-conversion-houston" className="text-primary underline underline-offset-2 hover:text-primary/80">Tub to shower conversion</Link>: How a conversion works and what it costs.</li>
                <li><Link to="/bathroom-fit/" className="text-primary underline underline-offset-2 hover:text-primary/80">Is BoldREMO a fit?</Link>: Answer a few quick questions about your bathroom.</li>
                <li><Link to="/resources" className="text-primary underline underline-offset-2 hover:text-primary/80">Resources</Link>: More planning help for Houston homeowners.</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-6">Why We Publish Our Pricing</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">Quotes from different contractors can be hard to compare. We share our typical ranges so you know what to expect before you call. Full <Link to="/master-bathroom-remodel-houston/" className="text-primary underline underline-offset-2 hover:text-primary/80">master bath remodels</Link> from $30,000. Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you.</p>
              <p className="text-muted-foreground leading-relaxed"><AreaLinkedText text="BoldREMO serves Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble & Rice Military." /></p>

            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
};

export default Blog;
