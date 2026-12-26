// Uses the app like a child would. Called by foundation.mjs for each screen size.
import assert from "node:assert/strict";

/** Works out a sum shown on the screen */
const sumOf = (s) => {
  const m = s.match(/(\d+)\s*([+−·:])\s*(\d+)/);
  if (!m) return null;
  const [a, b] = [+m[1], +m[3]];
  return m[2] === "+" ? a + b : m[2] === "−" ? a - b : m[2] === "·" ? a * b : a / b;
};

export function childOn(page) {
  const button = (text) => page.getByRole("button", { name: text, exact: true });
  const type = async (n) => { for (const d of String(n)) await button(d).click(); await button("Yoxla").click(); };
  /** Answers the multiplication question on the screen correctly */
  const solve = async () => {
    const q = (await page.locator("main h2").first().innerText()).replace(/\u00a0/g, " ");
    if (q.startsWith("Misalları")) {
      for (const l of await page.locator("main button[aria-pressed]").all()) { const v = sumOf((await l.innerText()).replace(/\u00a0/g, " ")); await l.click(); await button(String(v)).click(); }
      return;
    }
    if (q.includes("hissələrə")) { await button("8 · 5 və 8 · 2").click(); return; }
    const box = q.match(/▢ · (\d+) = (\d+)/), story = q.match(/^(\d+) .* (\d+) /);
    const a = box ? +box[2] / +box[1] : sumOf(q) ?? +story[1] * +story[2];
    if (await page.getByLabel("Cavabını yaz").count()) await type(a); else await button(String(a)).click();
  };
  return { button, type, solve };
}

