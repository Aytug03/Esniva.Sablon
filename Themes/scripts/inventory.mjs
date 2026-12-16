import {
  readFile,
  writeFile,
  mkdir,
  copyFile,
  readdir,
} from "node:fs/promises";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { ids } from "./qa-utils.mjs";
const media = [];
for (const id of ids) {
  const dir = "public/media/" + id;
  for (const file of (await readdir(dir)).sort()) {
    const data = await readFile(dir + "/" + file);
    const { width, height } = await sharp(data).metadata();
    await sharp(data).stats();
    media.push({
      file: dir + "/" + file,
      theme: id,
      role: file.startsWith("c") ? "campaign" : "product",
      source: "ImageGen / generated for collection",
      width,
      height,
      bytes: data.length,
      sha256: createHash("sha256").update(data).digest("hex"),
    });
  }
}
const project = JSON.parse(await readFile("package.json", "utf8"));
const notices = [];
await mkdir("docs/licenses", { recursive: true });
for (const id of [...Object.keys(project.dependencies), "scheduler"]) {
  const dir = "node_modules/" + id;
  const pkg = JSON.parse(await readFile(dir + "/package.json", "utf8"));
  const name = id.replaceAll("/", "-") + ".txt";
  await copyFile(dir + "/LICENSE", "docs/licenses/" + name);
  notices.push({
    name: id,
    version: pkg.version,
    license: pkg.license,
    notice: "licenses/" + name,
  });
}
await writeFile(
  "docs/assets.json",
  JSON.stringify({ notices, media }, null, 2),
);
console.log(media.length, "decoded assets,", notices.length, "notices");
