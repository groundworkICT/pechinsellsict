import Script from "next/script";
import { siteConfig } from "@/content/data/site-config";

export default function LocalBusinessSchema() {
  // Main business schema
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${siteConfig.url}/#organization`,
    "name": siteConfig.businessName,
    "alternateName": "Pechin Group",
    "description": siteConfig.seo.defaultDescription,
    "url": siteConfig.url,
    "telephone": siteConfig.contact.phoneDirect,
    "email": siteConfig.contact.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.address.street,
      "addressLocality": siteConfig.address.city,
      "addressRegion": siteConfig.address.state,
      "postalCode": siteConfig.address.zip,
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": siteConfig.geo.coordinates.lat,
      "longitude": siteConfig.geo.coordinates.lng
    },
    "areaServed": siteConfig.geo.serviceAreas.map(city => ({
      "@type": "City",
      "name": city,
      "containedInPlace": {
        "@type": "State",
        "name": siteConfig.geo.state
      }
    })),
    "knowsAbout": [
      "Residential Real Estate",
      "Home Buying",
      "Home Selling",
      "Real Estate Investment",
      "First Time Home Buyers",
      "Relocation Services"
    ],
    "parentOrganization": {
      "@type": "RealEstateAgent",
      "name": siteConfig.brokerage,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": siteConfig.address.city,
        "addressRegion": siteConfig.address.state
      }
    },
    "employee": siteConfig.team.members.map(member => ({
      "@type": "Person",
      "name": member.name,
      "jobTitle": member.role
    })),
    "priceRange": "$$",
    "openingHours": "Mo-Su 08:00-20:00",
    "sameAs": [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.linkedin,
    ].filter(Boolean)
  };

  // Local business place schema for better local SEO
  const placeSchema = {
    "@context": "https://schema.org",
    "@type": "Place",
    "name": `${siteConfig.businessName} - ${siteConfig.address.city} Office`,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.address.street,
      "addressLocality": siteConfig.address.city,
      "addressRegion": siteConfig.address.state,
      "postalCode": siteConfig.address.zip,
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": siteConfig.geo.coordinates.lat,
      "longitude": siteConfig.geo.coordinates.lng
    },
    "containedInPlace": {
      "@type": "AdministrativeArea",
      "name": siteConfig.geo.county
    }
  };

  // Service schema for real estate services
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Real Estate Agent Services",
    "provider": {
      "@type": "RealEstateAgent",
      "@id": `${siteConfig.url}/#organization`
    },
    "areaServed": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": siteConfig.geo.coordinates.lat,
        "longitude": siteConfig.geo.coordinates.lng
      },
      "geoRadius": "50000"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Real Estate Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Home Buying Assistance"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Home Selling Services"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Real Estate Investment Guidance"
          }
        }
      ]
    }
  };

  return (
    <>
      <Script
        id="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <Script
        id="place-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(placeSchema) }}
      />
      <Script
        id="service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  );
}
