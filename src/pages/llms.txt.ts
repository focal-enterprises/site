/**
 * /llms.txt: a short, plain summary for AI assistants (owner OK'd, 2026-12-08).
 * Built from the same data files as the pages, confirmed facts only.
 */
import type { APIRoute } from "astro";
import { business, formatAddress, formatPhone } from "../lib/business";
import { brandsIn, toolCategories, categoryPath } from "../data/categories";

export const GET: APIRoute = () => {
  const site = business.url.replace(/\/$/, "");
  const mills = brandsIn("steel", false).map((b) => b.name).join(", ");
  const tools = toolCategories()
    .map((c) => `- [${c.name}](${site}${categoryPath(c)})`)
    .join("\n");
  const body = `# ${business.name}

> Industrial supplier based in Bhopal, Madhya Pradesh, supplying across India: steel, oils and lubricants, cutting tools, welding and measuring tools. MS plate to IS 2062; beams, angles and channels to IS 808; hollow sections to IS 4923; from ${mills}. Every supply comes with its mill test certificate. Rates change daily with the mill price, so they are given on enquiry, never published.

## Steel
- [Steel](${site}/steel/): plates, beams and columns, angles and channels, hollow sections, coils, rails, wire rods and round bars

## Tools and consumables
${tools}

## Contact
- Office: ${formatAddress(business.office)}
- Phone: ${formatPhone(business.phones.primary)}
- WhatsApp: ${formatPhone(business.whatsapp)}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
