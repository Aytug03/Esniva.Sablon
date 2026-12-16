import {
  createServer,
  type IncomingMessage,
  type ServerResponse,
} from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { extname } from "node:path";
import { gzipSync } from "node:zlib";
import { validate } from "../src/forms.ts";
import { production, domain } from "../src/config.ts";
const port = Number(process.env.PORT || 4390),
  host = process.env.HOST || "127.0.0.1";
const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".css": "text/css",
  ".js": "text/javascript",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
  ".xml": "application/xml",
};
const quota = new Map<string, number>();
setInterval(() => quota.clear(), 60000).unref();
async function validateRequest(req: IncomingMessage, res: ServerResponse) {
  const reject = (n: number) => res.writeHead(n).end();
  if (
    req.headers.origin !== (production ? domain : "http://127.0.0.1:" + port) ||
    req.headers["x-preview"] !== "validate" ||
    req.headers["content-type"] !== "application/json"
  )
    return reject(403);
  const ip = req.socket.remoteAddress || "unknown",
    n = quota.get(ip) || 0;
  if (n >= 15) return reject(429);
  quota.set(ip, n + 1);
  let body = "";
  req.setEncoding("utf8");
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 12000) return reject(413);
  }
  try {
    const { kind, data } = JSON.parse(body);
    if (!data || typeof kind !== "string" || !validate(kind, data))
      return reject(422);
    res
      .writeHead(200, { "Content-Type": "application/json" })
      .end('{"valid":true,"delivered":false}');
  } catch {
    return reject(400);
  }
}
createServer(async (req, res) => {
  const path = (req.url || "/").split("?")[0],
    prefix = path.startsWith("/en/") ? "/en" : "";
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'self'",
  );
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()",
  );
  res.setHeader("Cache-Control", "no-store");
  try {
    if (production) {
      if (
        req.headers["x-forwarded-proto"] !== "https" ||
        req.headers.host !== "esniva.com.tr"
      ) {
        res.writeHead(308, { Location: domain + path }).end();
        return;
      }
      res.setHeader("Strict-Transport-Security", "max-age=31536000");
    }
    if (req.method === "POST" && path === "/requests") {
      await validateRequest(req, res);
      return;
    }
    if (!["GET", "HEAD"].includes(req.method || "")) {
      res.writeHead(405).end();
      return;
    }
    if (
      path === "/index.html" ||
      path === "/en" ||
      (path.length > 1 && path !== "/en/" && path.endsWith("/"))
    ) {
      res
        .writeHead(308, {
          Location:
            path === "/index.html"
              ? "/"
              : path === "/en"
                ? "/en/"
                : path.slice(0, -1),
        })
        .end();
      return;
    }
    let file = "dist" + path + (extname(path) ? "" : "/index.html");
    let code = 200;
    if (
      !/^\/[a-zA-Z0-9_./-]*$/.test(path) ||
      path.includes("..") ||
      !Object.hasOwn(types, extname(file)) ||
      !existsSync(file)
    ) {
      file = "dist" + prefix + "/404/index.html";
      code = 404;
    }
    const type = types[extname(file)],
      buf = readFileSync(file),
      gzip =
        /(text|javascript|xml)/.test(type) &&
        /\bgzip\b/.test(req.headers["accept-encoding"] || "");
    res
      .writeHead(code, {
        "Content-Type": type,
        "Cache-Control": /site-[a-f0-9]{10}\./.test(file)
          ? "public,max-age=31536000,immutable"
          : "no-cache",
        Vary: "Accept-Encoding",
        ...(gzip ? { "Content-Encoding": "gzip" } : {}),
      })
      .end(gzip ? gzipSync(buf) : buf);
  } catch {
    if (!res.headersSent)
      res
        .writeHead(500, { "Content-Type": "text/html; charset=utf-8" })
        .end(readFileSync("dist" + prefix + "/500/index.html"));
  }
}).listen(port, host, () => console.log("http://127.0.0.1:" + port));
if (!production && port === 4390 && existsSync("demos/Esniva.html"))
  createServer((req, res) => {
    if (req.url?.split("?")[0] !== "/Esniva.html") {
      res.writeHead(404).end();
      return;
    }
    res
      .writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Cross-Origin-Opener-Policy": "same-origin",
      })
      .end(readFileSync("demos/Esniva.html"));
  }).listen(4391, "127.0.0.1");
