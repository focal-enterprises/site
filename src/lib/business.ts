import data from "../data/business.json";
import { askHrefFor, type AskRequest } from "./ask";
export { askText, type AskRequest } from "./ask";

export interface PostalAddress {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
}

export interface OpeningHours {
  /** schema.org day names, e.g. ["Monday", "Tuesday"] */
  days: string[];
  opens: string; // "10:00"
  closes: string; // "19:00"
}

export interface Business {
  name: string;
  description: string;
  url: string;
  office: PostalAddress;
  godown: PostalAddress | null;
  geo: { latitude: number; longitude: number } | null;
  mapsUrl: string | null;
  phones: { primary: string; secondary: string | null; landline: string | null };
  whatsapp: string;
  email: string;
  /** false until the sales mailbox exists; the address is hidden everywhere until then. */
  emailLive: boolean;
  hours: OpeningHours[] | null;
  foundingYear: number | null;
  serviceArea: string[];
  gstin: string | null;
  legalForm?: string;
  sameAs?: string[];
  salesPhone?: string;
}

export const business = data as unknown as Business;

const NBSP = "\u00A0"; // phone numbers never break across lines

/**
 * Mobile "+917999991327" → "+91 79999 91327".
 * Landline "+917554009873" → "0755 4009873" (Bhopal STD code 0755, as on the flyer).
 * The kind is explicit: Bhopal's 0755 starts with 7, like many mobiles.
 */
export function formatPhone(e164: string, kind: "mobile" | "landline" = "mobile"): string {
  const digits = e164.replace(/^\+91/, "");
  if (!/^\d{10}$/.test(digits)) return e164;
  if (kind === "landline") {
    return [`0${digits.slice(0, 3)}`, digits.slice(3)].join(NBSP);
  }
  return ["+91", digits.slice(0, 5), digits.slice(5)].join(NBSP);
}

export function telHref(e164: string): string {
  return `tel:${e164}`;
}

/**
 * WhatsApp click-to-chat link pre-filled with the page it came from, so sales
 * can see where a chat started. `page` is the visible page name, e.g. "MS plates".
 */
export function whatsappHref(page: string, extra?: string): string {
  const number = business.whatsapp.replace(/^\+/, "");
  const text = [`Hello, I'm enquiring from your ${page} page.`, extra]
    .filter(Boolean)
    .join(" ");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/** Click-to-chat link carrying an `askText` message (src/lib/ask.ts). */
export function askHref(req: AskRequest, page = "Home"): string {
  return askHrefFor(business.whatsapp, req, page);
}

/** A link that lets the visitor pass the address on (to a driver, a partner): WhatsApp's own contact picker. */
export function shareAddressHref(a: PostalAddress, name = business.name): string {
  return `https://wa.me/?text=${encodeURIComponent(`${name}, ${formatAddress(a)}`)}`;
}

export function formatAddress(a: PostalAddress): string {
  return `${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}`;
}
