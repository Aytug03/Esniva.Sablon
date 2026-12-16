import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { directory, type Theme } from "../themes/registry";
import {
  resolveSettings,
  contrast,
  type Published,
} from "../themes/shared/settings";
import {
  selectPublished,
  productLabel,
  variantLabel,
} from "../themes/shared/platform";
import sharp from "sharp";
const root = process.env.ESNIVA_STOREFRONT;
const vite = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  logLevel: "error",
});
const { ssr } = await vite.ssrLoadModule("/tests/ssr.tsx");
const modules = await Promise.all(
  directory.map((t) => vite.ssrLoadModule("/themes/" + t.id + "/index.ts")),
);
await vite.close();
test("registry is bijective", () => {
  assert.equal(directory.length, 10);
  assert.equal(new Set(directory.map((t) => t.themeCode)).size, 10);
  assert.throws(() => selectPublished({ themeCode: "__proto__" } as Published));
});
for (const { id, themeCode } of directory) {
  const theme = modules[directory.findIndex((t) => t.id === id)]
    .default as Theme;
  const profile = theme.manifest.defaults as Published;
  test(id + " | localized catalog and media", async () => {
    const tr = theme.catalog(false),
      en = theme.catalog(true);
    assert.equal(tr.products.length, 30);
    assert.equal(tr.categories.length, 6);
    assert.equal(tr.collections.length, 3);
    assert.equal(theme.manifest.templates.length, 28);
    for (const key of ["slug", "sku", "id", "image"] as const)
      assert.equal(new Set(tr.products.map((p) => p[key])).size, 30);
    for (const [i, p] of tr.products.entries()) {
      assert.deepEqual(
        [p.id, p.slug, p.price, p.min],
        [
          en.products[i].id,
          en.products[i].slug,
          en.products[i].price,
          en.products[i].min,
        ],
      );
      assert.ok(
        p.price > 0 &&
          p.min >= 1 &&
          Object.keys(p.options).length &&
          p.description,
      );
      assert.match(p.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
    const media = [
      ...tr.products.map((p) => "p" + p.image + ".webp"),
      ...[0, 1, 2].flatMap((i) =>
        [".avif", ".webp", "-sm.avif"].map((s) => "c" + i + s),
      ),
    ];
    for (const path of media) {
      const file = await readFile("public/media/" + id + "/" + path);
      assert.ok((await sharp(file).metadata()).width >= 160);
    }
  });
  test(id + " | settings validation and tenant contrast", () => {
    assert.equal(selectPublished(profile), id);
    const safe = resolveSettings(theme, {
      published: {
        ...profile,
        textColor: "#ffffff",
        backgroundColor: "#ffffff",
      },
      columns: 3,
      hidden: ["journal"],
    });
    assert.ok(contrast(String(safe.style["--ink"]), "#ffffff") >= 4.5);
    assert.ok(!safe.order.includes("journal"));
    assert.throws(() => resolveSettings(theme, { columns: 9 }));
    assert.throws(() =>
      resolveSettings(theme, { published: { ...profile, themeCode: "other" } }),
    );
    assert.throws(() =>
      resolveSettings(theme, { logo: "//other.site/logo.svg" }),
    );
    assert.throws(() => resolveSettings(theme, { order: ["hero", "hero"] }));
    assert.throws(() =>
      resolveSettings(theme, {
        social: [{ href: "javascript:void(0)", label: "a" }],
      }),
    );
  });
  test(
    id + " | server components, customization, isolation and SEO",
    async () => {
      const page = "/" + id + "/";
      const [a, b] = await Promise.all(
        ["Alpha", "Beta"].map((tenant) =>
          Promise.resolve().then(() =>
            ssr(theme, tenant, page, {
              name: tenant,
              headline: tenant + " heading",
              order: ["custom", "hero"],
              custom: [{ title: "First", body: "Text & More" }],
            }),
          ),
        ),
      );
      assert.match(a, /Alpha heading/);
      assert.doesNotMatch(b, /Alpha heading/);
      assert.ok(b.indexOf("Text &amp; More") < b.indexOf("<h1"));
      assert.doesNotMatch(a, /class="signup"/);
      const sku = theme.catalog(true).products[0];
      const detail = ssr(
        theme,
        "en",
        page + "products/" + sku.slug + "?lang=en",
        {},
      );
      assert.match(detail, /application\/ld\+json/);
      assert.match(detail, /BreadcrumbList/);
      assert.match(detail, /"Product"/);
      assert.doesNotMatch(detail, /aggregateRating|"offers"/);
      assert.ok(
        detail.includes("Add to cart") && detail.includes('rel="canonical"'),
      );
      assert.equal(
        variantLabel(
          { id: sku.id, price: 12.45, currency: "USD", inStock: true },
          "en-US",
        ).price,
        "$12.45",
      );
    },
  );
  test(
    id + " | installed platform policy and composition",
    { skip: !root },
    async () => {
      const load = (file: string) =>
        import(pathToFileURL(join(root!, "server", file + ".mjs")).href);
      const [policy, layouts, profiles] = await Promise.all(
        ["policy", "themes", "compositions"].map(load),
      );
      const body = policy.decodeBootstrap(
        {
          schemaVersion: 1,
          storeSlug: "shop",
          page: {
            kind: "page",
            key: "home",
            version: 1,
            body: {
              title: "Shop",
              seoTitle: "",
              seoDescription: "",
              blocks: [],
            },
          },
          theme: { kind: "theme", key: "active", version: 1, body: profile },
          header: null,
          footer: null,
        },
        "shop",
        "home",
      );
      assert.equal(body.theme.themeCode, themeCode);
      assert.equal(layouts.themeVisual(body.theme).brand, profile.primaryColor);
      assert.ok(profiles.compositionFor(themeCode).header);
      for (const p of theme.catalog(false).products) {
        policy.decodeProduct(productLabel(p), p.slug);
        assert.equal(policy.route("/products/" + p.slug).kind, "detail");
      }
    },
  );
}
