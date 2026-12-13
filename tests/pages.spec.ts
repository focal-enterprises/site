import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";

// Every page in the sitemap plus the pages kept out of it on purpose.
const PAGES = ["/", "/styleguide/", "/404/"];
const extraFromSitemap = (() => {
  try {
    const xml = readFileSync("dist/sitemap-0.xml", "utf8");
    return [...xml.matchAll(/<loc>https:\/\/www\.focalenterprises\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
  } catch {
    return [];
  }
})();
const ALL = [...new Set([...PAGES, ...extraFromSitemap])];

for (const path of ALL) {
  test(`page ${path}`, async ({ page }, info) => {
    const problems: string[] = [];
    const isNotFound = path === "/404/";
    const url = isNotFound ? "/this-page-does-not-exist/" : path;
    page.on("console", (msg) => {
      // Failed sub-resources are caught below with their URL; this catches the rest (CSP, JS).
      if (msg.type() === "error" && !msg.text().startsWith("Failed to load resource")) {
        problems.push(msg.text());
      }
    });
    page.on("pageerror", (err) => problems.push(err.message));
    page.on("response", (res) => {
      const isDocument = res.request().resourceType() === "document";
      if (res.status() >= 400 && !(isDocument && isNotFound)) {
        problems.push(`${res.status()} ${res.url()}`);
      }
    });

    const response = await page.goto(url);
    expect(response?.status(), "status").toBe(isNotFound ? 404 : 200);
    await page.evaluate(() => document.fonts.ready);

    // Screenshots for the pull request (uploaded as a CI artifact): the first
    // screen as a visitor sees it, bar included, and the whole page. A fixed
    // bar would be painted mid-page in a full-page capture, so it's lifted out
    // of the full-page shot only.
    const name = path === "/" ? "home" : path.replace(/^\/|\/$/g, "").replace(/\//g, "-");
    await page.screenshot({ path: `screenshots/${info.project.name}/${name}-fold.png` });
    // CSSOM changes are allowed under the page's CSP (an injected <style> isn't).
    const setBar = (v: string) =>
      page.evaluate((vis) => {
        const bar = document.querySelector<HTMLElement>(".action-bar");
        if (bar) bar.style.visibility = vis;
      }, v);
    await setBar("hidden");
    await page.screenshot({ path: `screenshots/${info.project.name}/${name}.png`, fullPage: true });
    await setBar("");

    // No console errors, including CSP violations.
    expect(problems, "console errors").toEqual([]);

    // Nothing wider than the screen on a phone.
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, "horizontal overflow (px)").toBeLessThanOrEqual(0);

    // Web font actually used (not just the fallback).
    const plexLoaded = await page.evaluate(() => document.fonts.check('16px "Plex Sans"'));
    expect(plexLoaded, "Plex Sans loaded").toBe(true);

    // Accessibility: WCAG 2.2 AA rules.
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.help}`), "axe violations").toEqual([]);
  });
}

test("phone action bar never covers the end of the page", async ({ page }, info) => {
  test.skip(info.project.name !== "phone", "phone only");
  await page.goto("/styleguide/");
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const bar = await page.locator(".action-bar").boundingBox();
  const lastText = await page.locator("footer .small").boundingBox();
  expect(bar && lastText && lastText.y + lastText.height <= bar.y, "last footer line sits above the bar").toBe(true);
});

test("phone action bar: big, thumb-reachable targets", async ({ page }, info) => {
  test.skip(info.project.name !== "phone", "phone only");
  await page.goto("/");
  const buttons = page.locator(".action-bar a");
  const count = await buttons.count();
  expect(count).toBeGreaterThanOrEqual(2);
  for (let i = 0; i < count; i++) {
    const box = await buttons.nth(i).boundingBox();
    expect(box && box.height, "button height").toBeGreaterThanOrEqual(48);
    expect(box && box.width, "button width").toBeGreaterThanOrEqual(48);
  }
});

test("WhatsApp links name the page they came from", async ({ page }) => {
  await page.goto("/");
  const hrefs = await page.locator('a[href^="https://wa.me/"]').evaluateAll((as) =>
    as.map((a) => (a as HTMLAnchorElement).href),
  );
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) {
    const text = new URL(href).searchParams.get("text") ?? "";
    expect(text).toContain("enquiring from your");
  }
});
