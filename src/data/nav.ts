/**
 * Site navigation. A page shows in the menu, footer and phone bar only once it
 * is `live`, so no build ever links to a page that doesn't exist yet.
 * Phase 1: Home, Steel hub, MS plates, Contact, About, Privacy, 404.
 */
export interface NavItem {
  label: string;
  path: string;
  live: boolean;
}

export const mainNav: NavItem[] = [
  { label: "Steel", path: "/steel/", live: false },
  { label: "Tools & consumables", path: "/tools/", live: false },
  { label: "About", path: "/about/", live: false },
  { label: "Contact", path: "/contact/", live: false },
];

export const footerNav: NavItem[] = [
  ...mainNav,
  { label: "Privacy", path: "/privacy/", live: false },
];

/** The enquiry form lives on the Contact page. */
export const enquiryPath = "/contact/#enquiry";
export const contactLive = mainNav.find((n) => n.path === "/contact/")?.live ?? false;

export const liveOnly = (items: NavItem[]) => items.filter((i) => i.live);
