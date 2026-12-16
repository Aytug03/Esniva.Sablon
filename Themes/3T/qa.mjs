import { chromium } from "playwright";
import fs from "node:fs";
import { pathToFileURL } from "node:url";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import assert from "node:assert/strict";
const srv = spawn(process.execPath, ["serve.mjs"], {
  env: { ...process.env, PORT: "4463", CONTAINER: "0" },
});
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(3500);
  const errors = [],
    report = [];
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 180));
  });
  const base = "http://127.0.0.1:4463/";
  const go = async (hash) => {
    await page.goto(base + "#" + hash);
    await page.waitForTimeout(180);
  };
  const click = (t) => page.getByText(t, { exact: true }).first().click();
  for (const width of [390, 1440, 360, 430, 768, 1024, 1280, 1920, 2560]) {
    await page.setViewportSize({ width, height: width <= 430 ? 844 : 960 });
    await page.goto(base);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: "reports/home-" + width + ".jpg",
      quality: 85,
    });
    const r = {
      width,
      loadMs: await page.evaluate(
        () => performance.getEntriesByType("navigation")[0].loadEventEnd,
      ),
    };
    for (const path of [
      "ana",
      "katalog",
      "urun/3t-001-kupe",
      "bayi",
      "yonetim",
    ]) {
      await go(path);
      r[path] = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      if (width === 390 || width === 1440)
        await page.screenshot({ path: "reports/" + path + width + ".jpg" });
    }
    console.log(r);
    report.push(r);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await go("ana");
  await page.route("**/axe.js", (route) =>
    route.fulfill({
      path: createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
      contentType: "application/javascript",
    }),
  );
  await page.addScriptTag({ url: base + "axe.js" });
  const axe = await page.evaluate(async () =>
    (await window.axe.run()).violations.map((v) => [
      v.id,
      v.nodes.length,
      v.nodes[0].target,
    ]),
  );
  console.log(axe);
  fs.writeFileSync(
    "reports/browser.json",
    JSON.stringify({ report, axe, errors }, null, 2),
  );
  await click("Koleksiyonu keşfet");
  await click("Filtrele ve sırala");
  await page.getByLabel("Kategori", { exact: true }).selectOption("0");
  await click("Lina Halka Küpe");
  await page.locator(".buy button").click();
  await click("Siparişi kontrol et");
  await page.getByLabel("Teslimat adresi", { exact: true }).fill("Örnek sokak");
  await page.locator("main input[type=checkbox]").check();
  await click("Demo siparişi oluştur");
  await page.getByText("Demo kaydı D-51").waitFor();
  await go("yonetim");
  await page.getByText(/D-51 ·/).waitFor();
  await go("bayi");
  await click("Demo bayi hesabına geç");
  await click("Toplu sepete ekle");
  await page.locator("dialog").getByText(/89,90/).waitFor();
  await page.keyboard.press("Escape");
  await page.goto(pathToFileURL("dist/index.html").href);
  await click("Koleksiyonu keşfet");
  await page.locator("article").first().waitFor();
  assert.deepEqual(errors, []);
  assert.ok(
    report.every((r) =>
      Object.entries(r)
        .slice(2)
        .every(([, v]) => v === 0),
    ),
  );
  console.log("PASS");
} finally {
  await browser.close();
  srv.kill();
}
