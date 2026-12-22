import { Link } from "@/lib/router-compat";

const areas = [
  { path: "/service-areas/houston", label: "Bathroom remodeling in Houston", description: "One team for the whole remodel across Greater Houston" },
  { path: "/service-areas/heights", label: "Bathroom remodeling in Houston Heights", description: "1920s bungalows and newer builds" },
  { path: "/service-areas/bellaire", label: "Bathroom remodeling in Bellaire", description: "Original ranch homes and newer two-stories" },
  { path: "/service-areas/river-oaks", label: "Bathroom remodeling in River Oaks", description: "Built to your designer's drawings" },
  { path: "/service-areas/kingwood", label: "Bathroom remodeling in Kingwood", description: "Garden tubs out, walk-in showers in" },
  { path: "/service-areas/memorial", label: "Bathroom remodeling in Memorial", description: "Showers, tubs and full renovations" },
  { path: "/service-areas/humble", label: "Bathroom remodeling in Humble", description: "Full remodels, custom showers and tub-to-shower conversions" },
  { path: "/service-areas/rice-military", label: "Bathroom remodeling in Rice Military", description: "Custom showers, tile and walk-in tubs" },
];

export const AreasWeServe = ({ exclude }: { exclude?: string }) => (
  <section className="section-padding bg-background">
    <div className="container-custom">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">Areas we serve</h2>
      <ul className="space-y-3">
        {areas.filter((area) => area.path !== exclude).map((area) => (
          <li key={area.path}>
            <Link to={area.path} className="text-primary underline underline-offset-2 hover:text-primary/80">
              {area.label}
            </Link>
            {" "}<span className="text-muted-foreground">{area.description}</span>
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground mt-6">
        Not sure where to start? See all of our{" "}
        <Link to="/services" className="text-primary underline underline-offset-2 hover:text-primary/80">
          bathroom remodeling services
        </Link>.
      </p>
    </div>
  </section>
);