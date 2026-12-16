import { build } from "vite";
import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";

const result = await build({
  publicDir: false,
  build: {
    write: false,
    manifest: false,
    lib: { entry: "client.tsx", formats: ["iife"], name: "Esniva" },
    rolldownOptions: { output: { codeSplitting: false } },
  },
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
});
const output = [result].flat().flatMap((x) => x.output);
const js = output.find((x) => x.type === "chunk").code;
const css = output.find((x) => x.fileName.endsWith(".css")).source;
const images = {};
for (const name of (await readdir("public", { recursive: true })).sort()) {
  const path = name.replaceAll("\\", "/");
  if (
    !/^(media\/[^/]+\/[pc]\d+\.webp|previews\/[^/]+\/(desktop|mobile)-home\.jpg|esniva\.svg)$/.test(
      path,
    )
  )
    continue;
  const type = path.endsWith(".svg")
    ? "svg+xml"
    : path.endsWith(".jpg")
      ? "jpeg"
      : "webp";
  images["/" + path] =
    "data:image/" +
    type +
    ";base64," +
    (await readFile("public/" + path)).toString("base64");
}
const metrics = JSON.parse(await readFile("public/metrics.json", "utf8"));
const data = JSON.stringify({ images, metrics }).replaceAll("<", "\\u003c");
await mkdir("dist", { recursive: true });
await writeFile(
  "dist/Esniva.html",
  `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><link rel="icon" href="${images["/esniva.svg"]}"><style>${css}</style></head><body style="margin:0"><div id="root"></div><script>globalThis.__esnivaOffline=${data};</script><script>${js.replace(/<\/script/gi, "<\\/script")}</script></body></html>`,
);
const standalone = await readFile("dist/Esniva.html", "utf8");
await writeFile(
  "dist/AUREL.html",
  standalone.replace(
    "<script>globalThis.",
    '<script>if(!location.search && !location.hash)history.replaceState(null,"","#/aurel/");globalThis.',
  ),
);
if (existsSync("dist/index.html")) {
  const html = await readFile("dist/index.html", "utf8");
  await writeFile(
    "dist/index.html",
    html.replace("./dist/Esniva.html", "./Esniva.html"),
  );
}
console.log("dist/Esniva.html", Object.keys(images).length, "images");
