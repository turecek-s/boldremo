import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import boldremo1 from "@/assets/boldremo-1.webp";
import boldremo2 from "@/assets/boldremo-2.webp";
import boldremo3 from "@/assets/boldremo-3.webp";

const images = [
  { src: boldremo1, width: 1080, height: 1440, alt: "Glass walk-in shower with porcelain tile and freestanding tub in Houston TX" },
  { src: boldremo2, width: 1080, height: 804, alt: "Spa-style master bathroom with chandelier and glass shower in Bellaire Houston" },
  { src: boldremo3, width: 1080, height: 1440, alt: "Modern bathroom with decorative tile accent wall and soaking tub in River Oaks TX" },
];

export const GalleryPreview = () => {
  return (
    <section className="section-padding bg-background" aria-labelledby="gallery-heading">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 id="gallery-heading" className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-foreground mb-4">
            What You Get From a Bathroom Remodel in Houston
          </h2>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto mb-8">
          <li>
            <h3 className="font-serif font-semibold text-foreground text-xl mb-2">Peace of mind, no leaks</h3>
            <p className="text-muted-foreground leading-relaxed">Proper waterproofing on every shower, so you are not waiting for a stain on the ceiling.</p>
          </li>
          <li>
            <h3 className="font-serif font-semibold text-foreground text-xl mb-2">One team handles it</h3>
            <p className="text-muted-foreground leading-relaxed">Stan stays involved from the first measurement to the final walkthrough. Plumbing and electrical are done by licensed and registered trades.</p>
          </li>
          <li>
            <h3 className="font-serif font-semibold text-foreground text-xl mb-2">Less stress</h3>
            <p className="text-muted-foreground leading-relaxed">Clear updates while the work is underway, in a home you are still living in.</p>
          </li>
          <li>
            <h3 className="font-serif font-semibold text-foreground text-xl mb-2">Easier to use every day</h3>
            <p className="text-muted-foreground leading-relaxed">A layout and finishes that are simpler to clean and more comfortable to use, including safer choices when aging in place is the goal.</p>
          </li>
          <li>
            <h3 className="font-serif font-semibold text-foreground text-xl mb-2">Done right the first time</h3>
            <p className="text-muted-foreground leading-relaxed">Full bathroom remodels are the core of the work. The aim is a bathroom you do not have to redo.</p>
          </li>
        </ul>
        <p className="max-w-4xl mx-auto text-foreground leading-relaxed mb-10">
          Every BoldREMO job comes with a 2-year workmanship warranty. If something we installed isn't right, we come back and make it right.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-10">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-lg"
            >
              <ResponsiveImage
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild variant="outline" size="lg">
            <Link to="/gallery" className="flex items-center gap-2">
              View Gallery
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
