# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** fabricators, engineering workshops, contractors, small manufacturers and traders in and around Bhopal, Madhya Pradesh. They buy steel by size, grade and quantity (tonnes or pieces), mostly from a phone, and prefer to call or WhatsApp rather than fill in forms.
- **Secondary:** machine shops and CNC job shops buying cutting tools, inserts, tapping attachments, welding consumables, oils and sealants. A different buyer from the plate buyer, often the same workshop.
- **Situation:** on a shop floor or a site, comparing stockists, needing a specific size and grade today or this week, often on a low-cost Android phone on 4G.

## Product Purpose

The website for Focal Enterprises, a B2B steel stockist and industrial supplier with its own godown in Bhopal. It exists to turn a buyer's search ("10 mm MS plate dealer in Bhopal") into a call, a WhatsApp chat or an enquiry with size, grade and quantity. Success is enquiries the sales team can quote from, not page views. There is no online selling and no prices on the site.

## Positioning

A local stockist that holds plate and structural steel from India's major mills in its own godown, supplies mill test certificates with the material, and also stocks the machine-shop tooling, welding consumables and oils the same buyers need. One supplier for the steel and for the workshop.

## Operating Context

- How a sale works: the buyer asks for size, grade and quantity; the business quotes by phone, WhatsApp or e-mail.
- Enquiries from the site arrive as one plain-text e-mail at `sales@focalenterprises.com`, which ERPNext reads to create a Lead. The website never calls ERPNext.
- Buyers think in standards and grades (IS 2062 E250 BR, ISMB 200, EN8), thicknesses in mm and weights in kg or tonnes.
- Mill test certificates (TCs / MTCs) travel with the material.

## Capabilities and Constraints

- Product families (owner's flyers): plates, coils, hollow sections, rails, angles and channels, beams and columns, wire rods, round bars; measuring gauges, HSS cutting tools, indexable cutting tools, tapping attachments and adaptors, industrial and automotive oils, welding consumables, welding safety items, adhesives and sealants.
- Mills named by the owner: Jindal Steel (formerly Jindal Steel & Power), SAIL, AM/NS India, Nalwa Steel & Power, and "Uttam" (which company is open). Brands: Bilz, SEECO, Sandvik Coromant, Addison, D&H Sécheron, Savsol, Pinnacle Tools & Gauges, Anabond, Freemans.
- Anything found by research and not confirmed by the owner is never shown as stocked (32 items open in the plan).
- Brand logos only where the business is a confirmed authorised dealer; until then brand and mill names appear as text.
- Language: plain Indian English.
- Static site (Astro 7) on Cloudflare; fast on a cheap phone on 4G is a hard requirement.
- Open: godown address, opening hours, year started, service area, GSTIN, sales mailbox provider (until it exists the e-mail address is not shown).

## Brand Commitments

- Name: Focal Enterprises.
- Logo: a black disc with a white ring and an "fe" monogram (`public/logo.svg`, traced from `docs/brand/logo-source.png`). Small-size version without the ring for favicons and app icons.
- Flyer colour: a strong orange used for the business name. The site uses it as its accent.
- Owner's direction for the site (binding): "steel you can feel"; serious steel stockist, not a startup and not a document; real photography as the hero; a display face with character for headlines; a big jump between headline and body size; at least one dark graphite section; orange used boldly in a few places; stock-register details (ruled lines, a visible grid, mono chips for grades and thicknesses, spec-sheet cards, a text strip of mills and brands).
- Body text in IBM Plex Sans (or similar); sizes and grades in IBM Plex Mono (owner's choice).

## Evidence on Hand

- Owner's two flyers (product families, mill and brand logos, contact details).
- The logo (`docs/brand/logo-source.png`).
- No real photographs yet. The flyer photos are stock images and may not be used on the live site. Photo slots are marked placeholders at their final size and crop until the owner's photos arrive.
- No testimonials, customer names, figures, years in trade or delivery claims yet. None may be invented; proof slots stay visibly marked as placeholders.

## Product Principles

1. Specific beats impressive: sizes, grades, standards and mills, set out so a buyer can check them in seconds.
2. One tap to a person: Call and WhatsApp are always within reach; the form is the third way, not the only way.
3. Nothing claimed that the owner hasn't confirmed.
4. Fast on the worst phone in the workshop.

## Accessibility & Inclusion

WCAG 2.2 AA. Large tap targets (48 px), readable in daylight on a cheap screen, works without JavaScript, respects reduced motion.
