// Checks the build for GitHub Pages, where the site lives under /ofalearn/ and deep addresses go through 404.html.
// PAGES_URL=https://... checks the published site instead of a local build.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { chromium } from "playwright-core";
import { build } from "vite";

let url = process.env.PAGES_URL, server;
if (!url) {
  process.env.SITE_BASE = "/ofalearn/";
  const outDir = path.resolve("node_modules/.cache/ofa-pages");
  await build({ logLevel: "error", build: { outDir, emptyOutDir: true, chunkSizeWarningLimit: 2000 } });
  const type = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png" };
  server = http.createServer(async (req, res) => { // like GitHub Pages: nothing outside the folder, unknown addresses get the app with status 404
    const p = new URL(req.url, "http://x").pathname;
    if (!p.startsWith("/ofalearn/")) { res.writeHead(404).end(); return; }
    const file = p.slice(10) || "index.html";
    try { const body = await readFile(path.join(outDir, file)); res.writeHead(200, { "Content-Type": type[path.extname(file)] ?? "application/octet-stream" }).end(body); }
    catch { res.writeHead(404, { "Content-Type": "text/html" }).end(await readFile(path.join(outDir, "index.html"))); }
  });
  await new Promise((r) => server.listen(3196, "127.0.0.1", r));
  url = "http://127.0.0.1:3196/ofalearn/";
}
const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch({ channel: "msedge" }));
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 800 } });
  page.setDefaultTimeout(15_000);
  const problems = [];
  page.on("pageerror", (e) => problems.push(e.message));
  page.on("response", (r) => { if (r.status() >= 400 && r.request().resourceType() !== "document") problems.push(`${r.status()} ${r.url()}`); });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.getByRole("link", { name: "Macəraya başla" }).click();
  await page.waitForURL(url + "ev");
  for (const [p, title] of [["ofi", "Ofi ilə Tap!"], ["sinif/riyaziyyat/riy-3-cedvel", "6-ya və 7-yə vurma"], ["valideyn", "Bu səhifəni tapa bilmədim"]]) {
    await page.goto(url + p, { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: title }).first().waitFor();
    assert.equal(await page.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).length), 0);
  }
  assert.deepEqual(problems, []);
  console.log("PAGES OK", url);
} finally { await browser.close(); server?.close(); }