export async function journey(page, BASE, check) {
  const { button, type, solve } = childOn(page);
  const menu = (href) => page.locator(`nav[aria-label="Əsas menyu"]:visible a[href="${href}"]`).click();

  // First visit: a name is required, then the dashboard greets the child.
  await menu("/ev");
  await button("Başlayaq!").click();
  await page.getByText("Əvvəlcə adını yaz.").waitFor();
  await page.getByLabel("Adın", { exact: true }).fill("Şəhrizad Əliağaqızı");
  await page.getByRole("radio", { name: "Raket" }).check({ force: true });
  await button("Başlayaq!").click();
  await page.getByRole("heading", { name: "Salam, Şəhrizad Əliağaqızı!" }).waitFor();

  // Read a lesson to the end.
  await menu("/sinif");
  await page.locator('main a[href="/sinif/riyaziyyat"]').click();
  await page.locator('main a[href$="riy-3-cedvel"]').click();
  await button("Növbəti").click(); await button("Növbəti").click(); await button("Geri").click(); await button("Növbəti").click();
  await button("Oxudum!").click();
  await page.getByRole("heading", { name: "Dərsi oxudun!" }).waitFor();
  await page.getByText("+1 ulduz").waitFor();

  // Məşq: a wrong first answer brings a hint and a second try; the score counts first answers only.
  /** lost: questions answered wrong twice. saved: wrong first, then right. */
  const mesq = async (lost, saved = []) => {
    for (let i = 1; i <= 6; i++) {
      await page.getByText(`${i} / 6`, { exact: true }).waitFor();
      if (lost.includes(i) || saved.includes(i)) {
        await type(1); await page.getByText("İpucu:").waitFor();
        if (i === 1) await check("/mesq-ipucu");
        await button("Bir də cəhd et").click(); await page.getByText("İpucu:").waitFor();
        if (i === 1) await check("/mesq-ikinci");
      }
      if (lost.includes(i)) { await type(1); await page.getByText("Düzgün cavab:").waitFor(); } else await solve();
      if (saved.includes(i)) await page.getByText("Alındı! Düşünüb tapdın.").waitFor();
      if (i === 3) await check("/mesq");
      await button(i < 6 ? "Davam et" : "Nəticəyə bax").click();
    }
  };
  await page.getByRole("link", { name: "Məşqə başla" }).click();
  await mesq([1], [5]);
  await page.getByRole("heading", { name: "6 sualdan 4 düzgün cavab" }).waitFor();
  await page.getByText("Daha 1 sualı ikinci cəhddə tapdın").waitFor();
  await page.getByText("+10 ulduz").waitFor();
  await check("/mesq-netice");
  // A weaker replay takes nothing away and pays nothing.
  await button("Yenidən məşq et").click();
  await page.getByText("Ən yaxşı nəticən: 4 / 6").waitFor();
  await mesq([1, 5], [4]);
  await page.getByText("Ulduzların səndə qalır!").waitFor();
  await page.getByRole("heading", { name: "6 sualdan 3 düzgün cavab" }).waitFor();
  assert.equal(await page.getByText(/^\+\d+ ulduz/).count(), 0);
  await button("Yenidən məşq et").click(); await mesq([]);
  await page.getByRole("heading", { name: "6 sualdan 6 düzgün cavab" }).waitFor();
  await page.getByText("Yeni rekord! Əvvəl 4 / 6 idi.").waitFor();
  await page.getByText("+5 ulduz").waitFor();
  await check("/mesq-rekord");

  // Matching and word order in another subject.
  await page.goto(BASE + "/sinif/ingilis/ing-3-yer/tapsiriq"); // an old address
  await page.waitForURL("**/ing-3-yer/mesq");
  for (const [l, r] of [["in", "içində"], ["on", "üstündə"], ["under", "altında"]]) { await button(l).click(); await button(r).click(); }
  await button("Davam et").click(); await button("in").click(); await button("Davam et").click(); await button("on").click(); await button("Davam et").click();
  for (const w of ["The", "ball", "is", "under", "the", "chair"]) await page.getByRole("group", { name: "Sözlər" }).getByRole("button", { name: w, exact: true }).click();
  await check("/sira"); await button("Yoxla").click(); await button("Davam et").click();
  await button("on").click(); await button("Bir də cəhd et").click();
  assert.ok(await button("on").isDisabled()); // the wrong option is crossed out on the second try
  await button("under").click(); await page.getByText("Alındı!").waitFor();

  // Talk with Ofi: a hint, a wrong answer that gets explained, then right answers to the end.
  await menu("/ofi");
  await page.getByRole("button", { name: /6 · 7/ }).click();
  await button("İpucu ver").click(); await page.getByText("Beş-beş say").waitFor();
  assert.ok(await button("İpucu ver").isDisabled());
  await button("11").click(); await page.getByText("toplamısan").waitFor();
  assert.equal(await button("11").count(), 0);
  await button("30").click(); await button("30 ilə 12-ni toplayaq").click();
  await button("48").click(); await page.getByText("dərsini oxu").waitFor();
  await page.getByText("+7 ulduz").waitFor(); // 2 for the talk, 5 for all missions
  await check("/sohbet");

  // Games, each played to the end.
  const openGame = async (id) => { await menu("/oyunlar"); await page.locator(`main a[href="/oyunlar/${id}"]`).click(); await button("Başla").click(); };
  await openGame("riyaziyyat");
  for (let i = 0; i < 20; i++) {
    await page.getByText(`Xal: ${i} / 20`).waitFor();
    if (i === 8) await check("/oyun-riyaziyyat");
    await button(String(sumOf(await page.locator("[data-sum]").innerText()))).click();
    if (i < 19) await page.waitForFunction(() => !document.querySelector("main button.ring-4"));
  }
  await page.getByText("Nəticən: 20 / 20").waitFor(); await page.getByText("+4 ulduz").waitFor();
  await openGame("yaddas");
  for (let p = 0; p < 6; p++) { for (const c of [0, 1]) await page.locator(`[data-pair="${p}"]`).nth(c).click(); if (p === 2) await check("/oyun-yaddas"); }
  await page.getByText("Nəticən: 20 / 20").waitFor();
  await openGame("soz");
  for (let i = 1; i <= 5; i++) {
    await page.getByText(`Söz ${i} / 5`).waitFor();
    if (i === 3) await check("/oyun-soz");
    const word = await page.locator("[data-hint]").getAttribute("data-hint");
    for (const l of word) await page.getByRole("group", { name: "Hərflər" }).locator("button:not([disabled])").filter({ hasText: new RegExp(`^${l}$`) }).first().click();
  }
  await page.getByText("Nəticən: 20 / 20").waitFor();

  // Spend stars on a hat and choose a new place; everything survives a reload.
  await menu("/macera");
  await button("Bayram papağı: 10 ulduza al").click();
  await button("Antena: geyindir").waitFor();
  await button("Bilik yolu: seç").click();
  await check("/macera-2");
  await page.goto(BASE + "/ev", { waitUntil: "networkidle" });
  assert.equal(await page.getByText("Hazırdır!").count(), 3);
  await page.getByText("1 / 364 dərs tamamlanıb").waitFor();
  await page.getByRole("heading", { name: "Səviyyə 2" }).waitFor();
  assert.match(await page.locator("main section img").first().getAttribute("src"), /signpost/);
  await check("/ev-2");
  await page.goto(BASE + "/neticeler", { waitUntil: "networkidle" });
  await page.getByText("Riyaziyyat · Məşq, nəticə 6 / 6").waitFor();
  await check("/neticeler-2");

  // Təbiət is now inside Həyat bilgisi; old addresses still lead there.
  await page.goto(BASE + "/sinif/tebiet/teb-3-bitki");
  await page.getByRole("heading", { name: "Həyat bilgisi" }).waitFor();
  await page.getByRole("heading", { name: "Materiallar və xassələri" }).waitFor();

  // Music lessons play tunes, and the metallophone can be played.
  await page.goto(BASE + "/sinif/musiqi/mus-3-bayram", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Dinlə", exact: true }).click();
  await page.getByRole("button", { name: "Dayandır" }).click();
  await page.getByRole("button", { name: "Dinlə", exact: true }).click();
  await page.getByRole("button", { name: "Dayandır" }).waitFor();
  await page.getByRole("button", { name: "Dinlə", exact: true }).waitFor(); // the tune ends by itself
  await page.getByRole("button", { name: "Növbəti" }).click();
  assert.equal(await page.getByRole("group", { name: "Metallofon" }).getByRole("button").count(), 8);
  await page.getByRole("button", { name: "sol", exact: true }).click();
  await check("/metallofon");

  // Art lessons: mixing paints and making a symmetric carpet pattern.
  await page.goto(BASE + "/sinif/incesenet/inc-3-reng", { waitUntil: "networkidle" });
  for (let k = 0; k < 2; k++) { await page.getByRole("button", { name: "Növbəti" }).click(); await page.waitForTimeout(300); }
  await page.getByRole("button", { name: "göy", exact: true }).click();
  await page.getByRole("group", { name: "Boya qarışdıran" }).getByText("yaşıl").waitFor();
  await check("/boyalar");
  await page.goto(BASE + "/sinif/incesenet/inc-3-xalca", { waitUntil: "networkidle" });
  for (let k = 0; k < 3; k++) { await page.getByRole("button", { name: "Növbəti" }).click(); await page.waitForTimeout(300); }
  await page.getByRole("button", { name: "1-ci sıra, 1-ci ilmə" }).click();
  assert.equal(await page.getByRole("button", { name: /ilmə, qırmızı/ }).count(), 4);
  await check("/xalca-lovhesi");

  // The site is for children only: no parent area, sign-in or links to them.
  for (const p of ["/", "/ev", "/neticeler", "/profil"]) {
    await page.goto(BASE + p, { waitUntil: "networkidle" });
    assert.equal(await page.locator('a[href*="valideyn"], a[href*="giris"], a[href*="admin"]').count(), 0);
    assert.doesNotMatch(await page.locator("body").innerText(), /valideyn/i);
  }
  await page.goto(BASE + "/valideyn");
  await page.getByRole("heading", { name: "Bu səhifəni tapa bilmədim" }).waitFor();
}
