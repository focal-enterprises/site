import { business, type OpeningHours } from "./business";

const SITE = business.url.replace(/\/$/, "");
export const ORG_ID = `${SITE}/#business`;

function hoursSpec(hours: OpeningHours[]) {
  return hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days,
    opens: h.opens,
    closes: h.closes,
  }));
}

/** LocalBusiness + Organization for the whole site. Fields still waiting for the owner are left out, never guessed. */
export function businessSchema() {
  const b = business;
  const telephones = [b.phones.primary, b.phones.secondary, b.phones.landline].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Organization"],
    "@id": ORG_ID,
    name: b.name,
    description: b.description,
    url: b.url,
    ...(b.emailLive && { email: b.email }),
    telephone: b.phones.primary,
    ...(telephones.length > 1 && {
      contactPoint: telephones.map((t) => ({
        "@type": "ContactPoint",
        telephone: t,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["en"],
      })),
    }),
    address: { "@type": "PostalAddress", ...b.office },
    ...(b.geo && { geo: { "@type": "GeoCoordinates", ...b.geo } }),
    ...(b.mapsUrl && { hasMap: b.mapsUrl }),
    ...(b.hours && { openingHoursSpecification: hoursSpec(b.hours) }),
    ...(b.foundingYear && { foundingDate: String(b.foundingYear) }),
    ...(b.gstin && { taxID: b.gstin }),
    ...(b.sameAs?.length && { sameAs: b.sameAs }),
    // Supplies across India (owner via user, 2026-12-09).
    areaServed: { "@type": "Country", name: "India" },
    ...(b.serviceArea.length > 0 && {
      areaServed: b.serviceArea.map((name) => ({ "@type": "City", name })),
    }),
  };
}

export interface Crumb {
  name: string;
  /** Path with trailing slash, e.g. "/steel/" */
  path: string;
}

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE}${c.path}`,
    })),
  };
}
