// Promote only completed reruns. Archive previous combined reports first.
import fs from "node:fs/promises";
import { ids, subset, writeJSON } from "./qa-utils.mjs";
if (!subset) throw Error("Set QA_THEMES to the ids that were retested");
const read = async (file) => JSON.parse(await fs.readFile(file, "utf8"));
const run = process.argv[2];
if (!["capture", "compat", "performance"].includes(run))
  throw Error("Unknown report");
const file = "reports/qa-" + run;
const previous = await read(file + ".json");
const latest = await read(file + "-subset.json");
const metrics = await read("public/metrics.json");
for (const id of ids) {
  const result = latest.themes[id];
  if (
    !result ||
    !["PASS", "FAIL", "REVALIDATION_REQUIRED"].includes(result.status)
  )
    throw Error("Missing " + id);
  if (run === "performance") {
    const { scores, metrics: m } = result.mobile;
    if (!result.desktop.scores) throw Error("Missing desktop");
    metrics[id] = {
      performance: scores.performance,
      accessibility: scores.accessibility,
      bestPractices: scores["best-practices"],
      seo: scores.seo,
      lcp: Number((m.lcp / 1000).toFixed(3)),
      cls: Number(m.cls.toFixed(4)),
    };
  }
  if (run === "capture") {
    if (result.screens.length !== 10) throw Error("Incomplete screenshots");
    for (const image of result.screens)
      await fs.copyFile(
        "reports/qa-candidate/" + id + "/" + image.file,
        "themes/" + id + "/previews/" + image.file,
      );
  }
}
await fs.copyFile(
  file + ".json",
  "reports/qa-history/" +
    run +
    "-" +
    previous.date.replace(/\D/g, "") +
    ".json",
);
for (const id of ids)
  previous.themes[id] = { ...latest.themes[id], retested: latest.date };
const states = Object.values(previous.themes).map((t) => t.status);
previous.status =
  ["FAIL", "BLOCKED", "NOT_RUN", "REVALIDATION_REQUIRED"].find((k) =>
    states.includes(k),
  ) ?? "PASS";
await writeJSON(file + ".json", previous);
if (run === "performance") await writeJSON("public/metrics.json", metrics);
console.log(run, ids, previous.status);
