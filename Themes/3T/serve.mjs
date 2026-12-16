import http from "node:http";
import fs from "node:fs";
import { render } from "./renderer/server.js";
const files = new Set(fs.readdirSync("dist"));
const template = fs
  .readFileSync("dist/index.html", "utf8")
  .split('<div id="root">')[0];
const types = {
  woff2: "font/woff2",
  css: "text/css",
  js: "text/javascript",
  html: "text/html",
  webp: "image/webp",
  avif: "image/avif",
  txt: "text/plain",
};
http
  .createServer((req, res) => {
    const path = req.url.split("?")[0].slice(1) || "index.html";
    res.setHeader("X-Robots-Tag", "noindex, nofollow");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
    );
    if (path === "health") return res.end("OK");
    if (!files.has(path) || !["GET", "HEAD"].includes(req.method)) {
      res.writeHead(404);
      return res.end();
    }
    res.setHeader(
      "Content-Type",
      types[path.split(".").pop()] || "application/octet-stream",
    );
    res.setHeader(
      "Cache-Control",
      path.endsWith(".webp") ? "private,max-age=86400" : "no-cache",
    );
    if (path === "index.html") {
      res.end(
        template.replace("shop.css", "web.css") +
          '<div id="root">' +
          render() +
          "</div></body></html>",
      );
      console.log(JSON.stringify({ event: "render", tenant: "3t-demo" }));
    } else fs.createReadStream("dist/" + path).pipe(res);
  })
  .listen(
    Number(process.env.PORT || 4393),
    process.env.CONTAINER === "1" ? "0.0.0.0" : "127.0.0.1",
  );
