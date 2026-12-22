import { createFileRoute } from "@tanstack/react-router";
import Humble from "@/pages/service-areas/Humble";
import { seoHead } from "@/lib/seo-head";

export const Route = createFileRoute("/service-areas/humble")({
  head: () => seoHead("/service-areas/humble"),
  component: Humble,
});
