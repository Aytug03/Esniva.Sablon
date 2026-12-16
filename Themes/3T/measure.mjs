import lighthouse from "lighthouse";
import desktop from "lighthouse/core/config/desktop-config.js";
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import fs from "node:fs";
const srv = spawn(process.execPath, ["serve.mjs"], {
  env: { ...process.env, PORT: "4464", CONTAINER: "0" },
});
let browser;
try {
  browser = await chromium.launchPersistentContext("", {
    channel: "chrome",
    args: ["--remote-debugging-port=9487"],
  });
  for (const mode of ["mobile", "desktop"]) {
    const { lhr } = await lighthouse(
      "http://127.0.0.1:4464/",
      {
        port: 9487,
        logLevel: "error",
        output: "json",
        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
      },
      mode === "desktop" ? desktop : undefined,
    );
    const report = {
      mode,
      date: lhr.fetchTime,
      scores: Object.fromEntries(
        Object.entries(lhr.categories).map(([k, v]) => [k, v.score * 100]),
      ),
      lcpMs: lhr.audits["largest-contentful-paint"].numericValue,
      cls: lhr.audits["cumulative-layout-shift"].numericValue,
      fail: Object.values(lhr.audits)
        .filter((a) => a.score === 0)
        .map((a) => a.id),
    };
    console.log(report);
    fs.writeFileSync(
      "reports/" + mode + ".json",
      JSON.stringify(report, null, 2),
    );
  }
} finally {
  srv.kill();
  await browser?.close();
}
