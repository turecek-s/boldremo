import { createFileRoute, redirect } from "@tanstack/react-router";

// The calculator is retired. In-app fallback; the server entry answers direct visits with a 301.
export const Route = createFileRoute("/cost-calculator")({
  beforeLoad: () => {
    throw redirect({ to: "/bathroom-fit/", statusCode: 301 });
  },
});
