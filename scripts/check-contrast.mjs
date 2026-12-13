// Fails the build if any text/background pair used on the site drops below WCAG AA.
// Reads the colour values straight from src/styles/tokens.css.
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/styles/tokens.css", import.meta.url), "utf8");
const tokens = Object.fromEntries(
  [...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})\b/gi)].map((m) => [m[1], m[2]]),
);

// [text, background, minimum ratio, where it's used]
const pairs = [
  ["graphite", "white", 7, "body text and headings on white (AAA)"],
  ["graphite", "steel-100", 7, "text on a pressed secondary button (AAA)"],
  ["steel-600", "white", 4.5, "muted text on white (AA; AAA for large)"],
  ["steel-600", "steel-100", 4.5, "muted text on steel-100 (AA)"],
  ["ink", "white", 7, "headings and text on the white bands (AAA)"],
  ["graphite", "bone", 7, "text and rules on bone, the main light ground (AAA)"],
  ["graphite", "paper", 7, "text on the quiet ground and range cards (AAA)"],
  ["steel-600", "paper", 4.5, "muted text on paper: range lines, phone labels (AA)"],
  ["graphite", "bone", 3, "focus ring on bone (non-text)"],
  ["white", "graphite", 7, "text on graphite (AAA)"],
  ["steel-100", "graphite", 7, "body text on graphite (AAA)"],
  ["steel-400", "graphite", 4.5, "muted text on graphite (AA; AAA for large)"],
  ["steel-400", "graphite-raised", 4.5, "muted text on raised graphite (AA)"],
  ["white", "graphite-raised", 7, "menu text on raised graphite (AAA)"],
  ["graphite", "orange", 7, "button labels and text on the orange wall (AAA)"],
  ["graphite", "orange-press", 4.5, "pressed primary button label (AA)"],
  ["orange", "graphite", 3, "focus ring on graphite (non-text)"],
  ["graphite", "white", 3, "focus ring on white (non-text)"],
  ["steel-400", "white", 1.3, "rules on white (decorative)"],
  ["steel-600", "graphite", 1.3, "rules on graphite (decorative)"],
  ["ink", "bone", 7, "register text on bone (AAA)"],
  ["ink", "paper", 7, "register rows on paper (AAA)"],
  ["oxblood", "bone", 4.5, "register rules, stamp and small labels on bone (AA)"],
  ["oxblood", "paper", 4.5, "stamp text on paper rows (AA)"],
  ["steel-600", "bone", 4.5, "muted text on bone (AA)"],
  ["brass", "graphite", 4.5, "brass figures and marks on night (AA)"],
  ["brass", "navy", 4.5, "brass figures on the gauge section (AA)"],
  ["white", "navy", 7, "text on the gauge section (AAA)"],
  ["steel-400", "navy", 4.5, "muted text on the gauge section (AA)"],
];
// Never used, and kept out by DESIGN.md: white on orange (2.5:1), steel-400 text on white (2.9:1).

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

let failed = false;
for (const [fg, bg, min, use] of pairs) {
  if (!tokens[fg] || !tokens[bg]) {
    console.error(`missing token: ${!tokens[fg] ? fg : bg}`);
    failed = true;
    continue;
  }
  const r = ratio(tokens[fg], tokens[bg]);
  const ok = r >= min;
  if (!ok) failed = true;
  console.log(`${ok ? "ok  " : "FAIL"} ${r.toFixed(2).padStart(5)}:1  ${fg} on ${bg}  (${use}, needs ${min})`);
}
process.exit(failed ? 1 : 0);
