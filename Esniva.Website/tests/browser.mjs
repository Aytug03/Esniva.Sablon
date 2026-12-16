import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
import "../scripts/server.ts";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const base = "http://127.0.0.1:4390";
const results = {
  time: new Date(),
  widths: [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560],
  layout: [],
  errors: [],
  axe: {},
  screens: [],
  measurements: {},
  checks: [],
};
const save = () =>
  fs.writeFileSync(
    "validation-results/browser.json",
    JSON.stringify(results, null, 2),
  );
const pages = fs
  .readdirSync("dist", { recursive: true })
  .map((x) => x.replaceAll("\\", "/"))
  .filter((x) => x.endsWith("index.html"))
  .map((x) => "/" + x.slice(0, -10))
  .map((x) => (x === "/" || x === "/en/" ? x : x.slice(0, -1)));
const targets = [
  "/",
  "/en/",
  "/platform",
  "/platform/catalog",
  "/platform/inventory",
  "/solutions",
  "/solutions/b2b",
  "/themes",
  "/themes/aurel",
  "/developers",
  "/about",
  "/demo",
  "/contact",
  "/partners",
  "/launch",
  "/blog",
  "/blog/variants",
  "/legal/privacy",
  "/legal/kvkk",
  "/404",
  "/500",
  "/en/themes",
  "/en/demo",
  "/resources",
];
let b;
async function shot(p, label) {
  const path = "previews/" + label + ".jpg";
  await p.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images]
        .filter((i) => i.offsetWidth)
        .map((i) => {
          i.loading = "eager";
          return i.decode();
        }),
    );
  });
  await p.screenshot({
    path,
    fullPage: true,
    animations: "disabled",
    quality: 84,
  });
  results.screens.push(path);
}
try {
  b = await chromium.launch({ channel: "chrome" });
  const p = await b.newPage({ reducedMotion: "reduce" });
  p.setDefaultTimeout(5000);
  p.on("pageerror", (e) => results.errors.push(e.message));
  for (const [route, index] of pages.map((x, i) => [x, i])) {
    const response = await p.goto(base + route);
    assert.equal(response.status(), 200);
    assert(response.headers()["content-security-policy"]);
    const data = await p.evaluate(async () => {
      await document.fonts.ready;
      return {
        title: document.title,
        lang: document.documentElement.lang,
        links: [...document.links].map((x) => x.getAttribute("href")),
        h1: document.querySelectorAll("h1").length,
        canonical: document.querySelector("[rel=canonical]").href,
        alt: document.querySelectorAll("link[hreflang]").length,
        description: document.querySelector("meta[name=description]").content,
        resources: performance
          .getEntriesByType("resource")
          .map((x) => [new URL(x.name).pathname, x.decodedBodySize]),
      };
    });
    for (const href of data.links)
      if (
        href.startsWith("/") &&
        !pages.includes(href) &&
        !fs.existsSync("dist" + href)
      )
        results.errors.push([route, href]);
    if (
      data.h1 !== 1 ||
      data.canonical !== "https://esniva.com.tr" + route ||
      !data.description ||
      data.alt !== 3 ||
      data.lang !== (route.startsWith("/en/") ? "en" : "tr")
    )
      results.errors.push([route, "seo"]);
    results.measurements[route] = {
      html: fs.statSync("dist" + route + "/index.html").size,
      assets: data.resources,
    };
    for (const width of results.widths) {
      await p.setViewportSize({ width, height: width < 700 ? 844 : 960 });
      const overflow = await p.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      results.layout.push([route, width, overflow]);
      if (overflow > 1) results.errors.push([route, width, overflow]);
      if (targets.includes(route) && [390, 1440].includes(width)) {
        await shot(
          p,
          (route.slice(1).replaceAll("/", "-") || "home") + "-" + width,
        );
        if (route === "/") {
          if (width === 390) await p.click(".burger");
          await p.click("#nav summary");
          await shot(p, "nav-" + width);
          await p.keyboard.press("Escape");
          if (width === 390) await p.click(".burger");
        }
        if (width === 1440 || route === "/") {
          if (!(await p.evaluate(() => !!window.axe)))
            await p.evaluate(
              await fs.promises.readFile(
                require.resolve("axe-core/axe.min.js"),
                "utf8",
              ),
            );
          results.axe[route + ":" + width] = await p.evaluate(async () =>
            (await window.axe.run()).violations.map((v) => [
              v.id,
              v.nodes.map((n) => n.target),
            ]),
          );
        }
      }
    }
    if (index % 10 === 0) {
      console.log(index, route);
      save();
    }
  }
  results.checks.push("matrix");
  await p.goto(base);
  await p.click(".slider button:last-child");
  assert.match(await p.getAttribute(".screen", "href"), /voltex/);
  await p.click("[data-tab=t3]");
  assert(await p.isVisible("#t3"));
  await p.click(".lang");
  assert.equal(await p.getAttribute("html", "lang"), "en");
  await p.goto(base + "/themes");
  await p.fill("[type=search]", "aurel");
  assert.equal(await p.locator(".card:visible").count(), 1);
  await p.click(".card:visible");
  await p.click("[data-tab=mob]");
  assert(await p.isVisible("#mob"));
  results.checks.push("carousel,tabs,language,filter,detail");
  const demo = await p.getAttribute("main a[target]", "href");
  await p.goto(demo);
  await p.waitForSelector(".promotion");
  results.checks.push("isolated demo");
  await p.goto(base + "/demo");
  await p.locator(".lead button").click();
  assert(await p.locator(".lead :invalid").count());
  await p.evaluate(() => {
    for (const e of document.querySelectorAll(".lead [required]")) {
      if (e.type === "checkbox") e.checked = true;
      else e.value = e.type === "email" ? "test@example.invalid" : "Demo";
    }
  });
  await p.click(".lead button");
  await p.waitForFunction(() =>
    document.querySelector("output").textContent.includes("geçerli"),
  );
  results.checks.push("demo validation");
  await b.close();
  try {
    b = await chromium.launch({ channel: "msedge", timeout: 12000 });
  } catch (e) {
    results.edge = "BLOCKED " + e.message.split("\n")[0];
    b = null;
  }
  if (b) {
    const q = await b.newPage();
    await q.goto(base + "/en/themes");
    await q.fill("input", "aurel");
    assert.equal(await q.locator(".card:visible").count(), 1);
    results.checks.push("Edge smoke");
  }
} catch (e) {
  results.errors.push(String(e));
  console.error(e);
} finally {
  await b?.close();
  save();
  console.log(
    results.layout.length,
    results.screens.length,
    results.errors.slice(0, 5),
  );
  process.exit(
    results.errors.length || Object.values(results.axe).some((x) => x.length)
      ? 1
      : 0,
  );
}
