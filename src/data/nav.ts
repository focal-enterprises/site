/**
 * Site navigation (Hick: four items plus Enquire). An item shows only once it is
 * `live`, so no build links to a page that doesn't exist yet. Until the Contact
 * page ships, "Contact" points at the footer's contact block on the same page.
 */
export interface NavItem {
  label: string;
  path: string;
  live: boolean;
}

export const mainNav: NavItem[] = [
  { label: "Steel", path: "/steel/", live: true },
  { label: "Oils", path: "/tools/oils-lubricants/", live: true },
  { label: "Cutting tools", path: "/tools/cutting-tools/", live: true },
  { label: "Welding", path: "/tools/welding-consumables/", live: true },
  { label: "Measuring", path: "/tools/measuring-tools/", live: true },
  { label: "Contact", path: "/contact/", live: true },
];

export const footerNav: NavItem[] = [
  ...mainNav.filter((n) => n.path.startsWith("/")),
  { label: "All tools", path: "/tools/", live: true },
  { label: "For buyers", path: "/for-buyers/", live: true },
  { label: "About", path: "/about/", live: true },
  { label: "Privacy", path: "/privacy/", live: true },
];

/** Enquire opens the enquiry panel; without JavaScript it goes to the form on Home. */
export const enquiryFallback = "/contact/#contact-form-title";

export const liveOnly = (items: NavItem[]) => items.filter((i) => i.live);
