import fs from "node:fs";
import path from "node:path";
if (process.env.STAGE === "production") throw Error("Preview only");
const out = "offline";
fs.cpSync("dist", out, { recursive: true });
for (const name of fs.readdirSync(out, { recursive: true })) {
  const file = path.join(out, name);
  if (!fs.statSync(file).isFile() || !/(html|css|js)$/.test(name)) continue;
  let source = fs.readFileSync(file, "utf8");
  if (name.endsWith(".css")) source = source.replaceAll("/fonts/", "./fonts/");
  if (name.endsWith(".js"))
    source = source
      .replace(
        'img.src = "/images/"',
        'img.src = (tr ? "./images/" : "../images/")',
      )
      .replace(
        '(tr ? "/" : "/en/") + "themes/" + id',
        '"./themes/" + id + "/index.html"',
      );
  if (name.endsWith(".html")) {
    const prefix =
      path.relative(path.dirname(file), out).replaceAll("\\", "/") || ".";
    source = source
      .replace(
        /(href|src)="\/([^"]*)"/g,
        (_, attr, uri) =>
          attr +
          '="' +
          prefix +
          "/" +
          (path.extname(uri)
            ? uri
            : uri.replace(/\/?$/, "/") + "index.html"
          ).replace(/^\//, "") +
          '"',
      )
      .replaceAll("http://127.0.0.1:4391/", prefix + "/../demos/");
  }
  fs.writeFileSync(file, source);
}

fs.writeFileSync(
  "index.html",
  '<!doctype html><html lang="tr"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=offline/index.html"><title>Esniva Technologies</title><a href="offline/index.html">Esniva</a></html>',
);
