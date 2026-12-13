/**
 * Product categories: the site is organised by these, not by brand.
 * A category page exists only when `live`; brands are data (src/data/brands.json),
 * never pages, and never in a URL or page title.
 * Specs come only from the owner's figures; `confirmed: false` stays out of production.
 */
import brandData from "./brands.json";

export type Group = "steel" | "tools";
export interface Spec {
  label: string;
  value: string;
  confirmed: boolean;
}
export interface Category {
  slug: string;
  group: Group;
  name: string;
  /** One plain line under the title. */
  line: string;
  /** The search a buyer types (the page is written for it). */
  search: string;
  /** Meta description, 150–160 characters. */
  description: string;
  /** What we hold. Product types stay unconfirmed until the owner lists them. */
  items: { name: string; confirmed: boolean }[];
  specs: Spec[];
  live: boolean;
  /** Held: shown nowhere until it has a current brand. */
  held?: boolean;
}

export interface Brand {
  name: string;
  category: string;
  line: string;
  /** What we stock from them, in the owner's words; empty until he tells us. */
  stock: string;
  logo: boolean;
  confirmed: boolean;
}
export const brands: Brand[] = brandData.brands;

export const categories: Category[] = [
  {
    slug: "cutting-tools",
    group: "tools",
    name: "Cutting tools",
    line: "Cutting tools for machine shops, workshops and fabricators.",
    search: "cutting tools supplier in India",
    description: "Cutting tools from Focal Enterprises, supplied across India, for machine shops, workshops and fabricators. Brands include Addison and Ojasvi. Ask for rates.",
    items: [{ name: "HSS drill bits", confirmed: true }, { name: "Addison PSTD drills", confirmed: true }, { name: "Taps", confirmed: false }, { name: "Milling cutters", confirmed: false }, { name: "Indexable inserts and holders", confirmed: false }],
    specs: [{ label: "Tool types", value: "HSS and carbide", confirmed: false }],
    live: true,
  },
  {
    slug: "measuring-tools",
    group: "tools",
    name: "Measuring tools",
    line: "Measuring tools for the shop floor and the site.",
    search: "measuring tools dealer in India",
    description: "Measuring tools from Focal Enterprises, supplied across India, for the shop floor and the site. Brands we stock include Freemans. Ask us for stock and rates.",
    items: [{ name: "Measuring tapes", confirmed: false }, { name: "Gauges", confirmed: false }],
    specs: [],
    live: true,
  },
  {
    slug: "welding-consumables",
    group: "tools",
    name: "Welding consumables",
    line: "Welding consumables for fabrication and repair work.",
    search: "welding consumables dealer in India",
    description: "Welding consumables from Focal Enterprises, supplied across India, for fabrication and repair work. Brands we stock include Sunmig. Ask us for stock and rates.",
    items: [{ name: "MIG wire", confirmed: false }, { name: "Welding electrodes, by the box", confirmed: true }],
    specs: [{ label: "Classes", value: "ER70S-6, E6013, E7018", confirmed: false }],
    live: true,
  },
  {
    slug: "oils-lubricants",
    group: "tools",
    name: "Oils and lubricants",
    line: "Oils and lubricants for machines, gearboxes and hydraulics.",
    search: "industrial oils and lubricants dealer in India",
    description: "Oils and lubricants from Focal Enterprises, supplied across India, for machines, gearboxes and hydraulics. Brands include Savsol and HP. Ask for rates.",
    items: [{ name: "Hydraulic oils, VG 68 and AW 68", confirmed: true }, { name: "Gear oils, EP 220 and EP 320", confirmed: true }, { name: "Slideway oil 68", confirmed: true }, { name: "Water-mix coolant", confirmed: true }, { name: "Rust preventive (DW 102)", confirmed: true }, { name: "Engine oil 15W-40", confirmed: true }, { name: "Savsol Fluid 7WW", confirmed: true }, { name: "Grease XHD 2", confirmed: true }, { name: "HP gear oil 320, by the barrel", confirmed: true }],
    specs: [{ label: "Brands", value: "Savsol and HP", confirmed: true }, { label: "Packs", value: "Litre packs and barrels", confirmed: true }],
    live: true,
  },
  {
    slug: "adhesives-sealants",
    group: "tools",
    name: "Adhesives and sealants",
    line: "",
    search: "",
    description: "",
    items: [],
    specs: [],
    live: false,
    held: true,
  },
  {
    slug: "tapping-attachments",
    group: "tools",
    name: "Tapping attachments",
    line: "",
    search: "",
    description: "",
    items: [],
    specs: [],
    live: false,
    held: true,
  },
];

/** Steel families (their own pages arrive with the steel pull requests). */
export const steelFamilies = [
  { name: "Plates", detail: "MS plate to IS 2062", href: "/steel/ms-plates/" },
  { name: "Beams and columns", detail: "to IS 808", href: "/steel/structural-steel/" },
  { name: "Angles and channels", detail: "to IS 808", href: "/steel/structural-steel/" },
  { name: "Hollow sections", detail: "square and rectangular, to IS 4923", href: "/steel/hollow-sections/" },
  { name: "Boiler plates", detail: "ASTM A516 Gr 70 and IS 2041", href: "/steel/boiler-plates/" },
  { name: "Coils" },
  { name: "Rails" },
  { name: "Wire rods and round bars" },
];

export const toolCategories = () => categories.filter((c) => c.group === "tools" && !c.held);
export const categoryPath = (c: Category) => `/${c.group}/${c.slug}/`;
export const brandsIn = (slug: string, showUnconfirmed: boolean) =>
  brands.filter((b) => b.category === slug && (b.confirmed || showUnconfirmed));
export const categoryName = (slug: string) =>
  slug === "steel" ? "Steel" : (categories.find((c) => c.slug === slug)?.name ?? slug);
