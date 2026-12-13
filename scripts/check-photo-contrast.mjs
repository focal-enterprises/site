/**
 * Measured text contrast over photos.
 * For every visible text element whose text overlaps a .photo <img>, screenshots the
 * element's box with its text made transparent, then computes WCAG contrast between the
 * computed text colour and the background pixels (10th-percentile ratio = the worst 10%
 * of background pixels are ignored, i.e. the 90th-percentile worst pixel).
 * Needs the preview server running (BASE_URL, default http://127.0.0.1:4321).
 */
import { chromium } from "@playwright/test";
import sharp from "sharp";

const BASE = process.env.BASE_URL ?? "http://127.0.0.1:4321";
const PAGES = ["/", "/steel/", "/tools/", "/tools/cutting-tools/"];
const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 1280, height: 800 },
];
const PERCENTILE = 0.1; // ratio below which 10% of pixels fall

const lin = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

function parseColor(s) {
  const m = s.match(/rgba?\(([^)]+)\)/) ?? s.match(/color\(srgb ([^)]+)\)/);
  if (!m) return null;
  const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  if (s.startsWith("color(")) return { r: p[0] * 255, g: p[1] * 255, b: p[2] * 255, a: p[3] ?? 1 };
  return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 };
}

/** Runs in the page: tag candidate elements and return their info. */
function collect() {
  const photos = [...document.querySelectorAll("img.photo")].map((i) => i.getBoundingClientRect()).filter((r) => r.width > 0 && r.height > 0);
  const out = [];
  let n = 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (walker.nextNode()) {
    const t = walker.currentNode;
    if (!t.textContent.trim()) continue;
    const el = t.parentElement;
    if (!el || seen.has(el) || ["SCRIPT", "STYLE", "NOSCRIPT", "OPTION"].includes(el.tagName)) continue;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    let op = 1;
    for (let e = el; e; e = e.parentElement) {
      const c = getComputedStyle(e);
      if (c.display === "none") op = 0;
      op *= parseFloat(c.opacity);
      if (e.hidden || e.getAttribute("aria-hidden") === "true" && e.classList.contains("visually-hidden")) op = 0;
    }
    if (op < 0.05) continue;
    if (el.closest(".visually-hidden")) continue;
    seen.add(el);
    const rects = [];
    for (const nd of el.childNodes) {
      if (nd.nodeType !== 3 || !nd.textContent.trim()) continue;
      const r = document.createRange();
      r.selectNodeContents(nd);
      for (const q of r.getClientRects()) if (q.width > 1 && q.height > 1) rects.push([q.x + scrollX, q.y + scrollY, q.width, q.height]);
    }
    if (!rects.length) continue;
    const overlaps = rects.some(([x, y, w, h]) => photos.some((p) => x < p.right + scrollX && x + w > p.left + scrollX && y < p.bottom + scrollY && y + h > p.top + scrollY));
    if (!overlaps) continue;
    let fixed = false;
    for (let e = el; e; e = e.parentElement) { const ps = getComputedStyle(e).position; if (ps === "fixed" || ps === "sticky") fixed = true; }
    const id = `pc${n++}`;
    el.setAttribute("data-pc", id);
    out.push({
      id,
      text: el.textContent.trim().replace(/\s+/g, " ").slice(0, 40),
      color: cs.color,
      size: parseFloat(cs.fontSize),
      weight: parseInt(cs.fontWeight, 10) || 400,
      rects,
      fixed,
    });
  }
  return out;
}

// CHROME_PATH locally; Playwright's own Chromium in CI.
const browser = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
const rows = [];
let failures = 0;

