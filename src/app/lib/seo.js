export const SITE_URL = "https://www.goldenpick.com";
export const SITE_NAME = "Goldenpick Home Services";
export const PHONE_E164 = "+18005551234";
export const PHONE_DISPLAY = "(800) 555-1234";

export function buildFaqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: SITE_NAME,
    url: SITE_URL,
    telephone: PHONE_E164,
    priceRange: "$$",
    areaServed: ["Miami", "Tampa", "Orlando", "Jacksonville", "Florida"],
    address: {
      "@type": "PostalAddress",
      addressRegion: "FL",
      addressCountry: "US",
    },
  };
}

export function buildServiceSchema({ service }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.title,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: SITE_NAME,
      telephone: PHONE_E164,
    },
    areaServed: ["Miami", "Tampa", "Orlando", "Jacksonville", "Florida"],
    url: `${SITE_URL}/services/${service.slug}`,
    description: service.metaDescription,
  };
}

export function buildCityServiceSchema({ city }) {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: `${SITE_NAME} - ${city.name}`,
    url: `${SITE_URL}/${city.slug}`,
    telephone: PHONE_E164,
    priceRange: "$$",
    areaServed: city.name,
    address: {
      "@type": "PostalAddress",
      addressLocality: city.name,
      addressRegion: "FL",
      addressCountry: "US",
    },
    description: city.metaDescription,
  };
}
