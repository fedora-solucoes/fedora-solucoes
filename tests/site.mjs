import { chromium } from "playwright";
import { preview } from "astro";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync("screenshots", { recursive: true });
const server = await preview({ server: { host: "127.0.0.1", port: 4357 } });
const base = "http://127.0.0.1:" + server.port + "/";
const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
try {
  for (const width of [
    1440, 390, 320, 360, 375, 412, 430, 768, 1024, 1366, 1920,
  ]) {
    const page = await browser.newPage({
      viewport: { width, height: width < 700 ? 844 : 900 },
    });
    page.setDefaultTimeout(3500);
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("request", (r) => {
      if (!r.url().startsWith(base) && !r.url().startsWith("data:"))
        errors.push(r.url());
    });
    await page.goto(base + "?motion=off");
    await page.waitForSelector(".enhanced");
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: "screenshots/" + width + ".png" });
    if ([390, 1440, 768].includes(width))
      await page.screenshot({
        path: "screenshots/full-" + width + ".jpg",
        fullPage: true,
      });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    console.log(width, "overflow", overflow);
    assert.equal(overflow, 0);
    assert.deepEqual(
      await page.evaluate(() =>
        [...document.links]
          .filter((a) => a.hash && !document.getElementById(a.hash.slice(1)))
          .map((a) => a.hash),
      ),
      [],
    );
    if (width <= 800) {
      await page.locator(".menu").click();
      await page.keyboard.press("Tab");
      assert.ok(
        await page
          .locator("#links a")
          .first()
          .evaluate((a) => a === document.activeElement),
      );
      await page.keyboard.press("Escape");
      assert.equal(
        await page.locator(".menu").getAttribute("aria-expanded"),
        "false",
      );
      await page.locator(".menu").click();
      await page.locator("#links a").nth(2).click();
      assert.equal(page.url().split("#")[1], "projetos");
    }
    await page.locator(".controls button").last().click();
    assert.equal(
      await page.locator("#forma").getAttribute("src"),
      "/forma-1.webp",
    );
    for (const [selector, count] of [
      [".contact-options a[href*='whatsapp.com/']", 1],
      [".actions a[href*='whatsapp.com/']", 1],
      ["header a[href*='whatsapp.com/']", 2],
    ]) {
      const hrefs = await page
        .locator(selector)
        .evaluateAll((links) => links.map((a) => a.href));
      assert.equal(hrefs.length, count);
      for (const href of hrefs)
        assert.match(
          href,
          /^https:\/\/web\.whatsapp\.com\/send\?phone=\d{12,13}&text=Ol%C3%A1/,
        );
    }
    assert.equal(await page.locator(".contact-options button").count(), 0);
    assert.deepEqual(
      await page
        .locator("a[href^='http']")
        .evaluateAll((links) =>
          links
            .filter((a) => a.target !== "_blank" || a.relList.length !== 2)
            .map((a) => a.href),
        ),
      [],
    );
    await page.locator("#servico-2 summary").click();
    assert.ok(await page.locator("#servico-2 p").isVisible());
    for (const [i, count] of [8, 1, 1, 2, 3, 1].entries()) {
      await page.locator(".filters button").nth(i).click();
      assert.equal(await page.locator("article:visible").count(), count);
    }
    await page.locator(".filters button").first().click();
    for (const button of await page.locator("article>button").all()) {
      await button.focus();
      await page.keyboard.press("Enter");
      await page.waitForSelector("dialog[open]");
      await page.keyboard.press("Escape");
      await page.waitForSelector("dialog[open]", { state: "hidden" });
      assert.ok(await button.evaluate((b) => b === document.activeElement));
    }
    await page.close();
  }
  for (const options of [
    { isMobile: true, hasTouch: true },
    { javaScriptEnabled: false },
  ]) {
    const p = await browser.newPage({
      viewport: { width: 390, height: 844 },
      ...options,
    });
    await p.goto(base + "?motion=off");
    if (options.isMobile) await p.waitForSelector(".enhanced");
    const hrefs = await p
      .locator("a[href^='https://wa.me/']")
      .evaluateAll((links) => links.map((a) => a.href));
    assert.equal(hrefs.length, 4);
    for (const href of hrefs)
      assert.match(href, /^https:\/\/wa\.me\/\d{12,13}\?text=Ol%C3%A1/);
    await p.close();
  }
  for (const mode of ["on", "reduce", "noscript"]) {
    const p = await browser.newPage({
      viewport: { width: 390, height: 844 },
      javaScriptEnabled: mode !== "noscript",
      reducedMotion: mode === "reduce" ? "reduce" : "no-preference",
    });
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(base + "?motion=on");
    await p.waitForTimeout(1200);
    if (mode === "on") {
      const before = await p
        .locator("#forma")
        .evaluate((el) => el.style.transform);
      await p.waitForTimeout(350);
      assert.notEqual(
        await p.locator("#forma").evaluate((el) => el.style.transform),
        before,
      );
    }
    if (mode === "noscript") {
      assert.ok(await p.locator("#links").isVisible());
      assert.ok(await p.locator("article p").first().isVisible());
    } else {
      assert.equal(
        await p
          .locator("html")
          .evaluate((el) => el.classList.contains("still")),
        mode === "reduce",
      );
      if (mode === "on")
        assert.ok(
          await p
            .locator("h1 b")
            .first()
            .evaluate((el) => !!el.style.transform),
        );
    }
    await p.locator("footer summary").click();
    assert.ok(await p.locator("footer details p").isVisible());
    await p.close();
  }
  assert.deepEqual(errors, []);
  console.log("OK");
} finally {
  await browser.close();
  await server.stop();
}
