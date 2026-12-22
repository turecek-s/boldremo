import { createFileRoute } from "@tanstack/react-router";
import RiceMilitary from "@/pages/service-areas/RiceMilitary";
import { seoHead } from "@/lib/seo-head";

export const Route = createFileRoute("/service-areas/rice-military")({
  head: () => seoHead("/service-areas/rice-military"),
  component: RiceMilitary,
});
