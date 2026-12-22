import { Link } from "@/lib/router-compat";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SeoHead } from "@/components/SeoHead";
import boldremo1 from "@/assets/boldremo-1.webp";
import boldremo2 from "@/assets/boldremo-2.webp";
import boldremo3 from "@/assets/boldremo-3.webp";
import boldremo4 from "@/assets/boldremo-4.webp";
import boldremo5 from "@/assets/boldremo-5.webp";
import boldremo6 from "@/assets/boldremo-6.webp";
import boldremo7 from "@/assets/boldremo-7.webp";
import boldremo8 from "@/assets/boldremo-8.webp";
import boldremo9 from "@/assets/boldremo-9.webp";
import boldremo10 from "@/assets/boldremo-10.webp";

const images = [
  { 
    src: boldremo1, 
    alt: "Glass walk-in shower with porcelain tile and freestanding tub in Houston TX",
    caption: "Master Bath Transformation",
    location: "River Oaks"
  },
  { 
    src: boldremo2, 
    alt: "Spa-style master bathroom with chandelier and glass shower in Bellaire Houston",
    caption: "Suite Renovation",
    location: "Bellaire"
  },
  { 
    src: boldremo3, 
    alt: "Modern bathroom with decorative tile accent wall and soaking tub in River Oaks TX",
    caption: "Spa-Style Retreat",
    location: "River Oaks"
  },
  { 
    src: boldremo4, 
    alt: "Walk-in tub with LED lighting and porcelain tile in Houston Heights TX",
    caption: "Accessible Walk-In Bath",
    location: "Heights"
  },
  { 
    src: boldremo5, 
    alt: "Freestanding soaking tub with modern fixtures in Kingwood Houston",
    caption: "Modern Soaking Tub Install",
    location: "Kingwood"
  },
  { 
    src: boldremo6, 
    alt: "Custom walk-in shower with porcelain tile walls and bench in Bellaire TX",
    caption: "Walk-In Shower Remodel",
    location: "Bellaire"
  },
  { 
    src: boldremo7, 
    alt: "Herringbone tile shower surround with mosaic niche in River Oaks Houston",
    caption: "Herringbone Tile Feature",
    location: "River Oaks"
  },
  { 
    src: boldremo8, 
    alt: "Bathroom vanity with hexagon tile backsplash in Houston Heights TX",
    caption: "Guest Bath Refresh",
    location: "Heights"
  },
  { 
    src: boldremo9, 
    alt: "Spa-style master bathroom with porcelain floors and glass shower in Kingwood TX",
    caption: "Complete Master Overhaul",
    location: "Kingwood"
  },
  { 
    src: boldremo10, 
    alt: "Modern bathroom with patterned tile floor and green vanity in Houston Heights",
    caption: "Bold Pattern Statement",
    location: "Heights"
  },
];

const galleryJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "BoldREMO Bathroom Remodel Gallery",
  "description": "Browse real bathroom remodel projects by BoldREMO across Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble & Rice Military. Walk-in showers, soaking tubs, custom tile.",
  "url": "https://www.boldremo.com/gallery/",
  "mainEntity": {
    "@type": "ImageGallery",
    "name": "BoldREMO Bathroom Remodel Projects",
    "hasPart": images.map((image) => ({
      "@type": "ImageObject",
      "name": image.caption,
      "description": image.alt,
      "contentLocation": {
        "@type": "Place",
        "name": image.location,
      },
      "url": `https://www.boldremo.com${image.src}`,
    })),
  },
};

const Gallery = () => {
  return (
    <>
      <SeoHead path="/gallery" jsonLd={galleryJsonLd} />
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-muted">
          <div className="container-custom text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold text-foreground mb-4">
              Our Work
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Real bathrooms we have finished for Houston homeowners: showers that stay dry, layouts that are easier to use, and tile work built to last. Browse projects across Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble & Rice Military.
            </p>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="section-padding bg-background" aria-labelledby="gallery-title">
          <h2 id="gallery-title" className="sr-only">Bathroom Remodeling Gallery</h2>
          <div className="container-custom">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="group relative aspect-square overflow-hidden rounded-lg shadow-md"
                >
                  <ResponsiveImage
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    width={400}
                    height={400}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    priority={index < 3}
                  />
                  {/* Overlay with project details */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <p className="text-primary-foreground font-serif font-semibold text-lg">
                      {image.caption}
                    </p>
                    <p className="text-primary-foreground/90 text-sm">
                      {image.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-muted">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-6">About Our Bathroom Remodeling Projects</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">Every photo here is a bathroom a Houston homeowner now uses every day. These photos come from bathroom remodels we have completed across the Houston area. The work shown includes glass walk-in showers, freestanding soaking tubs, a walk-in tub with LED lighting, herringbone and mosaic tile, patterned tile floors and new vanities.</p>
              <p className="text-muted-foreground leading-relaxed">You get a bathroom planned around your home and how you use it, so no two projects look alike. One team handles the work, with proper waterproofing on every shower. The cost depends on size, tile, shower style and plumbing changes. <Link to="/bathroom-fit/" className="text-primary underline underline-offset-2 hover:text-primary/80">See if BoldREMO is a fit for your bathroom</Link>, browse our <Link to="/services" className="text-primary underline underline-offset-2 hover:text-primary/80">services</Link>, or <Link to="/contact" className="text-primary underline underline-offset-2 hover:text-primary/80">book a consultation</Link> to talk through your own bathroom.</p>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Gallery;
