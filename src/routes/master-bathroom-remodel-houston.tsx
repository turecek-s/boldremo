import { createFileRoute } from "@tanstack/react-router";
import MasterBathroomRemodel from "@/pages/MasterBathroomRemodel";
import { seoHead } from "@/lib/seo-head";

export const Route = createFileRoute("/master-bathroom-remodel-houston")({
  head: () => seoHead("/master-bathroom-remodel-houston"),
  component: MasterBathroomRemodel,
});