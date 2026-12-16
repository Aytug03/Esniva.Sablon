import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
process.env.PORT = "4396";
await import("../scripts/server.ts");
const base = "http://127.0.0.1:4396";
const results = {};
try {
  const r = await fetch(base + "/missing-page");
  assert.equal(r.status, 404);
  results.headers = Object.fromEntries(r.headers);
  for (const k of [
    "x-frame-options",
    "content-security-policy",
    "permissions-policy",
    "x-content-type-options",
    "referrer-policy",
  ])
    assert(r.headers.has(k));
  const send = async (data, origin = base) =>
    (
      await fetch(base + "/requests", {
        method: "POST",
        headers: {
          origin,
          "content-type": "application/json",
          "x-preview": "validate",
        },
        body: JSON.stringify({ data, kind: "newsletter" }),
      })
    ).status;
  const form = { email: "test@example.invalid", consent: true };
  results.origin = await send(form, "https://example.invalid");
  results.invalid = await send({ ...form, email: "bad" });
  results.trap = await send({ ...form, trap: "spam" });
  results.valid = await send(form);
  results.limit = 0;
  for (let i = 0; i < 14; i++) results.limit = await send(form);
  assert.deepEqual(
    [
      results.origin,
      results.invalid,
      results.trap,
      results.valid,
      results.limit,
    ],
    [403, 422, 422, 200, 429],
  );
  results.status = "PASS";
} catch (e) {
  results.status = "FAIL";
  results.error = String(e);
}
writeFileSync(
  "validation-results/requests.json",
  JSON.stringify(results, null, 2),
);
process.exit(results.status === "PASS" ? 0 : 1);
