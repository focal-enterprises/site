// Reads every built page in dist/ and fails on the SEO checklist basics:
// one <h1>, title ≤ 60 chars, description 150–160 chars, unique titles and
// descriptions, a canonical that matches the page's own URL, alt on every image,
// and noindex only on pages that are allowed to carry it.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const SITE = "https://www.focalenterprises.com";
const DIST = new URL("../dist/", import.meta.url).pathname;
// Pages allowed to be noindex. Home must be indexable from the Home PR on.
const NOINDEX_ALLOWED = new Set(["/styleguide/", "/404/", "/enquiry-sent/", "/enquiry-not-sent/", "/search/"]);
// Category pages stay noindex until the owner confirms what each holds.
const NOINDEX_PREFIX = ["/tools/"];

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });

const pathOf = (file) => {
  const rel = relative(DIST, file).split(sep).join("/");
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) return `/${rel.slice(0, -"index.html".length)}`;
  return `/${rel.replace(/\.html$/, "")}/`; // 404.html → /404/
};

const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
const decode = (s = "") =>
  s.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

const problems = [];
const seenTitles = new Map();
const seenDescs = new Map();

for (const file of walk(DIST)) {
  const html = readFileSync(file, "utf8");
  const path = pathOf(file);
  const fail = (msg) => problems.push(`${path}: ${msg}`);

  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1]);
  const desc = decode(attr(html.match(/<meta name="description"[^>]*>/)?.[0] ?? "", "content"));
  const canonical = attr(html.match(/<link rel="canonical"[^>]*>/)?.[0] ?? "", "href");
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;

  if (!title) fail("missing <title>");
  else if (title.length > 60) fail(`title is ${title.length} chars (max 60)`);
  if (!desc) fail("missing meta description");
  else if (desc.length < 150 || desc.length > 160) fail(`description is ${desc.length} chars (want 150–160)`);
  if (h1s !== 1) fail(`${h1s} <h1> elements (want exactly 1)`);
  if (noindex && !NOINDEX_ALLOWED.has(path) && !NOINDEX_PREFIX.some((p) => path.startsWith(p))) fail("unexpected noindex");
  if (path !== "/404/" && canonical !== `${SITE}${path}`) fail(`canonical ${canonical} ≠ ${SITE}${path}`);

  for (const img of html.match(/<img\b[^>]*>/g) ?? []) {
    if (!/\balt(="|[\s>])/.test(img)) fail(`image without alt: ${img.slice(0, 80)}`);
    if (!/\bwidth="/.test(img) || !/\bheight="/.test(img)) fail(`image without width/height: ${img.slice(0, 80)}`);
  }

  if (!noindex) {
    if (title && seenTitles.has(title)) fail(`title duplicates ${seenTitles.get(title)}`);
    if (desc && seenDescs.has(desc)) fail(`description duplicates ${seenDescs.get(desc)}`);
    seenTitles.set(title, path);
    seenDescs.set(desc, path);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("SEO basics: all pages pass");
