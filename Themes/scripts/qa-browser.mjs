import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import sharp from "sharp";
import axe from "axe-core";
import { base, subset } from "./qa-utils.mjs";

// Keep the largest viewports last. Tests with a mouse can then follow the visible desktop links.
export const widths = [320, 375, 390, 430, 768, 1024, 1280, 1920, 2560, 1440];
const screens = { 390: "mobile", 1440: "desktop" };
const extra = [
  "categories/0",
  "collections/0",
  "products?search=a",
  "order-confirmation",
  "login",
  "register",
  "forgot-password",
  "account",
  "orders",
  "orders/123",
  "addresses",
  "wishlist",
  "about",
  "contact",
  "faq",
  "blog",
  "blog/0",
  "privacy",
  "terms",
  "shipping",
  "404",
  "empty",
  "maintenance",
];
const dimensions = (width) => ({ width, height: width <= 430 ? 844 : 960 });
const hash = (data) => createHash("sha256").update(data).digest("hex");
const frame = async (page) =>
  page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => done(true))),
  );

async function layout(page) {
  return page.evaluate(() => {
    const overflow = Math.max(
      0,
      document.documentElement.scrollWidth - innerWidth,
    );
    const candidates = [
      ...document.querySelectorAll(
        "a,button,input,select,textarea,h1,h2,dialog[open]",
      ),
    ];
    const outside = candidates
      .filter((el) => {
        const r = el.getBoundingClientRect();
        if (
          !r.width ||
          !r.height ||
          (r.left >= -1 && r.right <= innerWidth + 1)
        )
          return false;
        if (
          getComputedStyle(el).visibility === "hidden" ||
          el.closest('[inert],[aria-hidden="true"]')
        )
          return false;
        // Allow deliberately scrollable strips and visually hidden skip links.
        for (
          let p = el.parentElement;
          p && p !== document.body;
          p = p.parentElement
        )
          if (["auto", "scroll"].includes(getComputedStyle(p).overflowX))
            return false;
        return r.bottom > 0 && !el.matches('[href^="#"]');
      })
      .slice(0, 6)
      .map((el) => el.outerHTML.split(">")[0].slice(0, 120));
    return { overflow, outside };
  });
}

async function audit(page) {
  if (!(await page.evaluate(() => !!window.axe)))
    await page.addScriptTag({ content: axe.source });
  return page.evaluate(async () => {
    const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
    const result = await window.axe.run(document, {
      runOnly: { type: "tag", values: tags },
      resultTypes: ["violations", "incomplete"],
    });
    return {
      passedRules: result.passes.length,
      review: result.incomplete.map((item) => item.id),
      violations: result.violations.map((item) => ({
        id: item.id,
        impact: item.impact,
        help: item.helpUrl,
        nodes: item.nodes.map((node) => ({
          target: node.target,
          why: node.failureSummary,
        })),
      })),
    };
  });
}

// Compare equal JPEG encodings, so the format's compression loss does not count as a change.
async function preview(page, id, label, width, capture) {
  await page.mouse.move(1, 1);
  await page.evaluate(async () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    await document.fonts.ready;
    const visible = [...document.images].filter((img) => {
      const rect = img.getBoundingClientRect();
      return (
        rect.height && rect.width && rect.top < innerHeight && rect.bottom > 0
      );
    });
    await Promise.all(
      visible.map(async (img) => {
        try {
          await img.decode();
        } catch {
          throw Error("Undecodable visible image " + img.currentSrc);
        }
      }),
    );
  });
  await frame(page);
  const image = await page.screenshot({
    type: "jpeg",
    quality: 92,
    animations: "disabled",
    caret: "hide",
  });
  const file = `${screens[width]}-${label}.jpg`;
  const folder = `themes/${id}/previews`;
  const meta = {
    file,
    url: page.url(),
    ...dimensions(width),
    sha256: hash(image),
  };
  if (capture) {
    const target = subset ? `reports/qa-candidate/${id}` : folder;
    await mkdir(target, { recursive: true });
    await writeFile(`${target}/${file}`, image);
    return { ...meta, status: "PASS" };
  }
  const reference = await readFile(`${folder}/${file}`);
  meta.referenceSha256 = hash(reference);
  let changed = 0;
  if (meta.sha256 !== meta.referenceSha256) {
    const [left, right] = await Promise.all(
      [reference, image].map((b) => sharp(b).raw().toBuffer()),
    );
    if (left.length !== right.length) throw Error("Dimensions changed " + file);
    for (let i = 0; i < left.length; i += 3)
      if (
        Math.max(
          ...[0, 1, 2].map((d) => Math.abs(left[i + d] - right[i + d])),
        ) > 20
      )
        changed++;
  }
  const ratio = changed / (meta.width * meta.height);
  if (ratio > 0.001) {
    const folder = `reports/qa-diffs/${id}`;
    await mkdir(folder, { recursive: true });
    await writeFile(`${folder}/${file}`, image);
  }
  return { ...meta, changed, ratio, status: ratio > 0.001 ? "FAIL" : "PASS" };
}

