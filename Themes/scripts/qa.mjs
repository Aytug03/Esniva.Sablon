import { chromium, firefox, webkit } from "playwright";
import axe from "axe-core";
import { runTheme, widths } from "./qa-browser.mjs";
import { summary, save, ids, subset, writeJSON } from "./qa-utils.mjs";

const run = process.argv[2] ?? "capture";
if (!["capture", "regression", "compat"].includes(run))
  throw Error("Usage: node scripts/qa.mjs capture|regression|compat");
const report = summary(run);
const compat = run === "compat";
const workers = Math.min(Number(process.env.QA_WORKERS ?? 3), ids.length);
if (!Number.isInteger(workers) || workers < 1 || workers > 8)
  throw Error("Invalid QA_WORKERS");
report.widths = run === "capture" ? widths : [390, 1440];
if (run === "capture") report.axeVersion = axe.version;
if (run === "regression")
  report.tolerance = { channelDelta: 20, maxPixelRatio: 0.001 };
report.browsers = {};
const browsers = {
  chrome: () => chromium.launch({ channel: "chrome" }),
  msedge: () => chromium.launch({ channel: "msedge" }),
  firefox: () => firefox.launch(),
  webkit: () => webkit.launch(),
};
const targets = compat ? Object.keys(browsers) : ["chrome"];
for (const name of targets) {
  let browser;
  const pending = ids.slice();
  const record = (id, data) => {
    if (!compat) report.themes[id] = data;
    else {
      const theme = (report.themes[id] ??= { browsers: {} });
      theme.browsers[name] = data;
    }
    console.log(
      name,
      id,
      data.status,
      data.errors?.length ?? "",
      data.errors?.slice(0, 3) ?? "",
    );
  };
  try {
    browser = await browsers[name]();
    report.browsers[name] = { version: browser.version() };
    async function worker() {
      while (pending.length) {
        const id = pending.shift();
        try {
          const result = await runTheme(browser, id, run);
          record(id, result);
          await writeJSON(
            `reports/qa-runs${subset ? "-subset" : ""}/${run}-${name}-${id}.json`,
            result,
          );
        } catch (e) {
          record(id, { status: "FAIL", errors: [e.message] });
        }
      }
    }
    await Promise.all(Array.from({ length: workers }, worker));
  } catch (e) {
    report.browsers[name] = { status: "BLOCKED", reason: e.message };
    for (const id of pending)
      record(id, { status: "BLOCKED", reason: e.message });
  } finally {
    await browser?.close();
  }
}
if (compat) {
  report.browsers.safari = {
    status: "NOT_RUN",
    reason: "Apple Safari unavailable. Playwright WebKit is a separate target.",
  };
  for (const theme of Object.values(report.themes)) {
    theme.browsers.safari = { status: "NOT_RUN" };
    const tested = targets.map((name) => theme.browsers[name]?.status);
    theme.status = tested.includes("FAIL")
      ? "FAIL"
      : tested.includes("BLOCKED")
        ? "BLOCKED"
        : "REVALIDATION_REQUIRED";
  }
}
await save(report);
