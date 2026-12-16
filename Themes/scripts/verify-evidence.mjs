import fs from "node:fs/promises";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { ids } from "./qa-utils.mjs";
import sharp from "sharp";
const json = async (file) => JSON.parse(await fs.readFile(file, "utf8"));
const capture = await json("reports/qa-capture.json"),
  regression = await json("reports/qa-regression.json"),
  compat = await json("reports/qa-compat.json"),
  metrics = await json("public/metrics.json"),
  performance = await json("reports/qa-performance.json");
const summary = {
  screens: 0,
  layouts: 0,
  axe: 0,
  violations: 0,
  compatibilityChecks: 0,
  products: 0,
  files: 0,
};
const sha = (b) => createHash("sha256").update(b).digest("hex");
assert.equal(ids.length, 10);
for (const id of ids) {
  const c = capture.themes[id],
    r = regression.themes[id];
  assert.equal(c.status, "PASS");
  assert.equal(r.status, "PASS");
  assert.equal(c.screens.length, 10);
  assert.equal(Object.keys(c.routes).length, 28);
  for (const rec of Object.values(c.routes)) {
    assert.deepEqual(
      [...rec.widths].sort((a, b) => a - b),
      [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560],
    );
    summary.layouts += rec.widths.length;
    for (const result of Object.values(rec.axe)) {
      summary.axe++;
      summary.violations += result.violations.length;
    }
  }
  for (const im of c.screens) {
    const file = await fs.readFile("themes/" + id + "/previews/" + im.file);
    assert.equal(sha(file), im.sha256);
    assert.equal(
      r.screens.find((s) => s.file === im.file).referenceSha256,
      im.sha256,
    );
    const meta = await sharp(file).metadata();
    assert.equal(meta.width, im.width);
    assert.equal(meta.height, im.height);
    if (im.file.endsWith("-home.jpg"))
      assert.equal(
        sha(await fs.readFile("public/previews/" + id + "/" + im.file)),
        im.sha256,
      );
    summary.screens++;
  }
  for (const engine of ["chrome", "msedge", "firefox", "webkit"]) {
    assert.equal(compat.themes[id].browsers[engine].status, "PASS");
    summary.compatibilityChecks++;
  }
  const { mobile, desktop } = performance.themes[id];
  assert.equal(metrics[id].performance, mobile.scores.performance);
  for (const result of [desktop, mobile]) await fs.access(result.file);
}
const assets = await json("docs/assets.json");
for (const asset of assets.media) {
  assert.equal(sha(await fs.readFile(asset.file)), asset.sha256);
  summary.files++;
  if (/\/p\d+\.webp$/.test(asset.file)) summary.products++;
}
assert.equal(summary.screens, 100);
assert.equal(summary.violations, 0);
assert.equal(summary.products, 300);
assert.equal(summary.axe, 330);
assert.equal((await json("reports/special.json")).status, "PASS");
console.log(JSON.stringify({ status: "PASS", ...summary }, null, 2));
