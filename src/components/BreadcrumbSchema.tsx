import { canonicalUrl } from "@/lib/seo-head";

export type Crumb = { name: string; path: string };

/** BreadcrumbList JSON-LD for an inner page. The Home crumb is added automatically. */
export const BreadcrumbSchema = ({ items }: { items: Crumb[] }) => {
  const crumbs: Crumb[] = [{ name: "Home", path: "/" }, ...items];
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: canonicalUrl(crumb.path),
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
};
