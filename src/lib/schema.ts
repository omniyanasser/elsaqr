import { services } from "@/data/services";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/links";

/** The plumber as a local business (schema.org/Plumber), with his services and the areas he covers. */
export function plumberSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Plumber",
    "@id": absoluteUrl("/#plumber"),
    name: site.seoName,
    alternateName: site.name,
    description: site.tagline,
    url: absoluteUrl("/"),
    image: absoluteUrl("/images/hero.jpg"),
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.governorate,
      addressCountry: "EG",
    },
    areaServed: site.serviceCities.map((name) => ({ "@type": "City", name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "خدمات السباكة",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.description },
      })),
    },
  };
}

/** The website itself (schema.org/WebSite) so Google knows the site's real name. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: site.seoName,
    alternateName: site.name,
    url: absoluteUrl("/"),
    inLanguage: "ar",
    description: site.tagline,
    publisher: { "@id": absoluteUrl("/#plumber") },
  };
}
