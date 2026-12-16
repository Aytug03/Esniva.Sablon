import { execFileSync } from "node:child_process";
import fs from "node:fs";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { join } from "node:path";
const cwd = fs.mkdtempSync(join(tmpdir(), "esniva-build-"));
for (const f of ["src", "scripts", "public", "package.json"])
  fs.cpSync(f, join(cwd, f), { recursive: true });
const checks = [];
for (const MODE of ["PRE_LAUNCH", "LAUNCH", "POST_LAUNCH"]) {
  execFileSync(process.execPath, ["scripts/build.ts"], {
    cwd,
    env: {
      ...process.env,
      STAGE: "production",
      MODE,
      INDEX_APPROVED: "no",
      SIGN_IN_URL: "",
      DEMO_ORIGIN: "",
    },
  });
  const files = fs
    .readdirSync(join(cwd, "dist"), { recursive: true })
    .filter((f) => f.endsWith(".html"));
  for (const file of files) {
    const html = fs.readFileSync(join(cwd, "dist", file), "utf8");
    assert(
      !html.includes("127.0.0.1") &&
        !html.includes('href="/legal/') &&
        !html.includes('href="/en/legal/'),
    );
    assert.equal(html.includes("data-launch="), MODE === "PRE_LAUNCH");
    assert(html.includes("noindex"));
  }
  assert(!fs.existsSync(join(cwd, "dist/legal")));
  checks.push({ MODE, pages: files.length, status: "PASS" });
}
fs.writeFileSync(
  "validation-results/production.json",
  JSON.stringify(checks, null, 2),
);
console.log(checks);
