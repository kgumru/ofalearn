// Opens every page at desktop, tablet and phone width in the built app, then uses it like a child would.
// Run after `npm run build`. SHOTS=folder saves screenshots.
import assert from "node:assert/strict";

import { chromium } from "playwright-core";
import { preview } from "vite";
import { makeCheck } from "./check.mjs";
import { journey } from "./journey.mjs";

const server = await preview({ preview: { port: 3199, strictPort: true }, logLevel: "error" });
const BASE = "http://127.0.0.1:3199";
const problems = [];
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch({ channel: "msedge" }));
  const pages = ["/", "/dizayn", "/ev", "/profil", "/sinif", "/sinif/heyat", "/sinif/azdili", "/sinif/riyaziyyat", "/sinif/riyaziyyat/riy-3-saat", "/sinif/riyaziyyat/riy-3-diaqram/test", "/sinif/azdili/az-3-samit", "/sinif/mentiq", "/sinif/mentiq/men-3-boyukterezi", "/sinif/mentiq/men-3-kvadrat/test", "/sinif/musiqi", "/sinif/musiqi/mus-3-zerb", "/sinif/ingilis", "/sinif/ingilis/ing-3-pese1", "/sinif/informatika", "/sinif/informatika/inf-3-budaq", "/sinif/heyat/hey-3-kecirme", "/sinif/heyat/hey-3-nisan/test", "/sinif/texnologiya", "/sinif/incesenet", "/sinif/incesenet/inc-3-kontrast", "/sinif/texnologiya/tex-3-alet", "/sinif/texnologiya/tex-3-qar", "/sinif/ingilis/ing-3-tobe", "/ofi", "/oyunlar", "/macera", "/neticeler", "/sinif/heyat/hey-3-komek/test", "/oyunlar/soz", "/yoxdur", "/sinif/yoxdur", "/oyunlar/yoxdur"];
  const sizes = { desktop: [1280, 860], tablet: [820, 1100], phone: [360, 740] };
  await Promise.all(Object.entries(sizes).map(async ([name, [width, height]]) => {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    page.setDefaultTimeout(10_000);
    page.on("pageerror", (e) => problems.push(`${name} ${page.url()} ${e.message}`));
    page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(`${name} ${page.url()} ${m.text()}`));
    const check = makeCheck(page, name, problems);
    for (const p of pages) {
      await page.goto(BASE + p, { waitUntil: "networkidle" });
      await check(p === "/" ? "/home" : p);
    }

    // Every menu item leads to its own page and is marked as current.
    await page.goto(BASE); await page.click("text=Macəraya başla");
    const nav = page.locator("nav:visible");
    await nav.first().waitFor();
    assert.equal(await nav.count(), 1);
    for (const link of await nav.locator("a").all()) {
      await link.click();
      const href = await link.getAttribute("href");
      await nav.locator(`a[href="${href}"][aria-current="page"]`).waitFor();
      assert.equal(await nav.locator('[aria-current="page"]').count(), 1);
      assert.equal(new URL(page.url()).pathname, href);
    }

    await journey(page, BASE, check);
  }));
  assert.deepEqual(problems, []);
  console.log("ALL OK");
} catch (e) { console.error(e.message, problems); process.exitCode = 1; }
finally { await browser?.close(); await server.close(); }