for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: vp, reducedMotion: "reduce", deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  for (const path of PAGES) {
    const res = await page.goto(BASE + path, { waitUntil: "load" });
    if (!res || !res.ok()) { rows.push({ path, vp: vp.width, text: `(HTTP ${res?.status()})`, status: "FAIL" }); failures++; continue; }
    // Scroll through to trigger lazy images and reveals.
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += vp.height / 2) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(60); }
    await page.evaluate(() => scrollTo(0, 0));
    await page.evaluate(async () => {
      const imgs = [...document.querySelectorAll("img")];
      imgs.forEach((i) => (i.loading = "eager"));
      await Promise.all(imgs.map((i) => (i.complete && i.naturalWidth ? Promise.resolve() : i.decode().catch(() => {}))));
      await Promise.all(imgs.map((i) => i.decode().catch(() => {})));
      await document.fonts.ready;
    });
    // Optional what-if: PHOTO_OVERRIDE='{"selector":"object-position value"}' (inline style, nothing saved).
    if (process.env.PHOTO_OVERRIDE) await page.evaluate((o) => { for (const [sel, v] of Object.entries(JSON.parse(o))) document.querySelectorAll(sel).forEach((e) => (e.style.objectPosition = v)); }, process.env.PHOTO_OVERRIDE);
    await page.waitForTimeout(1500);
    const cands = await page.evaluate(collect);
    if (!cands.length) { rows.push({ path, vp: vp.width, text: "(no text over photos)", status: "-" }); continue; }

    for (const c of cands) {
      const loc = page.locator(`[data-pc="${c.id}"]`);
      const [x0, y0, w0, h0] = c.rects.reduce((a, r) => [Math.min(a[0], r[0]), Math.min(a[1], r[1]), Math.max(a[2], r[0] + r[2]), Math.max(a[3], r[1] + r[3])], [1e9, 1e9, 0, 0]);
      const box = { x: Math.floor(x0), y: Math.floor(y0), width: Math.ceil(w0 - x0), height: Math.ceil(h0 - y0) };
      await page.evaluate((y) => scrollTo(0, y), c.fixed ? 0 : Math.max(0, box.y - vp.height / 2 + box.height / 2));
      await page.waitForTimeout(150);
      // Skip if something else (e.g. sticky header) covers the element.
      // Something opaque painted over the element (not just a transparent overlay box) means the
      // screenshot would not show the real background.
      const coveredBy = await loc.evaluate((el) => {
        const r = el.getBoundingClientRect();
        const stack = document.elementsFromPoint(Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2)));
        for (const t of stack) {
          if (t === el || el.contains(t) || t.contains(el)) return null;
          const grp = el.closest("a,button,label,form,li");
          if (grp && grp.contains(t)) return null;
          const cs = getComputedStyle(t);
          if (parseFloat(cs.opacity) > 0 && (() => { const m = cs.backgroundColor.match(/rgba?\(([^)]+)\)/); const a = m ? (m[1].split(/[\s,/]+/)[3] ?? 1) : 0; return parseFloat(a) >= 0.9; })()) return t.tagName.toLowerCase() + "." + String(t.className?.baseVal ?? t.className);
        }
        return null;
      });
      const sy = await page.evaluate(() => scrollY);
      const clip = { x: Math.max(0, box.x), y: box.y - sy, width: Math.min(box.width, vp.width - Math.max(0, box.x)), height: box.height };
      if (clip.y < 0 || clip.y + clip.height > vp.height || clip.width < 1) {
        // Element taller than viewport or off-screen: use full-page clip instead.
      }
      const prev = await loc.evaluate((el) => { const p = [el.style.color, el.style.textShadow]; el.style.setProperty("color", "transparent", "important"); el.style.setProperty("text-shadow", "none", "important"); return p; });
      await page.waitForTimeout(60);
      // Viewport screenshot when the element fits (a full-page capture resizes the page and
      // restarts entrance animations, which would sample a half-faded element).
      const fits = clip.y >= 0 && clip.y + clip.height <= vp.height;
      const png = await page.screenshot(fits ? { clip } : { clip: { x: clip.x, y: clip.y + sy, width: clip.width, height: clip.height }, fullPage: true });
      await loc.evaluate((el, p) => { el.style.color = p[0]; el.style.textShadow = p[1]; }, prev);

      const fg = parseColor(c.color);
      const { data, info } = await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
      const ratios = [];
      for (const [rx, ry, rw, rh] of c.rects) {
        const xa = Math.max(0, Math.floor(rx - clip.x)), xb = Math.min(info.width, Math.ceil(rx + rw - clip.x));
        const ya = Math.max(0, Math.floor(ry - box.y)), yb = Math.min(info.height, Math.ceil(ry + rh - box.y));
        for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) {
          const i = (y * info.width + x) * 3;
          const R = data[i], G = data[i + 1], B = data[i + 2];
          const a = fg.a;
          const L = lum(fg.r * a + R * (1 - a), fg.g * a + G * (1 - a), fg.b * a + B * (1 - a));
          ratios.push(ratio(L, lum(R, G, B)));
        }
      }
      if (!ratios.length) continue;
      ratios.sort((a, b) => a - b);
      const got = ratios[Math.floor(ratios.length * PERCENTILE)];
      const large = c.size >= 24 || (c.size >= 18.66 && c.weight >= 700);
      const need = large ? 3 : 4.5;
      const status = coveredBy ? `skip(covered by ${coveredBy})` : got >= need ? "pass" : "FAIL";
      if (status === "FAIL") failures++;
      rows.push({ path, vp: vp.width, text: c.text + (c.fixed ? " [fixed]" : ""), size: `${c.size.toFixed(0)}${large ? "L" : ""}`, got: got.toFixed(2), need, status });
    }
  }
  await ctx.close();
}
await browser.close();

console.log("page".padEnd(22), "vp".padEnd(5), "text".padEnd(42), "px".padEnd(5), "ratio".padEnd(6), "need".padEnd(5), "result");
for (const r of rows)
  console.log(r.path.padEnd(22), String(r.vp).padEnd(5), r.text.padEnd(42), String(r.size ?? "").padEnd(5), String(r.got ?? "").padEnd(6), String(r.need ?? "").padEnd(5), r.status);
const checked = rows.filter((r) => r.got).length;
console.log(`\n${checked} text elements checked, ${failures} failure(s).`);
process.exit(failures ? 1 : 0);
