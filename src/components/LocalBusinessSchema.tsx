const LocalBusinessSchema = () => {
  const schemaData = {

    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": "https://www.boldremo.com/#organization",
    "name": "BoldREMO LLC",
"description": "BoldREMO LLC is a professional bathroom remodeling and tile installation contractor serving Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble and Rice Military, TX. Specializing in bathroom renovations, walk-in showers, custom tile work, and flooring installation.",
    "url": "https://www.boldremo.com/",
    "founder": {
      "@type": "Person",
      "name": "Stan"
    },
    "telephone": "+1-832-513-5737",
    "email": "info@boldremo.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Houston",
      "addressRegion": "TX",
      "addressCountry": "US"
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Houston",
        "sameAs": "https://en.wikipedia.org/wiki/Houston"
      },
      {
        "@type": "Neighborhood",
        "name": "The Heights",
        "containedInPlace": {
          "@type": "City",
          "name": "Houston"
        }
      },
      {
        "@type": "Neighborhood",
        "name": "River Oaks",
        "containedInPlace": {
          "@type": "City",
          "name": "Houston"
        }
      },
      {
        "@type": "Neighborhood",
        "name": "Bellaire",
        "containedInPlace": {
          "@type": "City",
          "name": "Houston"
        }
      },
      {
        "@type": "Neighborhood",
        "name": "Kingwood",
        "containedInPlace": {
          "@type": "City",
          "name": "Houston"
        }
      },
      {
        "@type": "Neighborhood",
        "name": "Memorial",
        "containedInPlace": {
          "@type": "City",
          "name": "Houston"
        }
      },
      {
        "@type": "City",
        "name": "Humble"
      },
      {
        "@type": "Neighborhood",
        "name": "Rice Military",
        "containedInPlace": {
          "@type": "City",
          "name": "Houston"
        }
      }
    ],
"knowsAbout": [
      "Bathroom Renovation",
      "Walk-in Shower Installation",
      "Tile Installation",
      "Flooring Installation",
      "Shower Remodel",
      "Bathtub to Shower Conversion",
      "Spa Bathroom Design"
    ],
"hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Bathroom Remodeling Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Complete Bathroom Remodeling",
            "description": "Full bathroom renovation including fixtures, tile, vanities, and more"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Tile & Flooring Installation",
            "description": "Professional bathroom tile and bathroom floor installation"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Walk-in Shower Installation",
            "description": "Custom walk-in shower design and installation with modern features"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Spa-style Master Bath",
            "description": "Spa-inspired bathroom design and build with quality finishes"
          },
          "priceCurrency": "USD",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "minPrice": 50000,
            "priceCurrency": "USD"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Full Master Bath Remodel",
            "description": "A full gut master bath with a new shower, proper waterproofing, tile, vanity and fixtures."
          },
          "priceCurrency": "USD",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "minPrice": 30000,
            "priceCurrency": "USD"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Guest & Hall Bath Remodel",
            "description": "Most guest and hall baths run $15,000 to $22,000, about 5 to 10 workdays. Prices include labor, waterproofing and setting materials. You choose your finishes (tile, vanity, fixtures, glass). Buy them yourself, or let us source them through our trade suppliers, ordered, checked and delivered for you."
          },
          "priceCurrency": "USD",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "minPrice": 15000,
            "priceCurrency": "USD"
          }
        }
      ]
    },
    "priceRange": "$$-$$$",
    "paymentAccepted": ["Cash", "Check", "Credit Card"],
    "currenciesAccepted": "USD",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "09:00",
        "closes": "14:00"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/BoldREMOllc/",
      "https://www.instagram.com/boldremo_llc/",
      "https://www.linkedin.com/company/boldremo",
      "https://youtube.com/@boldremo",
      "https://share.google/TqWHKU1gwjtyFIbLV",
      "https://www.tiktok.com/@boldremo_llc",
      "https://www.yelp.com/biz/boldremo-kingwood-2"
    ],
    "image": "https://www.boldremo.com/og-image.jpg",
    "logo": "https://www.boldremo.com/favicon.png"
  };


  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
};

export default LocalBusinessSchema;
