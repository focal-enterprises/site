/** The Home builder's WhatsApp message. Pure: no data imports, so unit tests and the browser script share it. */

export interface AskRequest {
  /** What they need, as the builder names it ("Plates"). */
  item?: string;
  /** Size, grade and quantity in the buyer's own words. */
  details?: string;
  /** "Today", "This week" or empty. A request, never our promise. */
  needBy?: string;
  /** The job they named on a tile ("fabrication"). */
  job?: string;
}

/**
 * The WhatsApp message the Home builder sends. Plain lines a salesperson can
 * answer in one go; it always asks us to confirm, so the site never claims stock.
 */
export function askText({ item, details, needBy, job }: AskRequest, page = "Home"): string {
  const clean = (s?: string) => (s ?? "").replace(/\s+/g, " ").trim();
  const need = [clean(item), clean(details)].filter(Boolean).join(": ");
  return [
    `Hello, I'm enquiring from your ${page} page.`,
    clean(job) && `For ${clean(job)}.`,
    need ? `I need: ${need}` : "I need: ",
    clean(needBy) && `Required by: ${clean(needBy).toLowerCase()}`,
    need && (/tool|oil|lubric|weld|electrod|measur|adhesive|seal|drill|tap|cutter|insert/i.test(need) ? "Please confirm availability and today’s rate." : "Please confirm availability and the MTC."),
  ]
    .filter(Boolean)
    .join("\n");
}

export function askHrefFor(whatsapp: string, req: AskRequest, page = "Home"): string {
  const number = whatsapp.replace(/^\+/, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(askText(req, page))}`;
}
