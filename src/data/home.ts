/**
 * Home page content. `confirmed: false` marks anything the owner hasn't
 * confirmed yet: preview builds show it with a dashed mark, production builds
 * leave it out. Source of every confirmed fact: the owner's flyers and brief
 * (PRODUCT.md; the plan is in the private project record).
 */

import { brands, toolCategories } from "./categories";

/** Standards we hold to, in mono under the hero actions (the MTC is now a credential chip). */
export const standardsLine = ["IS 2062", "IS 808", "IS 4923"];

/** Credential chips under the hero headline (Champak's idea): only what the owner confirms. */
export const credentials = [
  { text: "MTC with every supply", confirmed: true },
  { text: "Cut to size", confirmed: false },
  { text: "Delivery across MP", confirmed: false },
  { text: "ISI-marked mill material", confirmed: false },
];

/**
 * "What are you working on?" (user 2026-12-09: "mix of A and C"). Each job pulls
 * steel and supplies together; every item links to its section page, and the
 * card's ask starts a WhatsApp message with the job named.
 */
export interface JobItem { label: string; href: string }
export const jobs: { name: string; photo: "cut" | "tools" | "reg-beams" | "tools-oils"; job: string; items: JobItem[] }[] = [
  { name: "Fabrication", photo: "cut", job: "a fabrication job", items: [
    { label: "MS plates", href: "/steel/ms-plates/" }, { label: "Beams and channels", href: "/steel/structural-steel/" },
    { label: "Welding electrodes", href: "/tools/welding-consumables/" } ] },
  { name: "Machining", photo: "tools", job: "a machining job", items: [
    { label: "Drill bits and cutters", href: "/tools/cutting-tools/" }, { label: "Coolant and cutting oil", href: "/tools/oils-lubricants/" },
    { label: "Measuring tools", href: "/tools/measuring-tools/" } ] },
  { name: "Maintenance", photo: "tools-oils", job: "machine maintenance", items: [
    { label: "Hydraulic oils", href: "/tools/oils-lubricants/" }, { label: "Gear and slideway oils", href: "/tools/oils-lubricants/" },
    { label: "Grease and rust preventive", href: "/tools/oils-lubricants/" } ] },
  { name: "Construction", photo: "reg-beams", job: "site work", items: [
    { label: "Beams and columns", href: "/steel/structural-steel/" }, { label: "Hollow sections", href: "/steel/hollow-sections/" },
    { label: "Plate, with the MTC", href: "/steel/ms-plates/" } ] },
];

/**
 * The Home builder (ADHD run, 2026-12-07): the buyer says what they need and it
 * becomes a WhatsApp message. Items follow the site's own families; `hint` shows
 * how people write a requirement; `sizes` names the popular-size rows to offer as
 * one-tap chips (those rows are unconfirmed, so production shows none yet).
 */
export interface AskItem {
  id: string;
  label: string;
  hint: string;
  sizes: string[];
}
export const askItems: AskItem[] = [
  { id: "steel", label: "Steel", hint: "16 mm plate, 2500 × 6300, 5 nos", sizes: [] },
  { id: "oils", label: "Oils and grease", hint: "Hydraulic oil VG 68, 2 barrels", sizes: [] },
  { id: "cutting", label: "Cutting tools", hint: "10 mm HSS drill bit, 10 pcs", sizes: [] },
  { id: "welding", label: "Welding", hint: "3.15 mm electrodes, 2 boxes", sizes: [] },
  { id: "measuring", label: "Measuring tools", hint: "300 mm vernier caliper, 2 pcs", sizes: [] },
];
/** "Needed by" is the buyer's request, sent as-is; it promises nothing. */
export const needByOptions = ["Today", "This week", "Flexible"];

/**
 * "Who you're buying from": things a buyer can check, not claims. Rows wait for
 * the owner (confirmed: false) until he supplies them; production leaves them out.
 */
export interface Check {
  label: string;
  value: string;
  confirmed: boolean;
}
export const checks: Check[] = [
  { label: "Mills", value: "SAIL, Jindal Steel, AM/NS India, Nalwa Steel & Power", confirmed: true },
  { label: "GST number", value: "23AAIFF0206D1Z9", confirmed: true },
  { label: "In business since", value: "2021, a partnership firm in Bhopal, supplying across India", confirmed: true },
  // Owner slots (round 4 research): fill the value and set confirmed: true to publish.
  { label: "Sales", value: "+91\u00a078699\u00a003769", confirmed: true },
  { label: "Delivery", value: "Across India", confirmed: true },
  { label: "Sample MTC", value: "How to read one, with a made-up sample", confirmed: true },
  { label: "Find us on", value: "Google, IndiaMART and Instagram", confirmed: true },
];

export interface Proof {
  figure: string;
  label: string;
  confirmed: boolean;
  note?: string;
}
export const proof: Proof[] = [
  { figure: "4", label: "mills: SAIL, Jindal Steel, AM/NS India and Nalwa Steel & Power", confirmed: true },
  { figure: "MTC", label: "the mill test certificate comes with every supply", confirmed: true },
  { figure: "2021", label: "in business since", confirmed: true },
  { figure: "To confirm", label: "where we deliver", confirmed: false, note: "Delivery area" },
];

