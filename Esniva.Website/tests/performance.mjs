import lighthouse from "lighthouse";
import desktop from "lighthouse/core/config/desktop-config.js";
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
process.env.PORT = "4394";
await import("../scripts/server.ts");
const result = {};
let browser;
try {
  browser = await chromium.launch({
    channel: "chrome",
    args: [
      "--remote-debugging-port=9426",
      "--remote-debugging-address=127.0.0.1",
    ],
  });
  for (const device of ["desktop", "mobile"]) {
    const cats = ["performance", "accessibility", "best-practices", "seo"];
    const { lhr } = await lighthouse(
      "http://127.0.0.1:4394/",
      {
        port: 9426,
        logLevel: "error",
        output: "json",
        onlyCategories: cats,
      },
      device === "desktop" ? desktop : undefined,
    );
    writeFileSync(
      "validation-results/" + device + ".json.gz",
      gzipSync(JSON.stringify(lhr)),
    );
    result[device] = {
      scores: Object.fromEntries(
        cats.map((c) => [c, lhr.categories[c].score * 100]),
      ),
      lcp: lhr.audits["largest-contentful-paint"].numericValue,
      cls: lhr.audits["cumulative-layout-shift"].numericValue,
      error: lhr.runtimeError,
    };
  }
} catch (e) {
  result.error = String(e);
} finally {
  console.log(result);
  writeFileSync(
    "validation-results/performance.json",
    JSON.stringify(result, null, 2),
  );
  await browser?.close();
  process.exit(result.error ? 1 : 0);
}
