#!/usr/bin/env node
/**
 * Short screen recording of the Home motion on a phone viewport (390×844):
 * hero load, menu open/close, a counter card tap into its page and back,
 * Enquire growing into the panel, and a test-mode form send.
 * node scripts/record-motion.mjs [baseUrl] [outDir]  → <outDir>/home-motion.mp4
 * Needs the Worker running with ENQUIRY_MODE=test, and ffmpeg on the PATH.
 * Frames come from Chrome's screencast (CDP), timed by their own timestamps.
 */
import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";

const base = process.argv[2] || "http://127.0.0.1:4321";
const out = process.argv[3] || "screenshots/review";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const page = await context.newPage();
const tmp = `${out}/frames-tmp`;
rmSync(tmp, { recursive: true, force: true });
mkdirSync(tmp, { recursive: true });
const frames = [];
const cdp = await context.newCDPSession(page);
cdp.on("Page.screencastFrame", async ({ data, metadata, sessionId }) => {
  const file = `${tmp}/f${String(frames.length).padStart(5, "0")}.jpg`;
  writeFileSync(file, Buffer.from(data, "base64"));
  frames.push({ file, t: metadata.timestamp });
  await cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
});
await cdp.send("Page.startScreencast", { format: "jpeg", quality: 85, maxWidth: 780, maxHeight: 1688 });
const pause = (ms) => page.waitForTimeout(ms);
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));

await page.goto(base + "/", { waitUntil: "networkidle" });
await pause(1600); // hero wipe
// Menu: blur crossfade on the icon, popover from 0.95 with the stage behind.
await page.tap(".menu-btn");
await pause(900);
await page.tap(".menu-btn"); // close (light dismiss on the button)
await pause(700);
// Scroll to the counters, tap the Steel card: its photo grows into the Steel page.
await page.evaluate(() => document.querySelector(".counters")?.scrollIntoView({ behavior: "smooth" }));
await pause(1400);
await page.tap(".counter-steel");
await page.waitForURL("**/steel/");
await pause(1400);
await page.goBack();
await pause(1400);
// Enquire (phone bar) grows into the panel along an arc.
await page.tap(".action-bar [data-enquire]");
await pause(1100);
await page.fill("#panel-name", "Test Buyer");
await page.fill("#panel-phone", "9000000000");
await page.tap("#enquiry-panel label.switch"); // squash and stretch on the knob
await pause(500);
await page.tap("#enquiry-panel label.switch");
await page.fill("#panel-need", "10mm plate, E250, 2500x6300, 4 pcs");
await pause(400);
await page.tap("#enquiry-panel .send"); // anticipation, sent tick held 600ms, thank-you
await pause(2200);
await page.tap("#enquiry-panel [data-close]");
await pause(1000);

await cdp.send("Page.stopScreencast").catch(() => {});
await context.close();
await browser.close();
// Concat list with each frame held until the next one arrived (real timing).
const list = frames
  .map((f, i) => `file '${f.file.split("/").pop()}'\nduration ${Math.max(0.001, ((frames[i + 1]?.t ?? f.t + 0.5) - f.t)).toFixed(4)}`)
  .join("\n");
writeFileSync(`${tmp}/list.txt`, list + `\nfile '${frames.at(-1).file.split("/").pop()}'\n`);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", `${tmp}/list.txt`,
  "-vf", "scale=780:-2,fps=30", "-c:v", "libx264", "-preset", "veryfast", "-crf", "24", "-pix_fmt", "yuv420p",
  "-movflags", "+faststart", `${out}/home-motion.mp4`]);
rmSync(tmp, { recursive: true, force: true });
console.log(`saved ${out}/home-motion.mp4 (${frames.length} frames)`);
if (errors.length) console.log("console errors:\n" + errors.join("\n"));
