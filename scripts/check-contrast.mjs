// Fails the build if any text/background pair used on the site drops below WCAG AA.
// Reads the colour values straight from src/styles/tokens.css.
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/styles/tokens.css", import.meta.url), "utf8");
const tokens = Object.fromEntries(
  [...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})\b/gi)].map((m) => [m[1], m[2]]),
);

// [text, background, minimum ratio, where it's used]
const pairs = [
  ["ink", "paper", 4.5, "body text"],
  ["ink-muted", "paper", 4.5, "secondary text"],
  ["ink", "panel", 4.5, "text on panels, footer"],
  ["ink-muted", "panel", 4.5, "secondary text on panels"],
  ["ink", "panel-strong", 4.5, "text on strong panels"],
  ["ink", "accent", 4.5, "primary button label"],
  ["ink", "accent-strong", 4.5, "primary button label, hover"],
  ["accent-text", "paper", 4.5, "orange text on paper"],
  ["paper", "ink", 4.5, "skip link"],
  ["focus", "paper", 3, "focus ring (non-text)"],
  ["rule", "paper", 1.3, "hairlines (decorative, informational only)"],
];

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
