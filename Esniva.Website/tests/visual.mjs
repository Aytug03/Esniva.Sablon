import { chromium } from "playwright";
import fs from "node:fs";
import { createHash } from "node:crypto";
process.env.PORT = "4397";
await import("../scripts/server.ts");
const b = await chromium.launch({ channel: "chrome" });
const checks = [],
  reader = await b.newPage();
try {
  for (const width of [390, 1440]) {
    const p = await b.newPage({
      viewport: { width, height: width === 390 ? 844 : 960 },
      reducedMotion: "reduce",
    });
    for (const route of ["", "themes/aurel", "platform", "demo"]) {
      await p.setViewportSize({ width: 2560, height: 960 });
      await p.goto("http://127.0.0.1:4397/" + route);
      await p.evaluate(() => document.fonts.ready);
      for (const w of [320, 375, 390, 430, 768, 1024, 1280, 1440].filter(
        (x) => x <= width,
      )) {
        await p.setViewportSize({ width: w, height: w < 700 ? 844 : 960 });
        await p.evaluate(() => document.documentElement.scrollWidth);
      }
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
      const baseline = fs.readFileSync(
        "previews/" +
          (route.replaceAll("/", "-") || "home") +
          "-" +
          width +
          ".jpg",
      );
      const buf = await p.screenshot({
        type: "jpeg",
        quality: 84,
        animations: "disabled",
        fullPage: true,
      });
      const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
      const diff = await reader.evaluate(
        async (urls) => {
          const [a, b] = await Promise.all(
            urls.map(async (src) => {
              const img = new Image();
              img.src = src;
              await img.decode();
              return img;
            }),
          );
          if (a.width !== b.width || a.height !== b.height)
            return [a.width, a.height, b.width, b.height];
          const c = document.createElement("canvas");
          c.width = a.width;
          c.height = a.height;
          const ctx = c.getContext("2d", { willReadFrequently: true });
          function pixels(img) {
            ctx.drawImage(img, 0, 0);
            return ctx.getImageData(0, 0, c.width, c.height).data;
          }
          const x = pixels(a),
            y = pixels(b);
          let changed = 0,
            delta = 0;
          for (let i = 0; i < x.length; i += 4) {
            const d = Math.max(
              Math.abs(x[i] - y[i]),
              Math.abs(x[i + 1] - y[i + 1]),
              Math.abs(x[i + 2] - y[i + 2]),
            );
            if (d > 25) changed++;
            delta += d;
          }
          return {
            fraction: changed / (x.length / 4),
            mean: delta / (x.length / 4),
          };
        },
        [baseline, buf].map(
          (x) => "data:image/jpeg;base64," + x.toString("base64"),
        ),
      );
      checks.push({
        route,
        width,
        diff,
        baseline: hash(baseline),
        actual: hash(buf),
        match: baseline.equals(buf) || diff.fraction < 0.001,
      });
    }
  }
} finally {
  await b.close();
  fs.writeFileSync(
    "validation-results/regression.json",
    JSON.stringify(checks, null, 2),
  );
  console.log(checks.filter((x) => x.match).length);
  process.exit(checks.length === 8 && checks.every((x) => x.match) ? 0 : 1);
}
