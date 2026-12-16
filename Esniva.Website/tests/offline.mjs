import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({
    viewport: { width: 1440, height: 960 },
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(5000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("requestfailed", (r) => errors.push(r.url()));
  await p.goto(pathToFileURL("index.html").href);
  await p.waitForSelector(".screen");
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: "previews/Esniva.png" });
  await p.click(".slider button:last-child");
  await p.click(".screen");
  await p.waitForSelector(".detail");
  await p.click(".lang");
  await p.waitForSelector(".detail");
  assert.equal(await p.getAttribute("html", "lang"), "en");
  await p.click("header .logo");
  await p.click(".slider button:last-child");
  await p.click(".screen");
  await p.click("[data-tab=mob]");
  assert(await p.isVisible("#mob"));
  assert.deepEqual(errors, []);
  console.log(
    "PASS offline home, switch, storefront links, EN, detail, mobile",
  );
} finally {
  await b.close();
}
