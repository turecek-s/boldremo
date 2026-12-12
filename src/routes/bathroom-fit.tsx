import { createFileRoute } from "@tanstack/react-router";
import BathroomFit from "@/pages/BathroomFit";
import { seoHead } from "@/lib/seo-head";

export const Route = createFileRoute("/bathroom-fit")({
  head: () => seoHead("/bathroom-fit"),
  component: BathroomFit,
});
