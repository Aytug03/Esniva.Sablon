import { chromium } from "playwright";
import { strict as assert } from "node:assert";
import { base, ids, writeJSON } from "./qa-utils.mjs";
import axe from "axe-core";
const browser = await chromium.launch({ channel: "chrome" });
const results = {
  browser: browser.version(),
  date: new Date().toISOString(),
  tests: [],
};
const test = async (name, route, fn) => {
  const p = await browser.newPage({
    viewport: { width: 1440, height: 960 },
    reducedMotion: "reduce",
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(5000);
  try {
    await p.goto(base + route, { waitUntil: "networkidle" });
    await fn(p);
    assert.deepEqual(errors, []);
    results.tests.push({ name, status: "PASS" });
  } catch (e) {
    results.tests.push({ name, status: "FAIL", message: e.message });
  } finally {
    await p.close();
  }
};
await test("Showcase", "/", async (p) => {
  const cards = p.locator(".sc-grid article");
  assert.equal(await cards.count(), 10);
  for (const size of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560]) {
    await p.setViewportSize({ width: size, height: 960 });
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
  await p.setViewportSize({ width: 1440, height: 960 });
  await p.screenshot({ path: "reports/showcase.jpg", quality: 92 });
  await p.locator("input[type=search]").fill("voltex");
  assert.equal(await cards.count(), 1);
  await p.locator(".sc-devices button").last().click();
  await cards
    .first()
    .locator("img")
    .evaluate((img) => img.decode());
  assert.match(
    await cards.first().locator("img").getAttribute("src"),
    /mobile-home/,
  );
  await cards.first().locator("img").click();
  await p.locator("dialog[open]").waitFor();
  await p.keyboard.press("Escape");
  await p.addScriptTag({ content: axe.source });
  const issues = await p.evaluate(async () =>
    (await window.axe.run()).violations.map((v) => v.id),
  );
  assert.deepEqual(issues, []);
});
await test("Voltex comparison", "/voltex/products", async (p) => {
  for (let i = 0; i < 2; i++) await p.locator(".compare-btn").nth(i).click();
  await p.locator(".tray").click();
  assert.equal(
    await p.locator("dialog th[scope=col],dialog thead th").count(),
    3,
  );
  await p.locator("dialog .under").first().click();
  assert.equal(await p.locator("dialog thead th").count(), 2);
});
await test("Axiom MOQ, quote, bulk basket", "/axiom/", async (p) => {
  await p.locator(".hero aside button").click();
  const input = p.locator("dialog input").first(),
    min = Number(await input.getAttribute("min"));
  assert.ok(min > 1);
  await input.fill(String(min - 1));
  assert.equal(await input.evaluate((i) => i.validity.rangeUnderflow), true);
  await input.fill(String(min));
  await p.locator(".bulk-tools button").last().click();
  assert.equal(await p.locator("dialog input").count(), 1);
  await p.locator(".bulk-tools button").first().click();
  await p.locator(".bulk-tools button").first().click();
  await p.locator("[data-cart]").click();
  assert.equal(Number(await p.getByTestId("quantity").innerText()), min);
});
await test("Aurel variants, gallery and lookbook", "/aurel/", async (p) => {
  const before = await p.locator(".pitch h1").textContent();
  await p.locator(".pager button").last().click();
  assert.notEqual(await p.locator(".pitch h1").textContent(), before);
  await p.locator(".grid .item-link").first().click();
  await p.locator(".thumbs button").last().click();
  await p.locator(".visual").click();
  await p.locator("dialog[open]").waitFor();
  await p.keyboard.press("Escape");
  const size = p.locator("fieldset button").nth(1);
  const selected = await size.innerText();
  await size.click();
  await p.locator("[data-add]").click();
  await p.locator("[data-cart]").click();
  assert.ok(
    (await p.locator(".fl-item").first().innerText()).includes(selected),
  );
});
await test("Verdant quick add and back navigation", "/verdant/", async (p) => {
  await p.locator(".quick").first().click();
  await p.locator("[data-cart]").click();
  assert.equal(await p.getByTestId("quantity").innerText(), "1");
  await p.goBack();
  await p.locator(".hero").waitFor();
});
for (const id of ids)
  await test(
    id + " English catalogue and search",
    "/" + id + "/products?lang=en",
    async (p) => {
      assert.equal(await p.locator("main h1").textContent(), "All products");
      const q = await p.locator(".grid h3").first().textContent();
      await p.setViewportSize({ width: 375, height: 844 });
      await p.locator(".loupe").click();
      await p.locator("dialog input").fill(q);
      await p.locator("dialog input").press("Enter");
      await p.waitForURL(/search=/);
      assert.ok((await p.locator(".grid h3").count()) >= 1);
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    },
  );
await browser.close();
results.status = results.tests.every((t) => t.status === "PASS")
  ? "PASS"
  : "FAIL";
await writeJSON("reports/special.json", results);
console.log(results);
if (results.status === "FAIL") process.exitCode = 1;
