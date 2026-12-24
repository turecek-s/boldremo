import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import heroWetroom from "@/assets/hero-wetroom-master-bath.webp";

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-20 md:pt-28 md:pb-12">
      <div className="container-custom grid items-center gap-8 text-center px-4 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10 lg:text-left xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="min-w-0 max-w-2xl mx-auto lg:mx-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-primary mb-4 text-balance">
            Houston Bathroom Remodeling{' '}
            <br />
            <span className="text-foreground">Built Right, Start to Finish</span>
          </h1>
          
          <p className="text-base sm:text-lg text-foreground font-medium mb-6 max-w-2xl mx-auto">
            A bathroom that stays dry, is easier to use, and is finished by one team who keeps you in the loop. Send photos or book a consult to get started.
          </p>

          <div className="flex justify-center lg:justify-start">
            <Button
              asChild
              size="lg"
              className="min-w-[220px] rounded-[8px] bg-[#1B2A5E] text-white hover:bg-[#16234D]"
            >
              <Link to="/contact">Book $75 Design Consult</Link>
            </Button>
          </div>
          <div className="mt-6 flex flex-col items-center gap-2 text-xs text-muted-foreground sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-3 sm:gap-y-2 sm:text-sm lg:justify-start">
            <span className="inline-flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-muted-foreground/50 sm:hidden" aria-hidden="true" />
              Written scope before work starts
            </span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-muted-foreground/50 sm:hidden" aria-hidden="true" />
              One accountable Houston team
            </span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-muted-foreground/50 sm:hidden" aria-hidden="true" />
              Trusted crew that keeps your home clean and protected
            </span>
          </div>
          <p className="mt-4 text-xs text-muted-foreground sm:text-sm">
            Serving Bellaire, Memorial, The Heights, River Oaks, Kingwood, and Greater Houston
          </p>
        </div>
        <div className="mx-auto w-[260px] max-w-full sm:w-[300px] lg:w-[380px] xl:w-[400px]">
          <div className="overflow-hidden rounded-[18px] shadow-lg shadow-black/10 lg:rounded-[22px]">
            <img
              src={heroWetroom}
              alt="Frameless glass walk-in shower with freestanding tub and porcelain tile walls in a Houston master bathroom remodel"
              width={1400}
              height={2146}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="aspect-[1400/2146] h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
