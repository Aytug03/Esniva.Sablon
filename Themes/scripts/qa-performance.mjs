import lighthouse from "lighthouse";
import desktop from "lighthouse/core/config/desktop-config.js";
import { launch } from "chrome-launcher";
import { gzipSync } from "node:zlib";
import { mkdir, writeFile } from "node:fs/promises";
import { base, ids, subset, save, summary, writeJSON } from "./qa-utils.mjs";

const report = summary("performance");
const categories = ["performance", "accessibility", "best-practices", "seo"];
report.targets = { categoryMinimum: 95, lcpMaxMs: 2500, clsMax: 0.1 };
report.field = {
  status: "NOT_RUN",
  reason: "No production real-user monitoring. TBT is not INP.",
};
const raw =
  "reports/qa-lhr" +
  (subset ? "-subset" : "") +
  "/" +
  report.date.replace(/\D/g, "");
await mkdir(raw, { recursive: true });
const showcase = {};
let browser;
try {
  browser = await launch({
    chromePath:
      process.env.CHROME_PATH ??
      "C:/Program Files/Google/Chrome/Application/chrome.exe",
    chromeFlags: ["--headless=new", "--no-first-run", "--disable-extensions"],
    logLevel: "error",
  });
  for (const id of ids) {
    const theme = (report.themes[id] = {});
    for (const mode of ["mobile", "desktop"]) {
      const url = `${base}/${id}/`;
      try {
        const { lhr } = await lighthouse(
          url,
          {
            port: browser.port,
            logLevel: "error",
            output: "json",
            onlyCategories: categories,
          },
          mode === "desktop" ? desktop : undefined,
        );
        const file = `${raw}/${id}-${mode}.json.gz`;
        await writeFile(file, gzipSync(JSON.stringify(lhr)));
        if (lhr.runtimeError) throw Error(lhr.runtimeError.message);
        if (
          lhr.configSettings.formFactor !== mode ||
          new URL(lhr.finalDisplayedUrl).pathname.replace(/\/$/, "") !==
            "/" + id
        )
          throw Error("Unexpected device or URL");
        const scores = Object.fromEntries(
          categories.map((key) => {
            const score = lhr.categories[key].score;
            if (!Number.isFinite(score))
              throw Error("Missing " + key + " score");
            return [key, Math.round(score * 100)];
          }),
        );
        const metric = (name) => {
          const audit = lhr.audits[name];
          if (!Number.isFinite(audit?.numericValue))
            throw Error(audit?.errorMessage ?? "Missing " + name);
          return audit.numericValue;
        };
        const metrics = {
          lcp: metric("largest-contentful-paint"),
          cls: metric("cumulative-layout-shift"),
          tbt: metric("total-blocking-time"),
          fcp: metric("first-contentful-paint"),
          speedIndex: metric("speed-index"),
        };
        const misses = Object.entries(scores)
          .filter(([, v]) => v < report.targets.categoryMinimum)
          .map(([k]) => k);
        if (metrics.lcp > report.targets.lcpMaxMs) misses.push("lcp");
        if (metrics.cls > report.targets.clsMax) misses.push("cls");
        const findings = Object.fromEntries(
          categories.map((k) => [
            k,
            lhr.categories[k].auditRefs
              .filter(
                (ref) =>
                  ref.weight > 0 &&
                  lhr.audits[ref.id].score != null &&
                  lhr.audits[ref.id].score < 1,
              )
              .map((ref) => ref.id),
          ]),
        );
        theme[mode] = {
          status: misses.length ? "FAIL" : "PASS",
          scores,
          metrics,
          misses,
          findings,
          warnings: lhr.runWarnings,
          version: lhr.lighthouseVersion,
          device: lhr.userAgent,
          fetchTime: lhr.fetchTime,
          url,
          file,
        };
        if (mode === "mobile")
          showcase[id] = {
            performance: scores.performance,
            accessibility: scores.accessibility,
            bestPractices: scores["best-practices"],
            seo: scores.seo,
            lcp: Number((metrics.lcp / 1000).toFixed(3)),
            cls: Number(metrics.cls.toFixed(4)),
          };
        console.log(
          id,
          mode,
          scores,
          "LCP",
          Math.round(metrics.lcp),
          "CLS",
          metrics.cls,
          findings,
        );
      } catch (error) {
        theme[mode] = { status: "BLOCKED", reason: error.message };
        console.error(id, mode, error.message);
      }
    }
    const results = [theme.mobile.status, theme.desktop.status];
    theme.status = results.includes("FAIL")
      ? "FAIL"
      : results.includes("BLOCKED")
        ? "BLOCKED"
        : "PASS";
    await save(report);
  }
} catch (error) {
  for (const id of ids)
    if (!report.themes[id]?.status)
      report.themes[id] = { status: "BLOCKED", reason: error.message };
  await save(report);
  console.error(error.message);
} finally {
  await browser?.kill();
}
if (!subset) await writeJSON("public/metrics.json", showcase);
