import { test } from "node:test";
import assert from "node:assert/strict";
import { content } from "../src/content.ts";
import { themes } from "../src/themes.ts";
import { launch } from "../src/config.ts";
import { fields, validate } from "../src/forms.ts";
import { readFileSync, existsSync } from "node:fs";
test("localized route parity", () =>
  assert.deepEqual(
    content(false).map((x) => x.path),
    content(true).map((x) => x.path),
  ));
test("Istanbul midnight", () =>
  assert.equal(new Date(launch).toISOString(), "2026-12-31T21:00:00.000Z"));
for (const key of Object.keys(fields))
  test("form " + key, () => {
    const v = {
      ...Object.fromEntries(fields[key].map((k) => [k, "demo"])),
      website: "https://example.invalid",
      email: "test@example.invalid",
      phone: "",
      consent: true,
    };
    assert(validate(key, v));
    for (const x of [
      { email: "bad" },
      { consent: false },
      { trap: "bot" },
      { email: "<script>" },
    ])
      assert.equal(validate(key, { ...v, ...x }), null);
  });
for (const x of themes)
  test("theme " + x.id, () => {
    for (const device of ["desktop", "mobile", "small"])
      assert(existsSync("public/images/" + x.id + "-" + device + ".webp"));
    for (const lang of ["", "en/"])
      assert(
        readFileSync(
          "dist/" + lang + "themes/" + x.id + "/index.html",
          "utf8",
        ).includes(x.version),
      );
  });
test("lockfile integrity metadata", () => {
  const lock = JSON.parse(readFileSync("package-lock.json", "utf8"));
  for (const [path, data] of Object.entries<{ integrity: string }>(
    lock.packages,
  ))
    if (path) assert.match(data.integrity, /^sha(512|256)-/);
});
