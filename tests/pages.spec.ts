import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";

// Every page in the sitemap plus the pages kept out of it on purpose.
const PAGES = ["/", "/steel/", "/tools/", "/enquiry-sent/", "/enquiry-not-sent/", "/404/"];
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
    // Play below-the-fold reveals so screenshots and axe see final colours.
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      scrollTo(0, 0);
    });
    await page.waitForTimeout(700);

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
    const plexLoaded = await page.evaluate(() => document.fonts.check('16px "Manrope"'));
    expect(plexLoaded, "Manrope loaded").toBe(true);

    // Accessibility: WCAG 2.2 AA rules, on the settled page (entrance animations
    // finished, so contrast is measured on the final colours, not a mid-fade frame).
    await page.evaluate(() => document.getAnimations().forEach((a) => a.finish()));
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.help} [${v.nodes.map((n) => n.target.join(" ")).join(" | ")}]`), "axe violations").toEqual([]);
  });
}

test("phone action bar never covers the end of the page", async ({ page }, info) => {
  test.skip(info.project.name !== "phone", "phone only");
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const bar = await page.locator(".action-bar").boundingBox();
  const lastText = await page.locator("footer .small").last().boundingBox();
  expect(bar && lastText && lastText.y + lastText.height <= bar.y, "last footer line sits above the bar").toBe(true);
});

test("phone action bar: big, thumb-reachable targets", async ({ page }, info) => {
  test.skip(info.project.name !== "phone", "phone only");
  await page.goto("/");
  const buttons = page.locator(".action-bar a");
  const count = await buttons.count();
  expect(count, "WhatsApp, Call, Enquire").toBe(3);
  for (let i = 0; i < count; i++) {
    const box = await buttons.nth(i).boundingBox();
    expect(box && box.height, "button height").toBeGreaterThanOrEqual(48);
    expect(box && box.width, "button width").toBeGreaterThanOrEqual(48);
  }
});

test("WhatsApp links name the page they came from", async ({ page }) => {
  await page.goto("/");
  // Chats with Focal (its number in the link); "Send to your driver" goes to the visitor's own contacts.
  const hrefs = await page.locator('a[href^="https://wa.me/91"]').evaluateAll((as) =>
    as.map((a) => (a as HTMLAnchorElement).href),
  );
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) {
    const text = new URL(href).searchParams.get("text") ?? "";
    expect(text).toContain("enquiring from your");
  }
});

test("hit slop: small links and buttons are bigger to tap than they look", async ({ page }) => {
  await page.goto("/");
  const slop = await page.evaluate(() => {
    const el = document.querySelector<HTMLElement>(".site-footer .phones a")!;
    const after = getComputedStyle(el, "::after");
    return { inset: after.inset, position: after.position };
  });
  expect(slop.position).toBe("absolute");
  expect(slop.inset).toBe("-8px");
});

test("menu opens as a popover from its button and closes again", async ({ page }, info) => {
  test.skip(info.project.name !== "phone", "phone menu");
  await page.goto("/");
  await page.locator(".menu-btn").click();
  await expect(page.locator("#site-menu")).toBeVisible();
  const open = await page.evaluate(() => document.querySelector("#site-menu")!.matches(":popover-open"));
  expect(open).toBe(true);
  await page.keyboard.press("Escape");
  await expect(page.locator("#site-menu")).toBeHidden();
});

test("Enquire opens the panel; a test-mode send shows the thank-you", async ({ page }, info) => {
  await page.goto("/");
  // Unslop pass: heroes carry WhatsApp and Call only; Enquire lives in the header and the phone bar.
  const phone = info.project.name === "phone";
  if (phone) {
    // The bar steps aside while the hero's own contact row is on screen (review 2026-12-12)...
    await expect(page.locator(".action-bar [data-enquire]")).toBeHidden();
    // ...and comes back once it is scrolled away.
    await expect(async () => {
      await page.mouse.wheel(0, 400);
      await expect(page.locator(".action-bar [data-enquire]")).toBeVisible({ timeout: 400 });
    }).toPass({ timeout: 15_000 });
  }
  await page.locator(phone ? ".action-bar [data-enquire]" : ".site-header [data-enquire]:visible").click();
  const panel = page.locator("#enquiry-panel");
  await expect(panel).toBeVisible();
  await panel.locator("button.send").click();
  await expect(panel.locator("#panel-name")).toHaveAttribute("aria-invalid", "true");
  await panel.locator("#panel-name").fill("Test Buyer");
  await panel.locator("#panel-phone").fill("+91 90000 00000");
  await panel.locator("#panel-need").fill("12mm plate, 2500x6300, 2 pcs");
  await panel.locator("button.send").click();
  await expect(panel.locator("[data-thanks]")).toBeVisible({ timeout: 5000 });
});

test("a failed send resets Turnstile, so the retry carries a fresh token and goes through", async ({ page }, info) => {
  test.skip(info.project.name === "phone", "same code on every width");
  const tokens: string[] = [];
  let fail = true;
  await page.route("**/api/enquiry", async (route) => {
    tokens.push(new URLSearchParams(route.request().postData() ?? "").get("cf-turnstile-response") ?? "");
    const status = fail ? 502 : 200;
    await route.fulfill({ status, contentType: "application/json", body: JSON.stringify({ ok: !fail }) });
  });
  await page.goto("/");
  await page.locator(".site-header [data-enquire]:visible").click();
  const panel = page.locator("#enquiry-panel");
  await expect(panel).toBeVisible();
  // The dialog opens on its first field.
  await expect(panel.locator('input[name="intent"]').first()).toBeFocused();
  // Count resets once Turnstile's explicit-render script has arrived.
  await page.waitForFunction(() => "turnstile" in window);
  await page.evaluate(() => {
    const t = (window as unknown as { turnstile: { reset: (id: string) => void } }).turnstile;
    const reset = t.reset.bind(t);
    (window as unknown as { resets: number }).resets = 0;
    t.reset = (id: string) => {
      (window as unknown as { resets: number }).resets++;
      reset(id);
    };
  });
  await panel.locator("#panel-name").fill("Test Buyer");
  await panel.locator("#panel-phone").fill("+91 90000 00000");
  await panel.locator("#panel-need").fill("12mm plate, 2500x6300, 2 pcs");
  await panel.locator("button.send").click();
  await expect(panel.locator("[data-failed]")).toBeVisible({ timeout: 15_000 });
  fail = false;
  await panel.locator("button.send").click();
  await expect(panel.locator("[data-thanks]")).toBeVisible({ timeout: 15_000 });
  expect(tokens).toHaveLength(2);
  expect(tokens.every(Boolean), "both sends carry a Turnstile token").toBe(true);
  expect(await page.evaluate(() => (window as unknown as { resets: number }).resets)).toBeGreaterThanOrEqual(2);
});

test("nothing moves on load or on scroll, with or without reduced motion", async ({ browser }) => {
  // User rule (reply 8, review 2026-12-12): motion only as feedback to a tap.
  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    const ctx = await browser.newContext({ reducedMotion });
    const page = await ctx.newPage();
    for (const path of ["/", "/tools/", "/steel/ms-plates/"]) {
      await page.goto(path);
      const running = await page.evaluate(async () => {
        const seen = new Set<string>();
        // The phone bar and desktop float fade aside near inline contact rows (150 ms opacity): allowed.
        const note = () =>
          document.getAnimations().forEach((a) => {
            const el = (a.effect as KeyframeEffect | null)?.target as Element | null;
            if (el?.closest(".action-bar, .wa-float")) return;
            seen.add(`${el?.tagName.toLowerCase()}.${el?.className}: ${(a as CSSAnimation).animationName ?? (a as CSSTransition).transitionProperty}`);
          });
        note();
        for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 2) {
          scrollTo(0, y);
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          note();
        }
        return [...seen];
      });
      expect(running, `${path} (${reducedMotion}): no animations`).toEqual([]);
    }
    await ctx.close();
  }
});

test("Home builder: picks, details and needed-by become one WhatsApp message; an empty send asks first", async ({ page }, info) => {
  await page.goto("/");
  // Unslop pass: the builder is its own band below the hero; the hero button jumps to it.
  await page.locator(".hx-wa").click();
  await expect(page.locator("#ask")).toBeInViewport();
  await page.evaluate(() => {
    (window as unknown as { opened: string[] }).opened = [];
    window.open = ((url: string) => {
      (window as unknown as { opened: string[] }).opened.push(url);
      return {} as Window;
    }) as typeof window.open;
  });
  const send = page.getByRole("button", { name: "Send on WhatsApp" });
  await send.click();
  await expect(page.locator("[data-ask-error]")).toBeVisible();
  await expect(page.locator("#ask-details")).toHaveAttribute("aria-invalid", "true");

  const plates = page.locator(".ask-items input[value='Steel']");
  await plates.check();
  await plates.click(); // tap again: un-picked
  await expect(plates).not.toBeChecked();
  await plates.check();
  await page.locator("#ask-details").fill("16 mm, 2500 × 6300, 5 plates");
  await page.locator(".ask-needby input[value='Today']").check();
  await send.click();
  const opened = await page.evaluate(() => (window as unknown as { opened: string[] }).opened);
  expect(opened).toHaveLength(1);
  const text = new URL(opened[0]).searchParams.get("text") ?? "";
  expect(text).toContain("I need: Steel: 16 mm, 2500 × 6300, 5 plates");
  expect(text).toContain("Required by: today");
  expect(text).toContain("Please confirm availability and the MTC.");
  expect(opened[0]).toMatch(/^https:\/\/wa\.me\/917999991327\?text=/);
});
