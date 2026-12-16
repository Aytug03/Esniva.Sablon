import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { gzipSync } from "node:zlib";
import { render } from "../dist/server/server.js";
const template = await readFile("dist/index.html", "utf8");
const types = {
  ".txt": "text/plain",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
};
createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://127.0.0.1"),
      path = url.pathname === "/index.html" ? "/" : url.pathname;
    if (
      !/^\/[a-z0-9_./-]*$/i.test(path) ||
      path.includes("..") ||
      path.startsWith("/server/")
    ) {
      res.writeHead(404).end();
      return;
    }
    const mime = types[extname(path)];
    const gzip = /\bgzip\b/.test(req.headers["accept-encoding"] || "");
    function send(code, mime, body, cache) {
      const packed =
        gzip && (mime.startsWith("text/") || mime === "application/json");
      res
        .writeHead(code, {
          "Content-Type": mime,
          "Cache-Control": cache,
          Vary: "Accept-Encoding",
          ...(packed ? { "Content-Encoding": "gzip" } : {}),
        })
        .end(packed ? gzipSync(body) : body);
    }
    if (mime) {
      const body = await readFile("dist" + path);
      send(
        200,
        mime,
        body,
        path.startsWith("/assets/")
          ? "public,max-age=31536000,immutable"
          : "no-cache",
      );
      return;
    }
    let html = await render(path + url.search),
      head = "";
    html = html.replace(
      /^(?:(?:<link [^>]*>|<meta [^>]*>|<title>.*?<\/title>))+/s,
      (m) => {
        head = m;
        return "";
      },
    );
    const page = template
      .replace("<!--meta-->", () => head)
      .replace("<!--app-->", () => html)
      .replace(
        'lang="tr"',
        url.searchParams.get("lang") === "en" ? 'lang="en"' : 'lang="tr"',
      );
    send(
      path.endsWith("/404") ||
        html.includes("404 · ") ||
        (path !== "/" && !html.includes('data-es-ui="storefront"'))
        ? 404
        : 200,
      "text/html; charset=utf-8",
      page,
      "private, no-store",
    );
  } catch (e) {
    if (e.code !== "ENOENT") console.error(e);
    res.writeHead(e.code === "ENOENT" ? 404 : 500).end();
  }
}).listen(Number(process.env.PORT || 4173), "127.0.0.1", () =>
  console.log("Esniva · http://127.0.0.1:" + (process.env.PORT || 4173)),
);
