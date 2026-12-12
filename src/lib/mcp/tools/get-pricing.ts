import { defineTool } from "@lovable.dev/mcp-js";

const tiers = [
  {
    title: "Full Master Bath Remodel",
    priceRange: "From $30,000",
    description: "A full gut master bath with a new shower, proper waterproofing, tile, vanity and fixtures.",
    features: ["New shower with proper waterproofing", "New tile", "New vanity", "New fixtures"],
  },
  {
    title: "Spa-style Master Bath",
    priceRange: "$35,000+",
    description: "Heated floors, premium finishes, custom showers",
    features: ["Heated flooring", "Frameless glass shower", "Premium materials", "Smart home features"],
  },
  {
    title: "Guest & Hall Bath Remodel",
    priceRange: "from $15,000",
    description: "Most guest and hall baths run $15,000 to $22,000, about 5 to 10 workdays.",
    features: [],
  },
];

export default defineTool({
  name: "get_pricing",
  title: "Get remodel pricing tiers",
  description:
    "Get BoldREMO's typical Houston bathroom remodel packages with price ranges and included work.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(tiers, null, 2) }],
    structuredContent: { tiers, materials: "Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you." },
  }),
});
