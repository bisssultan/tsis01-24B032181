// Generate the images used in the presentation from the real site and diagrams.
// Usage (from the project root):  node tools/presentation_assets.mjs
// Starts a small static server for src/ on a free port, takes screenshots with Playwright/Chromium,
// renders the Mermaid component diagram SVG, and writes PNGs to docs/presentation/.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src");
const OUT = path.join(ROOT, "docs", "presentation");
fs.mkdirSync(OUT, { recursive: true });

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml" };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  let file = path.normalize(path.join(SRC, decodeURIComponent(url.pathname)));
  if (!file.startsWith(SRC)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!fs.existsSync(file)) { res.writeHead(404); return res.end("not found"); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}/`;

const browser = await chromium.launch();
try {
  const d = await browser.newPage({ viewport: { width: 1280, height: 760 }, deviceScaleFactor: 1.5 });
  await d.goto(base + "?lang=ru");
  await d.screenshot({ path: path.join(OUT, "desktop_ru.png") });

  const m = await browser.newPage({ viewport: { width: 375, height: 740 }, deviceScaleFactor: 2 });
  await m.goto(base + "?lang=kk");
  await m.screenshot({ path: path.join(OUT, "mobile_kk.png") });

  const g = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 2 });
  await g.goto("file://" + path.join(ROOT, "docs", "diagrams", "components.svg"));
  await g.locator("svg").first().screenshot({ path: path.join(OUT, "components.png") });
} finally {
  await browser.close();
  server.close();
}
console.log("Wrote desktop_ru.png, mobile_kk.png, components.png to docs/presentation/");
