import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const supported = [
  "aurel",
  "voltex",
  "forma",
  "lumea",
  "verdant",
  "velora",
  "stride",
  "little-bloom",
  "nexora",
  "axiom",
];
export const ids = process.env.QA_THEMES?.split(",") ?? supported;
export const subset = process.env.QA_THEMES !== undefined;
if (ids.some((id) => !supported.includes(id))) throw Error("Invalid QA_THEMES");
export const base = process.env.QA_URL ?? "http://127.0.0.1:4173";
if (!/^http:\/\/(?:127\.0\.0\.1|localhost):\d+$/.test(base))
  throw Error("QA_URL must point to the local demo, with no trailing slash");

export function summary(run) {
  return {
    run,
    date: new Date().toISOString(),
    base,
    status: "NOT_RUN",
    themes: {},
  };
}
export async function writeJSON(file, value) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(value, null, 2) + "\n", "utf8");
}
export async function save(report) {
  const statuses = ids.map((id) => report.themes[id]?.status ?? "NOT_RUN");
  const complete = statuses.every((s) => s !== "NOT_RUN");
  report.status =
    ["FAIL", "BLOCKED", "NOT_RUN", "REVALIDATION_REQUIRED"].find((s) =>
      statuses.includes(s),
    ) ?? "PASS";
  const file = `reports/qa-${report.run}${subset ? "-subset" : ""}.json`;
  const previous = await readFile(file, "utf8").catch((e) => {
    if (e.code !== "ENOENT") throw e;
  });
  if (previous) {
    const before = JSON.parse(previous);
    if (
      before.date !== report.date &&
      ["FAIL", "BLOCKED"].includes(before.status)
    )
      await writeJSON(
        `reports/qa-history/${report.run}-${before.date.replace(/\D/g, "")}.json`,
        before,
      );
  }
  await writeJSON(file, report);
  if (complete) {
    console.log(report.run, report.status);
    if (["FAIL", "BLOCKED"].includes(report.status)) process.exitCode = 1;
  }
}