async function quantity(locator) {
  return locator.first().evaluate((el) => Number(el.value ?? el.textContent));
}

export async function runTheme(browser, id, mode) {
  const capture = mode === "capture",
    compat = mode === "compat";
  const result = { routes: {}, checks: [], screens: [], errors: [] };
  const error = (message) => {
    if (!result.errors.includes(message)) result.errors.push(message);
  };
  const context = await browser.newContext({
    locale: "tr-TR",
    timezoneId: "Europe/Istanbul",
    reducedMotion: "reduce",
    viewport: dimensions(compat ? 390 : 1440),
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  page.setDefaultTimeout(6500);
  page.on("pageerror", (e) => error(page.url() + " " + e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error" && !msg.location().url.endsWith("/404"))
      error(page.url() + " " + msg.text().slice(0, 450));
  });
  page.on("response", (response) => {
    if (response.status() >= 400 && !response.url().endsWith("/404"))
      error(response.status() + " " + response.url());
  });
  const path = (rel) => `${base}/${id}/${rel}`;
  async function go(rel) {
    await page.goto(path(rel), {
      waitUntil: "domcontentloaded",
      timeout: 15000,
    });
    await page
      .locator('html[data-ready="true"]')
      .waitFor({ state: "attached" });
    await page.locator("main h1").first().waitFor();
    await page.evaluate(() => document.fonts.ready);
  }
  async function click(selector, expected) {
    const link = page.locator(selector).first();
    await link.click();
    await page.waitForURL((url) =>
      url.pathname.startsWith("/" + id + "/" + expected),
    );
    await page.locator("main h1").first().waitFor();
    result.checks.push("navigate " + expected);
  }
  async function inspect(label, visual = true) {
    const route = (result.routes[label] = {
      url: page.url(),
      widths: [],
      axe: {},
    });
    const doc = await page.evaluate(() => ({
      title: document.title,
      heading: document.querySelector("h1")?.textContent?.trim(),
      h1: document.querySelectorAll("h1").length,
      description: !!document.querySelector('meta[name="description"]')
        ?.content,
    }));
    route.meta = doc;
    if (!doc.title || !doc.heading || doc.h1 !== 1 || !doc.description)
      error(label + " metadata " + JSON.stringify(doc));
    const viewportWidths = capture ? widths : [390, 1440];
    for (const width of viewportWidths) {
      await page.setViewportSize(dimensions(width));
      await frame(page);
      const { overflow, outside } = await layout(page);
      if (overflow > 0 || outside.length)
        error(
          label + " @" + width + "px " + JSON.stringify({ overflow, outside }),
        );
      route.widths.push(width);
      if (screens[width] && visual && !compat) {
        try {
          const shot = await preview(page, id, label, width, capture);
          result.screens.push(shot);
          if (shot.status !== "PASS")
            error(
              shot.file + " changed " + (shot.ratio * 100).toFixed(2) + "%",
            );
        } catch (e) {
          error(label + " @" + width + "px " + e.message);
        }
      }
      if (capture && (width === 1440 || (width === 390 && visual))) {
        try {
          const check = await audit(page);
          route.axe[screens[width]] = check;
          if (check.violations.length)
            error(
              label +
                " @" +
                width +
                "px axe " +
                check.violations.map((v) => v.id).join(", "),
            );
        } catch (e) {
          error(label + " axe " + e.message);
        }
      }
    }
  }
  try {
    await go("");
    if (capture || compat)
      try {
        await page.setViewportSize(dimensions(320));
        await page.locator("[data-menu]").first().click();
        const dialog = page
          .locator("dialog[open],[role=dialog]:visible")
          .first();
        await dialog.waitFor();
        const bounds = await dialog.boundingBox();
        if (
          !bounds ||
          bounds.x < -1 ||
          bounds.x + bounds.width > 321 ||
          bounds.y < -1 ||
          bounds.y + bounds.height > 845
        )
          error("Mobile drawer outside viewport " + JSON.stringify(bounds));
        await page.keyboard.press("Escape");
        await dialog.waitFor({ state: "hidden" });
        result.checks.push("320px drawer and Escape");
      } catch (e) {
        error("Mobile drawer " + e.message);
        await go("");
      }
    await inspect("home");
    await go("products");
    await inspect("products");
    await click('.grid a[href*="/products/"]', "products/");
    await inspect("product");
    await page.locator("[data-add]").first().click();
    await click("[data-cart]", "cart");
    const input = page.getByTestId("quantity");
    const initial = await quantity(input);
    if (!(initial > 0)) error("Cart empty after add");
    result.checks.push("cart item initial quantity " + initial);
    await inspect("cart");
    if (capture || compat) {
      await page.getByTestId("increment").first().click();
      const plus = await quantity(input);
      await page.getByTestId("decrement").first().click();
      const minus = await quantity(input);
      if (!(plus > initial && minus === initial)) error("Cart quantity change");
      result.checks.push("cart quantities " + [initial, plus, minus].join("/"));
    }
    await click('[data-testid="checkout"]', "checkout");
    await inspect("checkout");
    if (capture || compat) {
      await click('[data-testid="place-order"]', "order-confirmation");
      result.checks.push("demo order submitted");
    }
  } catch (e) {
    error(page.url() + " " + e.message);
  }
  if (capture) {
    try {
      await go("products");
      const first = page.locator(".grid .item-link").first();
      const initial = await first.getAttribute("href");
      await page.locator(".pages button").nth(1).click();
      if ((await first.getAttribute("href")) === initial)
        error("Pagination did not change products");
      await page.locator(".pages button").first().click();
      if ((await first.getAttribute("href")) !== initial)
        error("Pagination did not return");
      result.checks.push("pagination");
      await page.setViewportSize(dimensions(375));
      await page.locator(".tools button").first().click();
      const choices = page.locator(
        "dialog[open] .filter-set input[type=checkbox]:visible",
      );
      const count = page.locator(".listing .section-top > span").first();
      const oldCount = await count.textContent();
      await choices.first().check();
      await page.locator("dialog[open] .apply").click();
      if (
        oldCount === (await count.textContent()) ||
        !(await first.isVisible())
      )
        error("Mobile facet did not narrow results");
      result.checks.push("mobile filter");
      await page.locator(".grid button.save").first().click();
      const saved = await first.getAttribute("href");
      await click('footer a[href$="/wishlist"]', "wishlist");
      if (!(await page.locator('main a[href="' + saved + '"]').count()))
        error("Favorite not found in wishlist");
      result.checks.push("wishlist");
      await page.locator("footer .locale button").click();
      await page
        .locator('footer .locale select[aria-label="Currency"]')
        .waitFor();
      for (const code of ["USD", "GBP", "EUR", "TRY"]) {
        await page.locator("footer .locale select").selectOption(code);
        if ((await page.locator("footer .locale select").inputValue()) !== code)
          error("Currency " + code);
      }
      if (
        !(await page.locator("main h1").textContent())
          ?.toLowerCase()
          .includes("wishlist")
      )
        error("English page title not active");
      result.checks.push("language and currency controls");
    } catch (e) {
      error("Catalogue interactions " + e.message);
    }
    for (const route of extra) {
      try {
        await go(route);
        await inspect(route, false);
      } catch (e) {
        error(route + " " + e.message);
      }
    }
  }
  await context.close();
  if (Object.keys(result.routes).length !== (capture ? 28 : 5))
    error("Missing page(s)");
  if (!compat && result.screens.length !== 10) error("Incomplete screenshots");
  result.status = result.errors.length ? "FAIL" : "PASS";
  return result;
}
