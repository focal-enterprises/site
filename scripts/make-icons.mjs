// Renders the PNG icons and favicon.ico from public/favicon.svg, the small-size
// version of the logo (disc and letters, no ring; the ring's hairlines vanish
// below ~48 px). The full logo is public/logo.svg.
// Run after changing either SVG: node scripts/make-icons.mjs
import sharp from "sharp";
import { readFileSync, writeFileSync } from "node:fs";

const svg = readFileSync(new URL("../public/favicon.svg", import.meta.url));
const out = (name) => new URL(`../public/${name}`, import.meta.url).pathname;

// [file, size, padding, background]. Maskable icons get a full-bleed black
// background so any mask shape (circle, squircle) still shows the logo whole.
for (const [name, size, pad, background] of [
  ["apple-touch-icon.png", 180, 14, "#f7f5f1"],
  ["icon-192.png", 192, 0, { r: 0, g: 0, b: 0, alpha: 0 }],
  ["icon-512.png", 512, 0, { r: 0, g: 0, b: 0, alpha: 0 }],
  ["icon-maskable-512.png", 512, 52, "#000000"],
]) {
  const inner = size - pad * 2;
  const icon = await sharp(svg, { density: 72 }).resize(inner, inner).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: icon, top: pad, left: pad }])
    .png({ compressionLevel: 9 })
    .toFile(out(name));
}

// favicon.ico: a single 32×32 PNG wrapped in an ICO header (supported everywhere).
const png32 = await sharp(svg, { density: 72 }).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // count
header.writeUInt8(32, 6); // width
header.writeUInt8(32, 7); // height
header.writeUInt8(0, 8); // palette
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // planes
header.writeUInt16LE(32, 12); // bpp
header.writeUInt32LE(png32.length, 14); // size
header.writeUInt32LE(22, 18); // offset
writeFileSync(out("favicon.ico"), Buffer.concat([header, png32]));
console.log("icons written");