export interface Chip {
  text: string;
  confirmed: boolean;
}
export interface Counter {
  slot: "steel" | "tools";
  title: string;
  href: string;
  linkText: string;
  line: string;
  chips: Chip[];
}
export const counters: Counter[] = [
  {
    slot: "steel",
    title: "Steel",
    href: "/steel/",
    linkText: "See steel",
    line: "Plates, beams, channels, angles, hollow sections, coils, rails, wire rods and round bars.",
    chips: [
      { text: "IS 2062", confirmed: true },
      { text: "IS 808", confirmed: true },
      { text: "IS 4923", confirmed: true },
      { text: "E250", confirmed: false },
      { text: "E350", confirmed: false },
    ],
  },
  {
    slot: "tools",
    title: "Tools & consumables",
    href: "/tools/",
    linkText: "See tools",
    line: "Cutting tools, measuring tools, welding consumables, and oils and lubricants.",
    // Brands from src/data/brands.json: every tool category, current stock only.
    chips: brands
      .filter((b) => toolCategories().some((c) => c.slug === b.category))
      .map((b) => ({ text: b.name, confirmed: b.confirmed })),
  },
];

export interface SizeRow {
  item: string;
  standard: string;
  grade: string;
  sizes: string;
  confirmed: boolean;
}
/** Sample rows until the owner sends the real list (to-confirm items 1–9). Seven or fewer (Miller). */
export const popularSizes: SizeRow[] = [
  { item: "MS plate", standard: "IS 2062", grade: "E250 BR", sizes: "5–12 mm · 1250 × 2500, 1500 × 6300", confirmed: false },
  { item: "MS plate", standard: "IS 2062", grade: "E250 BR", sizes: "16–40 mm · 2000 × 6300, 2500 × 6300", confirmed: false },
  { item: "HT plate", standard: "IS 2062", grade: "E350 BR", sizes: "10–50 mm · 2500 × 6300", confirmed: false },
  { item: "Beams", standard: "IS 808", grade: "E250", sizes: "ISMB 100–600 · 12 m", confirmed: false },
  { item: "Channels", standard: "IS 808", grade: "E250", sizes: "ISMC 75–400 · 12 m", confirmed: false },
  { item: "Angles", standard: "IS 808", grade: "E250", sizes: "ISA 25 × 25 – 200 × 200 · 6 m", confirmed: false },
  { item: "Hollow sections", standard: "IS 4923", grade: "YSt 310", sizes: "SHS 20 × 20 – 200 × 200 · 6 m", confirmed: false },
];

export interface Reason {
  slot: "godown" | "mtc" | "cut";
  title: string;
  text: string;
  confirmed: boolean;
}
export const reasons: Reason[] = [
  {
    slot: "godown",
    title: "Our own godown",
    text: "Plate and sections are held in our own godown in Bhopal, stacked by size and ready to load.",
    confirmed: true,
  },
  {
    slot: "mtc",
    title: "The certificate comes with the steel",
    text: "Every supply carries its mill test certificate, naming the mill, the standard and the grade.",
    confirmed: true,
  },
  {
    slot: "cut",
    title: "Cut to your size",
    text: "Plates cut to your drawing before they leave the godown, so they arrive ready for the job.",
    confirmed: false,
  },
];

/**
 * MTC questions (owner, 2026-12-08: five short questions, no figures he hasn't
 * given). Every answer uses only facts already confirmed on this page.
 */
export const mtcFaq: { q: string; a: string }[] = [
  {
    q: "What is an MTC?",
    a: "The mill test certificate. The steel mill records the chemistry and strength tests for each heat of steel it rolls, and the certificate travels with that steel.",
  },
  { q: "Do I get an MTC with my steel?", a: "Yes. Every supply comes with its mill test certificate." },
  {
    q: "How do I check the MTC is for my steel?",
    a: "Check that the mill, standard, grade and size on the certificate match your bill and the steel delivered. If anything does not match, tell us before you accept the load.",
  },
  {
    q: "Which standards does the steel meet?",
    a: "Plate to IS 2062; beams, angles and channels to IS 808; hollow sections to IS 4923. The certificate names the standard and grade.",
  },
  { q: "Which mills is the steel from?", a: "SAIL, Jindal Steel, AM/NS India and Nalwa Steel & Power. The mill's name is on the certificate." },
];

/**
 * The five ranges on Home. Steel leads as the first, larger tile; the other four
 * stay clearly visible beside it (user 2026-12-11). Brand names live only on each
 * range's own page.
 */
export const ranges: { name: string; href: string; photo: "steel" | "tools-oils" | "tools" | "tools-welding" | "tools-measuring"; line: string }[] = [
  { name: "Steel", href: "/steel/", photo: "steel", line: "Plates, boiler plates, beams, channels, angles and hollow sections" },
  { name: "Oils and lubricants", href: "/tools/oils-lubricants/", photo: "tools-oils", line: "Hydraulic, gear and slideway oils, coolant, engine oil and grease" },
  { name: "Cutting tools", href: "/tools/cutting-tools/", photo: "tools", line: "HSS drill bits and cutting tools for the lathe and the mill" },
  { name: "Welding", href: "/tools/welding-consumables/", photo: "tools-welding", line: "Welding electrodes, by the box" },
  { name: "Measuring tools", href: "/tools/measuring-tools/", photo: "tools-measuring", line: "Measuring tools for the shop floor" },
];

/** Why buy here: true for every range, not only steel. */
export const whyUs: { title: string; text: string }[] = [
  { title: "One supplier for the whole job", text: "Steel, oils, cutting tools, welding and measuring tools. Send them all in one message." },
  { title: "Steel from named mills", text: "SAIL, Jindal Steel, AM/NS India and Nalwa Steel & Power. The mill’s name is on the certificate." },
  { title: "Proper papers", text: "A GST invoice with every supply. Steel also comes with its mill test certificate." },
];
