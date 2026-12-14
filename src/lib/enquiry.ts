/**
 * Enquiry rules shared by the browser and the Worker (Postel: liberal in what
 * we accept, strict in what we send on).
 */

/** "+91 79999-91327", "079999 91327", "7999991327" → "+917999991327". Landlines keep their STD code. */
export function normalisePhone(input: string): string | null {
  // Devanagari digits (०-९) count too (panel review, break-ui).
  let d = (input || "").replace(/[\u0966-\u096F]/g, (c) => String(c.charCodeAt(0) - 0x0966)).replace(/[^\d+]/g, "");
  if (d.startsWith("+91")) d = d.slice(3);
  else if (d.startsWith("+")) return null; // only Indian numbers
  else if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  if (!/^\d{10}$/.test(d)) return null;
  if (!/^[2-9]/.test(d)) return null;
  return `+91${d}`;
}

/**
 * Sizes written any way ("12mm", "12 mm", "12 MM", "2500x6300") come out the
 * same way in the e-mail ("12 mm", "2500 × 6300"), so sales can scan them.
 */
export function normaliseSizes(text: string): string {
  return (text || "")
    .replace(/(\d)\s*(mm|MM|Mm)\b/g, "$1 mm")
    .replace(/(\d)\s*[xX×*]\s*(\d)/g, "$1 × $2")
    .replace(/[ \t]+/g, " ")
    .trim();
}

/** Routing by intent: sales sees at a glance what the buyer wants. */
export const INTENTS = {
  enquiry: "Stock or size enquiry",
  quote: "Request a quote",
  dispatch: "Delivery or dispatch",
} as const;
export type Intent = keyof typeof INTENTS;

export interface Enquiry {
  intent: Intent;
  name: string;
  phone: string;
  /** Optional ("Prefer e-mail?" path); empty when not given. */
  email: string;
  whatsapp: boolean;
  need: string;
  updates: boolean;
  page: string;
  key: string;
}

export type FieldError = "name" | "phone" | "need" | "email";

/** A plain shape check; the address is only used to reply, never verified. */
export function normaliseEmail(input: string): string | null {
  const e = oneLine(input).toLowerCase().slice(0, 120);
  if (!e) return "";
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) ? e : null;
}

/** Collapses line breaks and runs of spaces: a name or page is one line in the e-mail and its subject. */
export function oneLine(s: string): string {
  return s.replace(/[\r\n\t\u2028\u2029]+/g, " ").replace(/ {2,}/g, " ").trim();
}

export function validate(raw: Record<string, string | undefined>): { enquiry?: Enquiry; errors: FieldError[] } {
  const errors: FieldError[] = [];
  const name = oneLine(raw.name || "").slice(0, 80);
  const phone = normalisePhone(raw.phone || "");
  const need = normaliseSizes((raw.need || "").slice(0, 1500));
  if (name.length < 2) errors.push("name");
  if (!phone) errors.push("phone");
  if (need.length < 2) errors.push("need");
  const email = normaliseEmail(raw.email || "");
  if (email === null) errors.push("email");
  if (errors.length) return { errors };
  return {
    errors,
    enquiry: {
      intent: (raw.intent && raw.intent in INTENTS ? raw.intent : "enquiry") as Intent,
      name,
      phone: phone!,
      email: email!,
      whatsapp: raw.whatsapp === "yes",
      need,
      updates: raw.updates === "yes",
      page: oneLine(raw.page || "").slice(0, 60),
      key: (raw.key || "").slice(0, 64),
    },
  };
}

/** One field per line, the way sales asked for it. */
export function formatEnquiryEmail(e: Enquiry): string {
  return [
    `Type: ${INTENTS[e.intent]}`,
    `Name: ${e.name}`,
    `Phone: ${e.phone}${e.whatsapp ? " (WhatsApp)" : ""}`,
    ...(e.email ? [`E-mail: ${e.email}`] : []),
    `Needs: ${e.need}`,
    `Stock updates: ${e.updates ? "yes" : "no"}`,
    `From page: ${e.page || "unknown"}`,
  ].join("\n");
}
