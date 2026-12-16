import { build } from "vite";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
for (const [path, args] of [
  ["typescript/bin/tsc", ["--noEmit"]],
  [
    "eslint/bin/eslint.js",
    ["App.tsx", "client.tsx", "demo.ts", "server.tsx", "contracts.ts"],
  ],
]) {
  const pkg = path.split("/")[0];
  execFileSync(
    process.execPath,
    [
      require
        .resolve(pkg + "/package.json")
        .replace("package.json", path.slice(pkg.length + 1)),
      ...args,
    ],
    { stdio: "inherit" },
  );
}
await build({
  define: { "process.env.NODE_ENV": '"production"' },
  build: {
    lib: {
      entry: "client.tsx",
      name: "ThreeT",
      formats: ["iife"],
      fileName: () => "shop.js",
      cssFileName: "shop",
    },
    copyPublicDir: true,
  },
});
await build({
  publicDir: false,
  build: { ssr: "server.tsx", outDir: "renderer" },
});
const { render } = await import("./renderer/server.js?" + Date.now());
const html =
  '<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="description" content="3T Turan Takı Toka demo koleksiyonu"><meta property="og:title" content="Turan Takı Toka"><link rel="icon" href="p10-sm.webp"><title>Turan Takı Toka | 3T Demo</title><link rel="stylesheet" href="shop.css"><script defer src="shop.js"></script></head><body><div id="root">' +
  render() +
  "</div></body></html>";
fs.writeFileSync("dist/index.html", html);
fs.writeFileSync("dist/robots.txt", "User-agent: *\nDisallow: /");
let i = 0;
const css = fs
  .readFileSync("dist/shop.css", "utf8")
  .replace(/data:font\/woff2;base64,([a-zA-Z0-9+/=]+)/g, (_, b) => {
    const name = "font" + i++ + ".woff2";
    fs.writeFileSync("dist/" + name, Buffer.from(b, "base64"));
    return name;
  });
fs.writeFileSync("dist/web.css", css);
