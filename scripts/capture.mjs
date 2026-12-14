#!/usr/bin/env node
/**
 * Full-page screenshots for review: node scripts/capture.mjs [baseUrl] [outDir] [paths...]
 * Widths 360, 390, 768, 1280. Scrolls the page first so below-the-fold
 * reveals have played, then shoots from the top with the phone bar hidden in
 * the full-page shot (it is fixed, and would repeat over every screen).
 */
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

const base = process.argv[2] || "http://127.0.0.1:4321";
const out = process.argv[3] || "screenshots/review";
const paths = process.argv.slice(4).length ? process.argv.slice(4) : ["/"];
const widths = [360, 390, 768, 1280];
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
for (const path of paths) {
  for (const width of widths) {
    const phone = width < 768;
    const page = await browser.newPage({
      viewport: { width, height: phone ? 800 : 900 },
      deviceScaleFactor: phone ? 2 : 1,
      isMobile: phone,
      hasTouch: phone,
    });
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(900); // hero wipe
    const name = `${path === "/" ? "home" : path.replace(/\//g, "-").replace(/^-|-$/g, "")}-${width}`;
    await page.screenshot({ path: `${out}/${name}-fold.png` });
    // Play every reveal, then return to the top.
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 500) {
      await page.evaluate((yy) => scrollTo(0, yy), y);
      await page.waitForTimeout(120);
    }
    await page.waitForTimeout(700);
    await page.evaluate(() => scrollTo(0, 0));
    await page.evaluate(() => {
      const bar = document.querySelector(".action-bar");
      if (bar) bar.style.visibility = "hidden";
    });
    await page.screenshot({ path: `${out}/${name}-full.png`, fullPage: true });
    await page.close();
    console.log(`${name}`);
  }
}
await browser.close();
