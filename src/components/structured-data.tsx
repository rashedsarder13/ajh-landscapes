import { business } from "@/content/business";
import { services } from "@/content/services";
import { configuredSiteUrl } from "@/lib/site-url";

/**
 * LocalBusiness data using verified facts only. The Google rating is left out
 * on purpose: Google's guidelines don't allow a business to mark up ratings
 * collected on another site.
 */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    name: business.name,
    description:
      "Landscaping and garden transformations in Bletchley and Milton Keynes.",
    telephone: business.phone.e164,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${business.address.street}, ${business.address.area}`,
      addressLocality: business.address.town,
      postalCode: business.address.postcode,
      addressCountry: business.address.country,
    },
    geo: { "@type": "GeoCoordinates", ...business.geo },
    hasMap: business.links.googleListing,
    sameAs: [business.links.facebook],
    areaServed: ["Bletchley", "Milton Keynes"].map((name) => ({
      "@type": "Place",
      name,
    })),
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
      },
    })),
    ...(configuredSiteUrl && {
      "@id": new URL("/#business", configuredSiteUrl).href,
      url: configuredSiteUrl.href,
      image: new URL("/opengraph-image.jpg", configuredSiteUrl).href,
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
