// Layout checks shared by the browser tests. SHOTS=folder saves a screenshot of every checked page.
import path from "node:path";

export const makeCheck = (page, name, problems) => async (label) => {
  const r = await page.evaluate(() => ({
    over: document.documentElement.scrollWidth - innerWidth,
    h1: document.querySelectorAll("h1").length,
    broken: [...document.images].filter((i) => !i.naturalWidth).length,
    logoCut: [...document.querySelectorAll("[data-wordmark]")].filter((s) => { const b = s.querySelector("text").getBBox(); return b.x + b.width > s.viewBox.baseVal.width - 2; }).length,
    fonts: [...document.fonts].filter((f) => f.status === "error").length,
  }));
  if (r.over > 0 || r.h1 !== 1 || r.broken || r.logoCut || r.fonts) problems.push(`${name} ${label} ${JSON.stringify(r)}`);
  if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, `${name}${label.replaceAll("/", "-")}.png`), fullPage: true });
};
