import type { Kit, Task } from "./kit.ts";
import { ABC, cap, clues, COLOR, from, NAMES, nFrom, nIs, nTh, nTo, of, orders, row, SHAPE, some, things, until, named, type Clue, type Level } from "./logic-kit.ts";

// ---------- 1. Qanunauyğunluqlar ----------
const series = (l: (number | string)[]) => [...l, "❓"].join(", ");
const PATTERNS: Level[] = [
  { id: "qanun", title: "Rəngli muncuqlar", see: "{sira_cr0_cr0_sb0_cr0_cr0_sb0_cr0_q}", tip: "Təkrarlanan hissəni tap. Burada iki dairə və bir kvadrat təkrarlanır. Hissəni barmağınla ayır, sonra davam etdir.", make: (k) => [() => {
    const [a, b, c, x] = things(k, 4), unit = k.one([[a, b, c], [a, a, b], [a, b, b], [a, b, a, c], [a, a, b, b]]), len = unit.length * 2 + k.int(0, unit.length === 3 ? 2 : 1), at = (i: number) => unit[i % unit.length];
    return k.c("Muncuqları davam etdir. Növbəti hansıdır?", row(at(len)), [a, b, c, x].map((t) => row(t)), `Bu hissə təkrarlanır: ${unit.map(named).join(", ")}.`, { v: row(...Array.from({ length: len }, (_, i) => at(i)), "q") });
  }] },
  { id: "addim", title: "Ədəd pillələri", see: "24, 31, 38, 45, ❓", tip: "Qonşu ədədlərin fərqini tap. Burada hər addım 7-dir: 45 + 7 = 52. Sıra azala da bilər, onda çıxırıq.", make: (k) => [() => {
    const d = k.one([4, 6, 7, 8, 9, 11, 12, 15, 25]), a = k.int(12, 90);
    return k.n("Növbəti ədədi tap.", a + 4 * d, `Hər ədəd ${d} artır: ${a + 3 * d} + ${d} = ${a + 4 * d}.`, { v: series([0, 1, 2, 3].map((i) => a + i * d)) });
  }, () => {
    const d = k.one([4, 6, 7, 8, 9, 11, 12, 15]), a = k.int(70, 200);
    return k.n("Sıra enir. Növbəti ədəd neçədir?", a - 4 * d, `Hər ədəd ${d} azalır: ${a - 3 * d} − ${d} = ${a - 4 * d}.`, { v: series([0, 1, 2, 3].map((i) => a - i * d)) });
  }] },
  { id: "itmis", title: "Ortadan itən ədəd", see: "15, 23, ❓, 39, 47", tip: "Əvvəlcə yanaşı duran iki ədədə bax: 15 və 23, fərq 8-dir. Sonra yoxla: 23 + 8 = 31, 31 + 8 = 39. Alındı!", make: (k) => [() => {
    const down = k.flip(), d = k.int(4, 15) * (down ? -1 : 1), a = down ? k.int(75, 150) : k.int(8, 80), at = k.int(1, 3), l = [0, 1, 2, 3, 4].map((i) => a + i * d);
    return k.n("Hansı ədəd itib?", l[at], `Addım ${Math.abs(d)} ${down ? "azalır" : "artır"}: ${l.join(", ")}.`, { v: l.map((x, i) => (i === at ? "❓" : x)).join(", ") });
  }] },
  { id: "oxlar", title: "Fırlanan oxlar", see: "{sira_ap0_ap2_ap4_ap6_q}", tip: "Ox hər dəfə eyni qədər fırlanır. Burada hər dəfə saat əqrəbi kimi dörddəbir dövr edir. Növbəti ox yenə yuxarı baxacaq.", make: (k) => [() => {
    const s = k.one(["a", "f"]), c = k.one(Object.keys(COLOR)), d = k.one([1, 2, 3, 5, 6, 7]), a = k.int(0, 7), at = (i: number) => `${s}${c}${(a + i * d) % 8}`, right = at(4);
    const wrong = some(k, [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `${s}${c}${i}`).filter((x) => x !== right), 3);
    return k.c("Fiqur hər dəfə eyni qədər fırlanır. Növbəti hansıdır?", row(right), wrong.map((x) => row(x)), `Fiqur hər dəfə ${d < 5 ? "saat əqrəbi istiqamətində" : "saat əqrəbinin əksinə"} ${["", "səkkizdəbir", "dörddəbir", "səkkizdə üç"][Math.min(d, 8 - d)]} dövr edir.`, { v: row(at(0), at(1), at(2), at(3), "q") });
  }] },
  { id: "herf", title: "Tullanan hərflər", see: "A, C, D, Ə, ❓\nA B C Ç D E Ə F G Ğ", tip: "Hərflər əlifbada tullana-tullana gedir. Əlifbanı pıçılda və neçə hərf ötürüldüyünü say. Burada hər dəfə bir hərf ötürülür, növbəti G-dir.", make: (k) => [() => {
    const d = k.int(2, 3), a = k.int(0, 31 - 4 * d), l = [0, 1, 2, 3].map((i) => ABC[a + i * d]), i = a + 4 * d;
    return k.c("Hərflər əlifba ilə tullanır. Növbəti hansıdır?", ABC[i], [ABC[i - 1], ABC[i + 1] ?? ABC[i - 2], ABC[i - 3]], `Hər dəfə ${d - 1} hərf ötürülür: ${ABC.slice(i - d, i + 1).join(", ")}.`, { v: series(l) });
  }] },
  { id: "boyuyen", title: "Böyüyən addım", see: "3, 5, 8, 12, ❓", tip: "Bəzən addımın özü də dəyişir. Burada +2, +3, +4 gedir, növbəti addım +5-dir: 12 + 5 = 17. Ədədlər çox sürətlə böyüyürsə, vurmanı yoxla.", make: (k) => [() => {
    const a = k.int(2, 20), s = k.int(2, 5), g = k.int(1, 3), l = [a]; for (let i = 0; i < 4; i++) l.push(l[i] + s + i * g);
    return k.n("Addım böyüyür. Növbəti ədəd neçədir?", l[4], `Addımlar: +${s}, +${s + g}, +${s + 2 * g}, sonra +${s + 3 * g}. ${l[3]} + ${s + 3 * g} = ${l[4]}.`, { v: series(l.slice(0, 4)) });
  }, () => {
    const m = k.int(2, 3), a = k.int(2, m === 2 ? 12 : 5), l = [0, 1, 2, 3, 4].map((i) => a * m ** i);
    return k.flip() ? k.n("Ədədlər sürətlə böyüyür! Növbəti neçədir?", l[4], `Hər ədəd əvvəlkindən ${m} dəfə böyükdür: ${l[3]} · ${m} = ${l[4]}.`, { v: series(l.slice(0, 4)) })
      : k.n("Ədədlər sürətlə kiçilir! Növbəti neçədir?", l[0], `Hər ədəd əvvəlkindən ${m} dəfə kiçikdir: ${l[1]} : ${m} = ${l[0]}.`, { v: series(l.slice(1).reverse()) });
  }] },
  { id: "cutsira", title: "İki sıra bir yerdə", see: "5, 40, 8, 36, 11, 32, ❓", tip: "Ədədlər gah böyük, gah kiçikdirsə, deməli iki sıra qarışıb. Ədədlərə birdən-birə yox, bir-birini ötürərək bax: 5, 8, 11, sonra 14.", make: (k) => [() => {
    const a = k.int(2, 15), d = k.int(2, 6), b = k.int(50, 80), e = k.int(2, 9), more = k.flip(), l = [0, 1, 2, 3].flatMap((i) => [a + i * d, b - i * e]), n = more ? 7 : 6;
    return k.n("Burada iki sıra qarışıb. Növbəti ədədi tap.", l[n], `Birinci sıra: ${[0, 2, 4, 6].map((i) => l[i]).join(", ")}. İkinci sıra: ${[1, 3, 5, 7].slice(0, more ? 4 : 3).map((i) => l[i]).join(", ")}.`, { v: series(l.slice(0, n)) });
  }] },
  { id: "rengforma", title: "Rəng və forma", see: "{sira_cr0_sb0_tr0_cb0_sr0_q}", tip: "Rəngə və formaya ayrı-ayrı bax. Rənglər: qırmızı, göy, qırmızı, göy... Formalar: dairə, kvadrat, üçbucaq... Sonra ikisini birləşdir: göy üçbucaq!", make: (k) => [() => {
    const s = some(k, Object.keys(SHAPE), 3), c = some(k, Object.keys(COLOR), 3), two = k.flip(), at = (i: number) => (two ? `${s[i % 3]}${c[i % 2]}0` : `${s[i % 2]}${c[i % 3]}0`), right = at(5);
    return k.c("Rəngin öz sırası var, formanın öz sırası. Növbəti hansıdır?", row(right), some(k, [at(0), at(1), at(2), at(3), at(4)], 3).map((x) => row(x)), `Növbəti forma ${SHAPE[right[0]]}, növbəti rəng ${COLOR[right[1]]} olmalıdır.`, { v: row(at(0), at(1), at(2), at(3), at(4), "q") });
  }] },
  { id: "uzaq", title: "Uzaqdakı muncuq", see: "{sira_cr0_sb0_ty0_cr0_sb0_ty0} ...", tip: "20-ci muncuğu tapmaq üçün hamısını çəkmək lazım deyil. Hissədə 3 muncuq var. 20 : 3 = 6 (qalıq 2). Qalıq 2-dirsə, cavab hissənin 2-ci muncuğudur. Qalıq yoxdursa, axırıncıdır.", make: (k) => [() => {
    const len = k.int(3, 5), u = things(k, len), n = k.int(len * 3, 40), q = Math.floor(n / len), m = n % len;
    return k.c(`Sıra belə davam edir. ${nTh(n)} fiqur hansıdır?`, row(u[(n - 1) % len]), some(k, u.filter((_, i) => i !== (n - 1) % len), 3).map((x) => row(x)), m ? `${n} : ${len} = ${q} (qalıq ${m}). Hissənin ${nTh(m)} fiquru.` : `${n} : ${len} = ${q}, qalıq yoxdur. Hissənin axırıncı fiquru.`, { v: `${row(...u)} ${row(...u)} ...` });
  }] },
  { id: "masin", title: "Sehrli maşın", see: "⚙️\n2 → 7\n3 → 10\n5 → 16", tip: "Maşına ədəd atırsan, başqa ədəd çıxır. Əvvəl vurmanı yoxla, sonra düzəliş et: 2 · 3 + 1 = 7, 3 · 3 + 1 = 10, 5 · 3 + 1 = 16. Qayda bütün sətirlərə uyğun olmalıdır.", make: (k) => [() => {
    const m = k.int(2, 6), d = k.one([-3, -2, -1, 1, 2, 3, 4, 5]), xs = some(k, [2, 3, 4, 5, 6, 7, 8, 9, 10], 4), g = (x: number) => x * m + d, [a, b, c] = xs.slice(0, 3).sort((x, y) => x - y), rule = `· ${m} ${d < 0 ? "−" : "+"} ${Math.abs(d)}`;
    return k.n("Maşının qaydasını tap. Sual işarəsinin yerində hansı ədəd olmalıdır?", g(xs[3]), `Qayda: ədəd ${rule}. ${xs[3]} ${rule} = ${g(xs[3])}.`, { v: [a, b, c].map((x) => `${x} → ${g(x)}`).join("\n") + `\n${xs[3]} → ?` });
  }] },
];

// ---------- 2. Detektiv ipucları ----------
const KIDS = ["Aysu", "Tural", "Lalə"];
const RELATION = [["ağırdır", "yüngüldür", "ağır", "yüngül"], ["hündürdür", "alçaqdır", "hündür", "alçaq"], ["sürətlidir", "yavaşdır", "sürətli", "yavaş"], ["güclüdür", "zəifdir", "güclü", "zəif"]];
const BEASTS = ["Fil", "Ayı", "At", "Canavar", "Tülkü", "Dovşan", "Kirpi", "Siçan"];
/** Clues of a line: every neighbour pair, told from either side */
const chain = (k: Kit, l: string[], r: string[]) => k.r.shuffle(l.slice(1).map((b, i) => (k.flip() ? `${l[i]} ${from(b.toLowerCase())} ${r[0]}.` : `${b} ${from(l[i].toLowerCase())} ${r[1]}.`))).join(" ");
const BOXES = [["Qırmızı", "🔴"], ["Göy", "🔵"], ["Sarı", "🟡"]];
/** Three speakers, one of the three is the answer and exactly one speaks the truth */
const truth = (k: Kit, who: string[], say: (me: number, about: number, yes: boolean) => string) => until(() => {
  const s = [0, 1, 2].map((me) => ({ me, about: k.int(0, 2), yes: k.flip() })), fits = [0, 1, 2].map((x) => s.filter((c) => (c.about === x) === c.yes)), good = [0, 1, 2].filter((x) => fits[x].length === 1);
  return good.length === 1 && new Set(s.map((c) => c.about)).size > 1 && { lines: s.map((c) => say(c.me, c.about, c.yes)), at: good[0], honest: who[fits[good[0]][0].me] };
});
const CHOICES = [
  { all: "Hərə bir heyvan saxlayır.", one: ["pişik", "it", "dovşan"], art: ["🐱", "🐶", "🐰"], yes: "saxlayır", no: "saxlamır" }, { all: "Hərə bir meyvə yeyir.", one: ["alma", "armud", "banan"], art: ["🍎", "🍐", "🍌"], yes: "yeyir", no: "yemir" },
  { all: "Hərə bir oyun oynayır.", one: ["şahmat", "futbol", "tennis"], art: ["♟️", "⚽", "🎾"], yes: "oynayır", no: "oynamır" }, { all: "Hərə bir şey sürür.", one: ["velosiped", "skuter", "maşın"], art: ["🚲", "🛴", "🚗"], yes: "sürür", no: "sürmür" },
  { all: "Hərə bir alətdə çalır.", one: ["tar", "piano", "skripka"], art: ["🎵", "🎹", "🎻"], yes: "çalır", no: "çalmır" },
];
const digits = (x: number) => [Math.floor(x / 10), x % 10];
const TWO = Array.from({ length: 90 }, (_, i) => i + 10);
const DETECTIVE: Level[] = [
  { id: "sira3", title: "Meşə yarışı", see: "🐘 > 🐻 > 🐭", tip: "İpuclarını qısa yaz: fil > ayı, ayı > siçan. Deməli fil > ayı > siçan. İndi hər suala cavab verə bilərsən!", make: (k) => [() => {
    const l = some(k, BEASTS, 3), r = k.one(RELATION), low = k.flip();
    return k.c(`Bu nağılda hər şey ola bilər! ${chain(k, l, r)} Ən ${low ? r[3] : r[2]} kimdir?`, l[low ? 2 : 0], l, `Sıra belədir: ${l.join(", ")} (ən ${r[2]} olandan ən ${r[3]} olana).`);
  }] },
  { id: "secim", title: "Gizlənən fiqur", see: "{sira_cr0_cb0k_sr0k_tb0}", tip: "Hər ipucu nəyisə silir. \"Dairə deyil\" deyilirsə, bütün dairələri sil. Axırda bir fiqur qalır, odur!", make: (k) => [() => until(() => {
    const s = some(k, Object.keys(SHAPE), 3), c = some(k, Object.keys(COLOR), 3), all = until(() => { const l = [0, 1, 2, 3].map(() => `${k.one(s)}${k.one(c)}0${k.one(["", "k"])}`); return new Set(l).size === 4 && l; }), t = k.one(all);
    const pool: Clue<string>[] = [...s.map((x): Clue<string> => [`${cap(SHAPE[x])} deyil.`, (y) => y[0] !== x]), ...c.map((x): Clue<string> => [`${cap(COLOR[x])} deyil.`, (y) => y[1] !== x]), ["Kiçikdir.", (y) => y.endsWith("k")], ["Böyükdür.", (y) => !y.endsWith("k")]];
    const text = clues(k, all, t, pool);
    return !!text && k.c(`Ofi bir fiquru gizlədib. ${text} Hansıdır?`, row(t), all.map((x) => row(x)), "Uyğun olmayanları bir-bir silirik, yalnız biri qalır.", { v: row(...all) });
  })] },
  { id: "sira4", title: "Dördünü düz", see: "A > B, B > C, C > D", tip: "Əvvəl ən böyüyü tap: heç kim ondan böyük deyil. Sonra onun ardınca gələni axtar. Cümlələr qarışıq gələ bilər, tələsmə.", make: (k) => [() => {
    const l = some(k, BEASTS, 4), r = k.one(RELATION);
    return k.o(`Nağıl meşəsində: ${chain(k, l, r)} Ən ${r[2]} olandan ən ${r[3]} olana düz.`, l, `Düzgün sıra: ${l.join(", ")}.`);
  }] },
  { id: "kimin", title: "Kimə nə düşdü?", see: "🐱 🐶 🐰", tip: "Əvvəl haqqında ən çox şey bilinən uşaqdan başla. Ona iki şey uyğun deyilsə, üçüncü onundur. Qalan iki uşaq üçün iş asanlaşır.", make: (k) => [() => {
    const s = k.one(CHOICES), [a, b, c] = some(k, NAMES, 3), [x, y, z] = k.r.shuffle([0, 1, 2]), w = (i: number) => s.one[i], hint = k.r.shuffle([`${a} nə ${w(y)}, nə də ${w(z)} ${s.yes}.`, `${b} ${w(z)} ${s.no}.`]).join(" ");
    return k.m(`${s.all} ${hint} Birləşdir!`, k.r.shuffle([[a, x], [b, y], [c, z]] as [string, number][]).map(([n, i]) => [n, `${s.art[i]} ${w(i)}`]), `${a}: ${w(x)}. ${b}: ${w(y)}. ${c}: ${w(z)}.`);
  }] },
  { id: "gizliaded", title: "Gizli ədəd", see: "24 ❌ 35 ❌ 48 ✅", tip: "Hər cavabı ipucları ilə yoxla. Biri belə uyğun gəlmirsə, o ədədi sil. Yalnız bir ədəd bütün ipuclarına uyğundur.", make: (k) => [() => {
    const x = k.int(21, 89), [t, o] = digits(x), even = x % 2 === 0, s = t + o, lim = Math.max(10, (t - k.int(0, 1)) * 10 - 1), over: Clue<number> = [`${nFrom(lim)} böyükdür`, (y) => y > lim], par: Clue<number> = [even ? "cütdür" : "təkdir", (y) => y % 2 === x % 2], sum: Clue<number> = [`rəqəmlərinin cəmi ${nIs(s)}`, (y) => digits(y)[0] + digits(y)[1] === s], all = [over, par, sum];
    const wrong = all.map((c) => { const l = TWO.filter((y) => !c[1](y) && all.every((d) => d === c || d[1](y))); return l.length ? k.one(l) : k.one(TWO.filter((y) => !c[1](y))); });
    return k.c(`Mən ikirəqəmli ədədəm. Bu ədəd ${all.map((c) => c[0]).join(", ")}. Mən kiməm?`, String(x), wrong.map(String), `${t} + ${o} = ${s}, ${x} > ${lim} və ${x} ${even ? "cütdür" : "təkdir"}.`);
  }] },
  { id: "cedvel", title: "Detektiv cədvəli", see: "{ipucu_0_ynnnqqnqq}", tip: "✕ \"yox\", ✓ \"hə\" deməkdir. Bir uşağın iki ✕ işarəsi varsa, üçüncü onundur. Onda həmin sütunda o biri uşaqlara ✕ qoyuruq.", make: (k) => [() => {
    const set = k.int(0, 3), cols = [["🐱", "🐶", "🐰"], ["🍎", "🍌", "🍇"], ["⚽", "🎨", "🎹"], ["🚲", "🛴", "🛹"]][set], has = k.r.shuffle([0, 1, 2]), [a, b, c] = k.r.shuffle([0, 1, 2]), marks = Array<string>(9).fill("q");
    marks[a * 3 + has[b]] = marks[a * 3 + has[c]] = "n"; marks[b * 3 + has[c]] = "n";
    const ask = k.one([b, c]);
    return k.c(`Hər uşağın seçimi başqadır. ${of(KIDS[ask])} seçimi hansıdır?`, cols[has[ask]], cols, `${KIDS[a]}: ${cols[has[a]]}. ${KIDS[b]}: ${cols[has[b]]}. ${KIDS[c]}: ${cols[has[c]]}.`, { v: `{ipucu_${set}_${marks.join("")}}` });
  }] },
  { id: "oturmaq", title: "Kim harada oturub?", see: "🪑 🪑 🪑 🪑", tip: "Dörd xana çək. Əvvəl yeri dəqiq bilinəni yaz. \"Düz sağında\" yanaşı oturur deməkdir. Sonra qalanlar öz yerini tapır.", make: (k) => {
    const make = () => until(() => {
      const l = some(k, NAMES, 4), pool: Clue<string[]>[] = l.flatMap((a) => [[`${a} ən solda oturub.`, (p) => p[0] === a], [`${a} ən sağda oturub.`, (p) => p[3] === a], ...l.filter((b) => b !== a).flatMap((b): Clue<string[]>[] => [[`${a} ${of(b)} düz sağında oturub.`, (p) => p.indexOf(a) === p.indexOf(b) + 1], [`${a} ${b} ilə yanaşı deyil.`, (p) => Math.abs(p.indexOf(a) - p.indexOf(b)) > 1]])]);
      const text = clues(k, orders(l), l, pool, 4);
      return !!text && { l, text };
    });
    return [() => { const { l, text } = make(); return k.o(`${text} Uşaqları soldan sağa düz.`, l, `Soldan sağa: ${l.join(", ")}.`); }, () => { const { l, text } = make(), i = k.int(0, 3); return k.c(`Dörd dost sıra ilə oturub. ${text} Soldan ${nTh(i + 1)} kimdir?`, l[i], l, `Soldan sağa: ${l.join(", ")}.`); }];
  } },
  { id: "yazi", title: "Yalançı yazılar", see: "🔴 🔵 🟡\n🗝️", tip: "Üç yazıdan yalnız biri doğrudur. Fərz et ki, xəzinə qırmızı qutudadır, və doğru yazıları say. Say 1 çıxsa, tapdın! Çıxmasa, növbəti qutunu yoxla.", make: (k) => [() => {
    const w = BOXES.map((b) => b[0]), t = truth(k, w, (me, a, yes) => `${BOXES[me][1]} "Xəzinə ${me === a ? `burada${yes ? "dır" : " deyil"}` : `${w[a].toLowerCase()} qutuda${yes ? "dır" : " deyil"}`}"`);
    return k.c("Üç yazıdan yalnız biri doğrudur. Xəzinə hansı qutudadır?", w[t.at], w, `Xəzinə ${w[t.at].toLowerCase()} qutudadırsa, yalnız ${t.honest.toLowerCase()} qutunun yazısı doğrudur. Başqa qutuda belə alınmır.`, { v: t.lines.join("\n") });
  }] },
  { id: "ededdetektiv", title: "Ədəd detektivi", see: "🔎 7 3", tip: "Ən güclü ipucudan başla: hansı ən az ədəd saxlayır? Məsələn, rəqəmlərinin cəmi 10 olanları yaz: 19, 28, 37, 46... Sonra o biri ipucları ilə sil.", make: (k) => [() => until(() => {
    const x = k.int(12, 98), [t, o] = digits(x), a = Math.floor(x / 10) * 10 - k.int(1, 9), z = Math.min(99, a + k.int(14, 25));
    if (t === o || !o || a < 10) return;
    const pool: Clue<number>[] = [[`Rəqəmlərimin cəmi ${nIs(t + o)}.`, (y) => digits(y)[0] + digits(y)[1] === t + o], t > o ? [`Onluğum təkliyimdən ${t - o} çoxdur.`, (y) => digits(y)[0] - digits(y)[1] === t - o] : [`Təkliyim onluğumdan ${o - t} çoxdur.`, (y) => digits(y)[1] - digits(y)[0] === o - t], ["Cütəm.", (y) => y % 2 === 0], ["Təkəm.", (y) => y % 2 === 1], [`${nTo(5)} bölünürəm.`, (y) => y % 5 === 0], [`${nTo(3)} bölünürəm.`, (y) => y % 3 === 0], [`${a} ilə ${z} arasındayam.`, (y) => y > a && y < z]];
    const text = clues(k, TWO, x, pool, 4, 3);
    return !!text && k.n(`Mən ikirəqəmli ədədəm. ${text} Məni tap!`, x, `Bütün ipuclarına yalnız ${x} uyğundur: rəqəmləri ${t} və ${o}, cəmi ${t + o}.`);
  })] },
  { id: "tort", title: "Tortu kim yeyib?", see: "🍰 ❓ 🕵️", tip: "Üç dostdan yalnız biri düz deyir. Hər dəfə fərz et: \"Bəlkə bunu Aysu edib?\" və düz danışanları say. Düz bir nəfər qalırsa, sirr açıldı!", make: (k) => [() => {
    const w = some(k, NAMES, 3), [what, did, didnt, i, inot] = k.one([["Tortu kim yeyib?", "yeyib", "yeməyib", "yemişəm", "yeməmişəm"], ["Topu kim gizlədib?", "gizlədib", "gizlətməyib", "gizlətmişəm", "gizlətməmişəm"], ["Pəncərəni kim açıb?", "açıb", "açmayıb", "açmışam", "açmamışam"], ["Şəkli kim çəkib?", "çəkib", "çəkməyib", "çəkmişəm", "çəkməmişəm"]]);
    const t = truth(k, w, (me, a, yes) => `${w[me]}: "${me === a ? `Mən ${yes ? i : inot}` : `${w[a]} ${yes ? did : didnt}`}"`);
    return k.c(`${what} Üç dostdan yalnız biri düz deyir.`, w[t.at], w, `Bunu ${w[t.at]} edibsə, yalnız ${t.honest} düz deyir. Başqa cür ya iki nəfər düz deyir, ya da heç kim.`, { v: t.lines.join("\n") });
  }] },
];

// ---------- 3. Qruplar və Venn ----------
const GROUPS: [is: string, words: string[]][] = [["meyvədir", ["alma", "armud", "gilas", "banan", "nar"]], ["tərəvəzdir", ["kök", "kartof", "kələm", "soğan", "turp"]], ["ev heyvanıdır", ["inək", "qoyun", "keçi", "camış"]], ["vəhşi heyvandır", ["canavar", "ayı", "tülkü", "şir", "pələng"]], ["quşdur", ["sərçə", "qartal", "leylək", "göyərçin"]], ["nəqliyyatdır", ["avtobus", "qatar", "gəmi", "təyyarə"]], ["fəsildir", ["yaz", "yay", "payız", "qış"]], ["musiqi alətidir", ["tar", "kamança", "saz", "piano"]], ["həşəratdır", ["arı", "qarışqa", "kəpənək", "milçək"]], ["peşədir", ["həkim", "aşpaz", "rəssam", "dərzi"]], ["geyimdir", ["köynək", "şalvar", "papaq", "palto"]], ["mebeldir", ["stol", "stul", "şkaf", "divan"]]];
const PROPS: [yes: string, no: string, fits: (x: number) => boolean][] = [["cütdür", "təkdir", (x) => x % 2 === 0], ["təkdir", "cütdür", (x) => x % 2 === 1], ["5-ə bölünür", "5-ə bölünmür", (x) => x % 5 === 0], ["3-ə bölünür", "3-ə bölünmür", (x) => x % 3 === 0], ["birrəqəmlidir", "ikirəqəmlidir", (x) => x < 10], ["ikirəqəmlidir", "birrəqəmlidir", (x) => x > 9], ["eyni rəqəmlərlə yazılır", "fərqli rəqəmlərlə yazılır", (x) => x > 9 && x % 11 === 0], ["9-a bölünür", "9-a bölünmür", (x) => x % 9 === 0], ["7-yə bölünür", "7-yə bölünmür", (x) => x % 7 === 0]];
const LIKES = [["futbol", "futbolu", "şahmat", "şahmatı"], ["rəqs", "rəqsi", "musiqi", "musiqini"], ["alma", "almanı", "banan", "bananı"], ["pişik", "pişikləri", "it", "itləri"], ["dəniz", "dənizi", "dağ", "dağları"]];
const RULES: [set: string, is: string, fits: (x: number) => boolean][] = [["cüt ədədlər", "cütdür", (x) => x % 2 === 0], ["5-ə bölünənlər", "5-ə bölünür", (x) => x % 5 === 0], ["3-ə bölünənlər", "3-ə bölünür", (x) => x % 3 === 0], ["30-dan böyüklər", "30-dan böyükdür", (x) => x > 30], ["9-a bölünənlər", "9-a bölünür", (x) => x % 9 === 0], ["50-dən kiçiklər", "50-dən kiçikdir", (x) => x < 50]];
const isColor: Record<string, string> = { r: "qırmızıdır", b: "göydür", g: "yaşıldır", y: "sarıdır", p: "bənövşəyidir", o: "narıncıdır" };
const plural: Record<string, string> = { c: "dairələr", s: "kvadratlar", t: "üçbucaqlar", d: "romblar", u: "ulduzlar", h: "ürəklər" };
const FANTASY = [["zumzumlar", "zumzumdur", "zumzum"], ["pupular", "pupudur", "pupu"], ["tintinlər", "tintindir", "tintin"], ["balballar", "balbaldır", "balbal"]], PETS = ["Pipi", "Kiki", "Momo", "Zuzu"];
const DOES = [["göydür", "göy deyil"], ["uçur", "uçmur"], ["mahnı oxuyur", "mahnı oxumur"], ["dondurma sevir", "dondurma sevmir"], ["suda yaşayır", "suda yaşamır"]];
const VENN: Level[] = [
  { id: "artiq", title: "Artıq olanı tap", see: "🍎 🍐 🍌 🥕", tip: "Əvvəlcə soruş: bunların üçünü nə birləşdirir? Alma, armud və banan meyvədir, kök isə tərəvəzdir. Fikrini həmişə \"çünki\" ilə izah et.", make: (k) => [() => {
    const [a, b] = some(k, GROUPS, 2), w = some(k, a[1], 3), x = k.one(b[1]);
    return k.c("Artıq olanı tap.", x, w, `${cap(w.join(", "))}: hamısı ${a[0]}. ${cap(x)} isə ${b[0]}.`);
  }] },
  { id: "artiqeded", title: "Yad ədəd", see: "12, 18, 25, 36", tip: "Suallar ver: cütdür, yoxsa tək? 5-ə bölünür? Neçə rəqəmi var? Üç ədəd eyni cavabı verirsə, dördüncü yaddır. Burada 25 tək ədəddir.", make: (k) => [() => until(() => {
    const p = k.one(PROPS), good = TWO.concat([2, 3, 4, 5, 6, 7, 8, 9]).filter((x) => x < 80 && p[2](x)), bad = TWO.concat([2, 3, 4, 5, 6, 7, 8, 9]).filter((x) => x < 80 && !p[2](x)), l = some(k, good, 3), x = k.one(bad), all = [...l, x];
    // no other rule may point to another number
    if (PROPS.some((o) => { const yes = all.filter(o[2]); return (yes.length === 1 && yes[0] !== x) || (yes.length === 3 && !yes.every((y) => y !== x)); })) return;
    return k.c("Bir ədəd bu qrupa yaddır. Hansı?", String(x), l.map(String), `${l.join(", ")}: hər biri ${p[0]}. ${x} isə ${p[1]}.`);
  })] },
  { id: "qrup", title: "Sirli klub", see: "{sira_cr0_sr0_tr0}", tip: "Klubun üzvləri nə ilə oxşardır: rəngi, forması, yoxsa ölçüsü? Burada hamısı qırmızıdır, deməli kluba yalnız qırmızı fiqur girə bilər.", make: (k) => [() => {
    const s = k.r.shuffle(Object.keys(SHAPE)), c = k.r.shuffle(Object.keys(COLOR)), by = k.int(0, 2);
    const [club, right, wrong, why] = by === 0 ? [[0, 1, 2].map((i) => `${s[i]}${c[0]}0`), `${s[3]}${c[0]}0`, [`${s[0]}${c[1]}0`, `${s[1]}${c[2]}0`, `${s[4]}${c[3]}0`], `Üzvlərin hamısı ${COLOR[c[0]]} rəngdədir.`]
      : by === 1 ? [[0, 1, 2].map((i) => `${s[0]}${c[i]}0`), `${s[0]}${c[3]}0`, [`${s[1]}${c[0]}0`, `${s[2]}${c[1]}0`, `${s[3]}${c[2]}0`], `Üzvlərin hamısı eyni formadadır: ${SHAPE[s[0]]}.`]
        : [[0, 1, 2].map((i) => `${s[i]}${c[i]}0k`), `${s[3]}${c[3]}0k`, [`${s[0]}${c[0]}0`, `${s[1]}${c[2]}0`, `${s[4]}${c[4]}0`], "Üzvlərin rəngi və forması müxtəlifdir, amma hamısı kiçikdir."];
    return k.c("Bunlar bir klubun üzvləridir. Kluba daha kim girə bilər?", row(right), wrong.map((x) => row(x)), why, { v: row(...club) });
  }] },
  { id: "venn", title: "Venn dairələri", see: "{venn_5_3_4}", tip: "Ortadakı 3 uşaq hər iki dairəyə aiddir. Qırmızı dairədə cəmi 5 + 3 = 8 uşaq var, göydə isə 3 + 4 = 7. Sağ və sol hissələr \"yalnız\" deməkdir.", make: (k) => [() => {
    const [a, b, c] = [k.int(4, 15), k.int(2, 9), k.int(4, 15)], [x, xi, y, yi] = k.one(LIKES), [q, n, e] = k.one([[`${cap(xi)} cəmi neçə uşaq sevir?`, a + b, `Bütün qırmızı dairə: ${a} + ${b} = ${a + b}.`], [`${cap(yi)} cəmi neçə uşaq sevir?`, b + c, `Bütün göy dairə: ${b} + ${c} = ${b + c}.`], [`Yalnız ${xi} neçə uşaq sevir?`, a, "Qırmızı dairənin göy dairəyə girməyən hissəsinə bax."], ["Dairələrdə cəmi neçə uşaq var?", a + b + c, `${a} + ${b} + ${c} = ${a + b + c}.`], ["Yalnız birini neçə uşaq sevir?", a + c, `Ortanı saymırıq: ${a} + ${c} = ${a + c}.`]] as [string, number, string][]);
    return k.n(`Qırmızı dairə: ${x}. Göy dairə: ${y}. ${q}`, n, e, { v: `{venn_${a}_${b}_${c}}` });
  }] },
  { id: "bolme", title: "Hansı bölməyə?", see: "{venn_0_q_0}", tip: "İki sual ver: qırmızıya uyğundur? Göyə uyğundur? İki \"hə\" ortadır. Bir \"hə\" yalnız bir dairədir. İki \"yox\" isə dairələrin kənarıdır.", make: (k) => [() => until(() => {
    const [a, b] = some(k, RULES, 2), want = k.int(0, 3), x = some(k, TWO, 90).find((y) => Number(a[2](y)) + 2 * Number(b[2](y)) === want), o = ["Dairələrin kənarına", "Yalnız qırmızıya", "Yalnız göyə", "Ortaya"];
    return !!x && k.c(`Qırmızı dairə: ${a[0]}. Göy dairə: ${b[0]}. ${x} hara yazılır?`, o[want], o, `Qırmızıya ${a[2](x) ? "uyğundur" : "uyğun deyil"}, göyə ${b[2](x) ? "uyğundur" : "uyğun deyil"}.`, { v: "{venn_0_0_0}" });
  })] },
  { id: "butun", title: "Bütün, bəzi, heç bir", see: "{sira_cr0_cb0_sb0_sb0}", tip: "\"Bütün kvadratlar göydür\" doğrudur. \"Bütün dairələr göydür\" yalandır, çünki biri qırmızıdır. \"Bəzi dairələr göydür\" isə doğrudur.", make: (k) => [() => until(() => {
    const s = some(k, Object.keys(SHAPE), 2), c = some(k, Object.keys(COLOR), 2), l = Array.from({ length: 6 }, (_, i) => `${s[i % 2]}${k.one(c)}0`), pool = s.flatMap((x) => c.flatMap((y): [string, boolean][] => { const m = l.filter((t) => t[0] === x), n = m.filter((t) => t[1] === y).length; return [[`Bütün ${plural[x]} ${isColor[y]}`, n === m.length], ...(n === m.length ? [] : [[`Bəzi ${plural[x]} ${isColor[y]}`, n > 0] as [string, boolean]]), [`Heç bir ${SHAPE[x]} ${COLOR[y]} deyil`, n === 0]]; }));
    const yes = pool.filter((p) => p[1]), no = pool.filter((p) => !p[1]); if (!yes.length || no.length < 3) return;
    const right = k.one(yes)[0];
    return k.c("Şəklə bax. Hansı cümlə doğrudur?", right, some(k, no, 3).map((p) => p[0]), "Hər cümlə üçün yalnız adı çəkilən fiqurlara bax və rənglərini yoxla.", { v: row(...k.r.shuffle(l)) });
  })] },
  { id: "ikisert", title: "İki şərt birdən", see: "✅ + ✅", tip: "\"Həm..., həm də...\" deyiləndə hər iki şərt ödənməlidir. Yalnız birinə uyğun olan ədəd bizi aldatmaq istəyir!", make: (k) => [() => until(() => {
    const [a, b] = some(k, RULES, 2), all = some(k, TWO, 90), both = all.find((x) => a[2](x) && b[2](x)), l = all.find((x) => a[2](x) && !b[2](x)), r = all.find((x) => !a[2](x) && b[2](x)), l2 = all.find((x) => x !== l && a[2](x) && !b[2](x));
    if (!both || !l || !r || !l2) return;
    return k.c(`Hansı ədəd həm ${a[1]}, həm də ${b[1]}?`, String(both), [l, r, l2].map(String), `${both} hər iki şərtə uyğundur, qalanları yalnız birinə.`);
  })] },
  { id: "ucelamet", title: "Üç əlamət", see: "{sira_cb0k_cb0_sb0k_cr0k}", tip: "Göy, kiçik və dairə olan fiquru axtarırıq. Birinci əlamətlə yoxla, uyğun olmayanı sil. Sonra ikinci və üçüncü ilə.", make: (k) => [() => {
    const [s, s2, s3] = some(k, Object.keys(SHAPE), 3), [c, c2] = some(k, Object.keys(COLOR), 2), z = k.one(["", "k"]), z2 = z ? "" : "k", size = z ? "kiçikdir" : "böyükdür";
    if (k.flip()) return k.c(`Fiqur ${isColor[c].replace(/d[ıiuü]r$/, "")} rəngdədir, ${size} və ${SHAPE[s]} deyil. Hansıdır?`, row(`${s2}${c}0${z}`), [`${s}${c}0${z}`, `${s2}${c}0${z2}`, `${s3}${c2}0${z}`].map((x) => row(x)), `${cap(COLOR[c])}, ${z ? "kiçik" : "böyük"} və ${SHAPE[s]} olmayan yalnız bir fiqur var.`);
    return k.c(`Fiqur ${SHAPE[s]} formasındadır, ${size} və ${COLOR[c]} deyil. Hansıdır?`, row(`${s}${c2}0${z}`), [`${s}${c}0${z}`, `${s}${c2}0${z2}`, `${s2}${c2}0${z}`].map((x) => row(x)), `Forma: ${SHAPE[s]}. Ölçü: ${z ? "kiçik" : "böyük"}. Rəng: ${COLOR[c]} olmamalıdır.`);
  }] },
  { id: "vennhesab", title: "Venn hesabı", see: "{venn_8_q_6}", tip: "Sinifdə 18 uşaq var. 12-si futbolu, 10-u şahmatı sevir. 12 + 10 = 22, bu 18-dən 4 çoxdur. Deməli 4 uşaq iki dəfə sayılıb: onlar ikisini də sevir!", make: (k) => [() => {
    const [a, b, c] = [k.int(4, 12), k.int(2, 7), k.int(4, 12)], [, xi, , yi] = k.one(LIKES);
    return k.n(`Qrupda ${a + b + c} uşaq var. ${a + b} uşaq ${xi}, ${b + c} uşaq ${yi} sevir. Hər uşaq heç olmasa birini sevir. İkisini də neçə uşaq sevir?`, b, `${a + b} + ${b + c} = ${a + 2 * b + c}. Bu, ${nFrom(a + b + c)} ${b} çoxdur, çünki ${b} uşaq iki dəfə sayılıb.`, { v: `{venn_0_q_0}` });
  }, () => {
    const [a, b, c] = [k.int(4, 12), k.int(2, 7), k.int(4, 12)], [, xi, , yi] = k.one(LIKES);
    return k.n(`${a + b} uşaq ${xi}, ${b + c} uşaq ${yi} sevir. Onlardan ${b} uşaq ikisini də sevir. Cəmi neçə uşaq var?`, a + b + c, `Ortadakılar iki dəfə sayılıb: ${a + b} + ${b + c} − ${b} = ${a + b + c}.`, { v: `{venn_0_${b}_0}` });
  }, () => {
    const [a, b, c, d] = [k.int(4, 10), k.int(2, 6), k.int(4, 10), k.int(2, 6)], [, xi, , yi] = k.one(LIKES);
    return k.n(`Sinifdə ${a + b + c + d} uşaq var. Yalnız ${xi} ${a}, yalnız ${yi} ${c}, ikisini də ${b} uşaq sevir. Heç birini sevməyən neçə uşaq var?`, d, `${a} + ${b} + ${c} = ${a + b + c}. ${a + b + c + d} − ${a + b + c} = ${d}.`, { v: `{venn_${a}_${b}_${c}}` });
  }] },
  { id: "netice", title: "Uydurma planet", see: "👽 🪐", tip: "\"Bütün zumzumlar göydür\" deyiləndə bilirik ki, hər zumzum göydür. Amma göy olan hər şey zumzum deyil! Dəqiq bilinmirsə, elə də de: bilmək olmur.", make: (k) => {
    const pick = () => ({ f: k.one(FANTASY), p: k.one(PETS), d: k.one(DOES), idk: "Dəqiq bilmək olmur" });
    return [() => { const { f, p, d, idk } = pick(); return k.c(`Bütün ${f[0]} ${d[0]}. ${p} ${f[1]}. Deməli...`, `${p} ${d[0]}`, [`${p} ${d[1]}`, idk], `Qayda bütün ${f[0]} üçündür, ${p} də onlardan biridir.`, { v: "👽" }); },
      () => { const { f, p, d, idk } = pick(); return k.c(`Bütün ${f[0]} ${d[0]}. ${p} ${d[0]}. Deməli...`, idk, [`${p} ${f[1]}`, `${p} ${f[2]} deyil`], `Başqaları da belə ola bilər. ${p} ${f[2]} ola da bilər, olmaya da.`, { v: "🛸" }); },
      () => { const { f, p, d, idk } = pick(); return k.c(`Bütün ${f[0]} ${d[0]}. ${p} ${d[1]}. Deməli...`, `${p} ${f[2]} deyil`, [`${p} ${f[1]}`, idk], `${p} ${f[2]} olsaydı, qaydaya uyğun gələrdi.`, { v: "👾" }); },
      () => { const { f, p, d, idk } = pick(); return k.c(`Bəzi ${f[0]} ${d[0]}. ${p} ${f[1]}. Deməli...`, idk, [`${p} ${d[0]}`, `${p} ${d[1]}`], `"Bəzi" hamısı demək deyil, ona görə ${p} haqqında əmin ola bilmərik.`, { v: "🪐" }); }];
  } },
];

// ---------- 4. Analogiyalar ----------
/** a, b that goes with it and c, a word that only seems to fit */
type Bank = { why: string; list: [string, string, string][] };
const HOMES: Bank = { why: "Birinci söz heyvan, ikinci söz onun evidir.", list: [["arı", "pətək", "bal"], ["quş", "yuva", "qanad"], ["inək", "tövlə", "süd"], ["toyuq", "hin", "yumurta"], ["ayı", "mağara", "meşə"], ["balıq", "akvarium", "üzgəc"]] };
const BABIES: Bank = { why: "İkinci söz heyvanın balasıdır.", list: [["inək", "buzov", "süd"], ["qoyun", "quzu", "yun"], ["toyuq", "cücə", "yumurta"], ["it", "küçük", "sümük"], ["at", "dayça", "yəhər"], ["keçi", "çəpiş", "buynuz"]] };
const VOICES: Bank = { why: "İkinci söz heyvanın səsini bildirir.", list: [["it", "hürür", "qaçır"], ["pişik", "miyoldayır", "yatır"], ["inək", "böyürür", "otlayır"], ["at", "kişnəyir", "çapır"], ["xoruz", "banlayır", "dənləyir"], ["qoyun", "mələyir", "gəzir"]] };
const USES: Bank = { why: "İkinci söz əşyanın nə üçün lazım olduğunu bildirir.", list: [["qayçı", "kəsmək", "kağız"], ["qələm", "yazmaq", "dəftər"], ["süpürgə", "süpürmək", "toz"], ["iynə", "tikmək", "sap"], ["eynək", "görmək", "göz"], ["stul", "oturmaq", "stol"], ["çarpayı", "yatmaq", "yastıq"], ["telefon", "danışmaq", "nömrə"], ["sabun", "yumaq", "köpük"]] };
const OPPOSITE: Bank = { why: "Sözlər əks mənalıdır.", list: [["böyük", "kiçik", "nəhəng"], ["isti", "soyuq", "ilıq"], ["gecə", "gündüz", "ay"], ["uzun", "qısa", "ip"], ["sevinc", "kədər", "gülüş"], ["ağır", "yüngül", "daş"], ["sürətli", "yavaş", "maşın"], ["dost", "düşmən", "yoldaş"], ["yuxarı", "aşağı", "dam"], ["əvvəl", "sonra", "indi"], ["dərin", "dayaz", "dəniz"], ["yaş", "quru", "su"]] };
const ALIKE: Bank = { why: "Sözlər yaxın mənalıdır.", list: [["böyük", "iri", "kiçik"], ["gözəl", "göyçək", "çirkin"], ["həkim", "təbib", "xəstə"], ["qoca", "yaşlı", "cavan"], ["igid", "qəhrəman", "qorxaq"], ["cəld", "çevik", "yavaş"]] };
const PARTS: Bank = { why: "Birinci söz hissə, ikinci söz bütövdür.", list: [["barmaq", "əl", "üzük"], ["yarpaq", "ağac", "payız"], ["təkər", "maşın", "yol"], ["səhifə", "kitab", "oxumaq"], ["hərf", "söz", "qələm"], ["dəqiqə", "saat", "zəng"], ["gün", "həftə", "səhər"], ["dam", "ev", "yağış"], ["üzgəc", "balıq", "dəniz"], ["qanad", "quş", "uçmaq"], ["ləçək", "gül", "ətir"], ["misra", "şeir", "şair"]] };
const TOOLS: Bank = { why: "Birinci söz peşə, ikinci söz onun iş alətidir.", list: [["aşpaz", "qazan", "yemək"], ["rəssam", "fırça", "şəkil"], ["bərbər", "daraq", "saç"], ["dərzi", "iynə", "paltar"], ["bağban", "bel", "çiçək"], ["dülgər", "mişar", "taxta"], ["balıqçı", "tor", "balıq"], ["müğənni", "mikrofon", "mahnı"], ["şagird", "dərslik", "sinif"]] };
const CAUSES: Bank = { why: "Birinci söz səbəb, ikinci söz nəticədir.", list: [["yağış", "gölməçə", "bulud"], ["od", "tüstü", "su"], ["şaxta", "buz", "papaq"], ["zarafat", "gülüş", "dost"], ["toxum", "cücərti", "torpaq"], ["zəhmət", "uğur", "gün"]] };
const analogy = (k: Kit, ...banks: Bank[]): Task[] => banks.map((b) => () => { const [x, y, z] = some(k, b.list, 3); return k.c("Sözlər arasında eyni əlaqəni tap.", y[1], [y[2], x[1], z[1]], `${b.why} ${cap(x[0])} → ${x[1]}, ${y[0]} → ${y[1]}.`, { v: `${x[0]} → ${x[1]}\n${y[0]} → ❓` }); });
const twin = (k: Kit, bank: Bank): Task => () => { const [x, y, z, w] = some(k, bank.list, 4); return k.c(`"${cap(x[0])} – ${x[1]}" cütünə bənzər cütü tap.`, `${y[0]} – ${y[1]}`, [`${z[0]} – ${z[2]}`, `${w[0]} – ${w[2]}`, `${y[0]} – ${y[2]}`], `${bank.why} ${cap(y[0])} → ${y[1]} də belədir.`); };
const SECRETS: [why: string, f: (x: number) => number][] = [["Rəqəmləri toplayırıq", (x) => digits(x)[0] + digits(x)[1]], ["Rəqəmlərin yerini dəyişirik", (x) => digits(x)[1] * 10 + digits(x)[0]], ["Rəqəmləri bir-birinə vururuq", (x) => digits(x)[0] * digits(x)[1]], ["Böyük rəqəmdən kiçiyi çıxırıq", (x) => Math.abs(digits(x)[0] - digits(x)[1])]];
const ANALOGIES: Level[] = [
  { id: "ana-heyvan", title: "Heyvanlar aləmi", see: "arı → pətək\nquş → yuva", tip: "Əvvəl birinci cütü bir cümlə ilə de: \"Arı pətəkdə yaşayır.\" Sonra həmin cümləni ikinci cüt üçün təkrarla: \"Quş yuvada yaşayır.\"", make: (k) => analogy(k, HOMES, BABIES, VOICES) },
  { id: "ana-is", title: "Bu nəyə lazımdır?", see: "✂️ → kəsmək\n✏️ → yazmaq", tip: "Qayçı ilə kəsirik, qələmlə yazırıq. Oxşayan sözlər səni aldatmasın: kağız da qayçı ilə bağlıdır, amma o, iş deyil.", make: (k) => analogy(k, USES) },
  { id: "ana-eks", title: "Əks, yoxsa yaxın?", see: "böyük → kiçik\nböyük → iri", tip: "Əvvəl bil: birinci cütdəki sözlər əks mənalıdır, yoxsa yaxın mənalı? İkinci cüt də elə olmalıdır.", make: (k) => analogy(k, OPPOSITE, ALIKE) },
  { id: "ana-hisse", title: "Hissə və bütöv", see: "🍃 → 🌳", tip: "Yarpaq ağacın hissəsidir. Barmaq əlin hissəsidir. Bir hissə, bir bütöv: sıranı qarışdırma!", make: (k) => analogy(k, PARTS) },
  { id: "ana-eded", title: "Ədəd cütləri", see: "3 → 12\n5 → 20", tip: "Bir cütə baxıb tələsmə: 3 → 12 həm + 9, həm də · 4 ola bilər. İkinci cütlə yoxla: 5 · 4 = 20. Deməli qayda vurmaqdır.", make: (k) => [() => {
    const [a, b, c] = some(k, [2, 3, 4, 5, 6, 7, 8, 9], 3), times = k.flip(), m = times ? k.int(3, 9) : k.int(11, 40), g = (x: number) => (times ? x * m : x + m), s = times ? "·" : "+";
    return k.n("Qaydanı tap və sonuncu cütü tamamla.", g(c), `Qayda: ${s} ${m}. ${c} ${s} ${m} = ${g(c)}.`, { v: `${a} → ${g(a)}\n${b} → ${g(b)}\n${c} → ?` });
  }, () => {
    const [a, b, c] = some(k, [2, 3, 4, 5, 6, 7, 8, 9], 3), m = k.int(3, 9);
    return k.n("Bu dəfə ədədlər kiçilir. Sonuncu cütü tamamla.", c, `Qayda: ${nTo(m)} bölürük. ${c * m} : ${m} = ${c}.`, { v: `${a * m} → ${a}\n${b * m} → ${b}\n${c * m} → ?` });
  }] },
  { id: "ana-fiqur", title: "Fiqurlar çevrilir", see: "{sira_cr0_o_cr0k_n_sb0_o_q}", tip: "Birinci sətirdə nə dəyişdi: ölçü, rəng, yoxsa forma? İkinci fiqurda da yalnız onu dəyiş, qalanı olduğu kimi saxla.", make: (k) => [() => {
    const [s, s2, s3] = some(k, Object.keys(SHAPE), 3), [c, c2, c3] = some(k, Object.keys(COLOR), 3), by = k.int(0, 3);
    const [a, b, x, y, wrong, why] = by === 0 ? [`${s}${c}0`, `${s}${c}0k`, `${s2}${c2}0`, `${s2}${c2}0k`, [`${s2}${c}0k`, `${s}${c2}0k`, `${s2}${c2}0`], "Yalnız ölçü dəyişir: fiqur kiçilir."]
      : by === 1 ? [`${s}${c}0`, `${s}${c2}0`, `${s2}${c}0`, `${s2}${c2}0`, [`${s2}${c}0`, `${s}${c2}0`, `${s2}${c3}0`], `Yalnız rəng dəyişir: ${COLOR[c]} yerinə ${COLOR[c2]}.`]
        : by === 2 ? [`${s}${c}0`, `${s2}${c}0`, `${s}${c2}0`, `${s2}${c2}0`, [`${s}${c2}0`, `${s2}${c}0`, `${s3}${c2}0`], `Yalnız forma dəyişir: ${SHAPE[s]} yerinə ${SHAPE[s2]}.`]
          : [`${s}${c}0`, `${s}${c2}0k`, `${s2}${c}0`, `${s2}${c2}0k`, [`${s2}${c2}0`, `${s2}${c}0k`, `${s}${c2}0k`], "İki şey dəyişir: həm rəng, həm də ölçü."];
    return k.c("İkinci sətirdə də eyni dəyişiklik olmalıdır. Hansı uyğundur?", row(y), wrong.map((w) => row(w)), why, { v: row(a, "o", b, "n", x, "o", "q") });
  }] },
  { id: "ana-pese", title: "Kim nə ilə işləyir?", see: "👨‍🍳 → 🍳\n🎨 → 🖌️", tip: "Diqqət: \"aşpaz → yemək\" aşpazın hazırladığı şeydir, \"aşpaz → qazan\" isə iş alətidir. Birinci cütdə hansı əlaqə var?", make: (k) => [...analogy(k, TOOLS), twin(k, TOOLS)] },
  { id: "ana-sirr", title: "İkirəqəmlinin sirri", see: "23 → 5\n41 → 5", tip: "Bəzən ədədin rəqəmləri ilə oynayırıq. 2 + 3 = 5, 4 + 1 = 5. Rəqəmləri toplamağı, vurmağı, çıxmağı və yerini dəyişməyi yoxla.", make: (k) => [() => until(() => {
    const s = k.one(SECRETS), [a, b, c] = some(k, TWO.filter((x) => x % 10 && x % 11), 3);
    if (SECRETS.some((o) => o !== s && (o[1](a) === s[1](a) && o[1](b) === s[1](b)))) return;
    return k.n("Rəqəmlərin sirrini tap və sonuncu cütü tamamla.", s[1](c), `${s[0]}: ${c} → ${s[1](c)}.`, { v: `${a} → ${s[1](a)}\n${b} → ${s[1](b)}\n${c} → ?` });
  })] },
  { id: "ana-firla", title: "Fırlanan cütlər", see: "{sira_ar0_o_ar2_n_fb0_o_q}", tip: "Birinci sətirdə ox saat əqrəbi kimi dörddəbir dövr edib. İkinci fiquru da xəyalında elə fırlat. Rəng və ölçü də dəyişə bilər, diqqətli ol!", make: (k) => [() => {
    const [s, s2] = k.r.shuffle(["a", "f"]), [c, c2] = some(k, Object.keys(COLOR), 2), a = k.one([0, 2, 4, 6]), b = k.one([0, 2, 4, 6]), d = k.one([2, 4, 6]), z = k.one(["", "k"]), y = (t: number, w = z) => `${s2}${c2}${(b + t) % 8}${w}`;
    return k.c("İkinci sətirdə də eyni dəyişiklik olmalıdır. Hansı uyğundur?", row(y(d)), [2, 4, 6, 8].filter((t) => t !== d).map((t) => row(y(t))), `Fiqur ${d === 4 ? "yarım dövr" : d === 2 ? "saat əqrəbi istiqamətində dörddəbir dövr" : "saat əqrəbinin əksinə dörddəbir dövr"} edir${z ? " və kiçilir" : ""}.`, { v: row(`${s}${c}${a}`, "o", `${s}${c}${(a + d) % 8}${z}`, "n", y(0, ""), "o", "q") });
  }] },
  { id: "ana-ekiz", title: "Əkiz cütlər", see: "🌧️ → 💦\n🔥 → 💨", tip: "İndi əlaqəni özün tapırsan: səbəb və nəticə? Hissə və bütöv? Əşya və işi? Bir cümlə qur və onu hər cavab üçün yoxla.", make: (k) => [twin(k, CAUSES), twin(k, PARTS), twin(k, HOMES), twin(k, USES), twin(k, BABIES)] },
];

// ---------- 5. Fırlat və qatla ----------
/** Boards are lists of three rows */
type Board = string[];
const mirror = (b: Board) => b.map((r) => [...r].reverse().join("")), turn = (b: Board): Board => [...b[0]].map((_, x) => b.map((r) => r[x]).reverse().join("")), half = (b: Board) => turn(turn(b)), left = (b: Board) => turn(half(b));
const art = (b: Board) => `{tor_${b.join("_")}}`;
/** A board that looks different after every turn and in the mirror */
const board = (k: Kit, size = 3, colors = 2) => until(() => { const n = size * size, fill = k.int(size === 2 ? 2 : 3, size === 2 ? 4 : 5), on = some(k, Array.from({ length: n }, (_, i) => i), fill), b = Array.from({ length: size }, (_, y) => Array.from({ length: size }, (_, x) => (on.includes(y * size + x) ? k.int(1, colors) : 0)).join("")), m = mirror(b); return new Set([b, turn(b), half(b), left(b), m, turn(m), half(m), left(m)].map((x) => x.join())).size === 8 && b; });
const TURNS = ["Şimal", "Şərq", "Cənub", "Qərb"];
const FOLDS: Level[] = [
  { id: "dondur", title: "Oxu fırlat", see: "{sira_ab0_o_ab2_o_ab4}", tip: "Sağa fırlatmaq saat əqrəbi istiqamətidir. Dörddəbir dövr bir küncdür, yarım dövr isə tam əks tərəfdir.", make: (k) => [() => {
    const c = k.one(Object.keys(COLOR)), a = k.int(0, 7), s = k.one(["a", "f"]), [text, d] = k.one([["sağa dörddəbir dövr", 2], ["sola dörddəbir dövr", 6], ["yarım dövr", 4], ["sağa dörddə üç dövr", 6]] as [string, number][]);
    return k.c(`Fiquru ${text} fırlat. Necə görünəcək?`, row(`${s}${c}${(a + d) % 8}`), [2, 4, 6, 8].filter((x) => x !== d).map((x) => row(`${s}${c}${(a + x) % 8}`)), d === 4 ? "Yarım dövrdən sonra fiqur tam əks tərəfə baxır." : `${d === 2 ? "Saat əqrəbi istiqamətində" : "Saat əqrəbinin əksinə"} bir künc qədər dönür.`, { v: row(`${s}${c}${a}`) });
  }] },
  { id: "guzgu", title: "Güzgüdə", see: "{tor_120_100_100} | {tor_021_001_001}", tip: "Güzgüdə sol və sağ yerini dəyişir, yuxarı və aşağı isə dəyişmir. Hər sətri tərsinə oxu, güzgüdəki şəkli alarsan.", make: (k) => [() => {
    const b = board(k); return k.c("Güzgü lövhənin sağ tərəfindədir. Güzgüdə nə görünür?", art(mirror(b)), [b, half(b), mirror(half(b))].map(art), "Sol sütun sağa keçir, sağ sütun sola. Sətirlər yerində qalır.", { v: `${art(b)} | ❓` });
  }] },
  { id: "lovhe", title: "Lövhəni çevir", see: "{tor_110_000_000} → {tor_001_001_000}", tip: "Lövhəni sağa dörddəbir dövr fırladanda yuxarı sətir sağ sütun olur. Bir rəngli xananı seç və onun hara getdiyini izlə.", make: (k) => [() => {
    const b = board(k), r = k.flip(); return k.c(`Lövhəni ${r ? "sağa" : "sola"} dörddəbir dövr fırlat.`, art(r ? turn(b) : left(b)), [r ? left(b) : turn(b), half(b), mirror(b)].map(art), r ? "Yuxarı sətir sağ sütuna keçir." : "Yuxarı sətir sol sütuna keçir.", { v: art(b) });
  }] },
  { id: "parca", title: "İtən parça", see: "{tor_1221_2112_2112_1221}", tip: "Naxışın sol yarısı sağ yarısının güzgüsüdür, yuxarısı da aşağısının güzgüsüdür. İtən parçanın qonşusuna güzgü kimi bax.", make: (k) => [() => {
    const b = until(() => { const x = Array.from({ length: 2 }, () => `${k.int(1, 4)}${k.int(1, 4)}`); return new Set([x, mirror(x), half(x), mirror(half(x))].map((y) => y.join())).size === 4 && x; }), full = [...b.map((r, i) => r + mirror(b)[i]), ...[...b].reverse().map((r, i) => r + half(b)[i])], at = k.int(0, 3), [y0, x0] = [at > 1 ? 2 : 0, at % 2 ? 2 : 0];
    const piece = [0, 1].map((y) => full[y0 + y].slice(x0, x0 + 2)), hole = full.map((r, y) => [...r].map((c, x) => (y >= y0 && y < y0 + 2 && x >= x0 && x < x0 + 2 ? "q" : c)).join(""));
    return k.c("Naxış hər tərəfə güzgü kimidir. Hansı parça itib?", art(piece), [mirror(piece), half(piece), mirror(half(piece))].map(art), "Yanındakı parçanın güzgüsünü götür: ortaya yaxın xanalar yanaşı durur.", { v: art(hole) });
  }] },
  { id: "delik", title: "Deşik-deşik kağız", see: "{delik_1_2}", tip: "Kağızı bir dəfə qatlayanda iki qat olur. Bir deşik açsan, iki deşik alınar. İki dəfə qatlayanda dörd qat olur: hər deşik dörd dənə olur!", make: (k) => [() => {
    const f = k.int(1, 2), h = k.int(1, 6), m = 2 ** f;
    return k.n(`Kağız ${f === 1 ? "bir" : "iki"} dəfə qatlanıb və deşilib. Açanda neçə deşik görəcəyik?`, h * m, `Kağız ${m} qatdır: ${h} · ${m} = ${h * m}.`, { v: `{delik_${f}_${h}}` });
  }, () => {
    const f = k.int(1, 3), h = k.int(2, 5), m = 2 ** f;
    return k.n(`Kağız ${["", "bir", "iki", "üç"][f]} dəfə yarıya qatlandı və deşildi. Açanda ${h * m} deşik göründü. Qatlanmış kağızda neçə deşik açılmışdı?`, h, `Kağız ${m} qat idi: ${h * m} : ${m} = ${h}.`, { v: "✂️ 📄" });
  }] },
  { id: "kompas", title: "Kompaslı robot", see: "🧭\nŞimal → Şərq → Cənub → Qərb", tip: "Sağa dönəndə sıra belədir: şimal, şərq, cənub, qərb və yenə şimal. Sola dönəndə tərsinə gedirik. Bir sağ və bir sol bir-birini silir!", make: (k) => [() => {
    const a = k.int(0, 3), t = Array.from({ length: k.int(3, 4) }, () => k.one([1, 1, 3, 3, 2])), end = (a + t.reduce((x, y) => x + y, 0)) % 4, way = [a]; t.forEach((x) => way.push((way.at(-1)! + x) % 4));
    return k.c(`Robot əvvəl ${["şimala", "şərqə", "cənuba", "qərbə"][a]} baxırdı. Dönüşləri izlə. İndi hara baxır?`, TURNS[end], TURNS, `Yol: ${way.map((i) => TURNS[i].toLowerCase()).join(" → ")}.`, { v: `🤖 ${t.map((x) => ["", "sağa", "geriyə", "sola"][x]).join(", ")}` });
  }] },
  { id: "eynifiqur", title: "Fırladılıb, yoxsa güzgüdür?", see: "{tor_110_010_000} {tor_010_110_000}", tip: "Güzgüdəki fiquru nə qədər fırlatsan da, əvvəlki alınmır. Bir küncdən başla və rənglərin saat əqrəbi üzrə sırasını yoxla.", make: (k) => [() => {
    const b = board(k), m = mirror(b), right = k.one([turn, half, left])(b);
    return k.c("Hansı lövhə bunun fırladılmış şəklidir? Qalanları güzgüdəndir.", art(right), some(k, [m, turn(m), half(m), left(m)], 3).map(art), "Lövhəni fırlatmaqla yalnız bu şəkil alınır. Qalanlarında sağ və sol yer dəyişib.", { v: art(b) });
  }] },
  { id: "say", title: "Gizli fiqurları say", see: "{yelpik_3}", tip: "Təkcə kiçikləri yox, birləşənləri də say! Burada 3 kiçik, 2 dənə ikili və 1 böyük üçbucaq var: 3 + 2 + 1 = 6.", make: (k) => [() => {
    const n = k.int(2, 5), l = Array.from({ length: n }, (_, i) => n - i); return k.n("Şəkildə cəmi neçə üçbucaq var?", n * (n + 1) / 2, `Kiçikdən böyüyə say: ${l.join(" + ")} = ${n * (n + 1) / 2}.`, { v: `{yelpik_${n}}` });
  }, () => {
    const n = k.int(3, 6), l = Array.from({ length: n }, (_, i) => n - i); return k.n("Şəkildə cəmi neçə düzbucaqlı var? Kvadratları da say.", n * (n + 1) / 2, `Bir xanalı, iki xanalı və daha uzunları: ${l.join(" + ")} = ${n * (n + 1) / 2}.`, { v: `{tor_${Array.from({ length: n }, () => k.int(1, 4)).join("")}}` });
  }, () => {
    const [w, h, a, e] = k.one([[2, 2, 5, "4 kiçik, 1 böyük"], [3, 3, 14, "9 kiçik, 4 orta, 1 böyük"], [3, 2, 8, "6 kiçik, 2 böyük"], [4, 2, 11, "8 kiçik, 3 böyük"]] as [number, number, number, string][]);
    return k.n("Şəkildə cəmi neçə kvadrat var? Böyükləri də say.", a, `${e}: cəmi ${a}.`, { v: `{tor_${Array(h).fill("0".repeat(w)).join("_")}}` });
  }] },
  { id: "ustuste", title: "Şüşə lövhələr", see: "{tor_100_010_000} + {tor_000_010_001}", tip: "İki şüşəni üst-üstə qoyanda bütün rəngli xanalar görünür. Sehrli şüşədə isə başqa qayda var: iki rəngli xana üst-üstə düşsə, yox olur!", make: (k) => {
    const two = () => until(() => { const mk = () => Array.from({ length: 9 }, () => k.int(0, 9) < 4 ? 1 : 0), a = mk(), b = mk(), or = a.map((x, i) => x | b[i]), xor = a.map((x, i) => x ^ b[i]), and = a.map((x, i) => x & b[i]), not = or.map((x, i) => (i === or.indexOf(1) ? 0 : x)), cut = (l: number[]) => [0, 3, 6].map((i) => l.slice(i, i + 3).join("")); return new Set([or, xor, a, b, not, and].map((l) => l.join())).size === 6 && and.some(Boolean) && { a: cut(a), b: cut(b), or: cut(or), xor: cut(xor), not: cut(not) }; });
    return [() => { const t = two(); return k.c("Şüşələri üst-üstə qoy. Nə görünəcək?", art(t.or), [t.xor, t.not, t.a].map(art), "Heç olmasa birində rəngli olan xana rəngli görünür.", { v: `${art(t.a)} + ${art(t.b)}` }); },
      () => { const t = two(); return k.c("Bu şüşələr sehrlidir: iki rəngli xana üst-üstə düşsə, ağ olur. Nə görünəcək?", art(t.xor), [t.or, t.a, t.b].map(art), "Yalnız bir şüşədə rəngli olan xanalar qalır.", { v: `${art(t.a)} + ${art(t.b)}` }); }];
  } },
  { id: "ikihereket", title: "İki sehrli hərəkət", see: "↔️ 🔄", tip: "Hərəkətləri bir-bir et. Əvvəl birincini təsəvvür et və ya kağızda çək, sonra ikincini. Tələsən səhv edir!", make: (k) => [() => {
    const b = board(k), m = mirror(b), [text, f, bad] = k.one([["Sağ tərəfə güzgü qoy. Güzgüdəki şəkli sağa dörddəbir dövr fırlat.", turn(m), [left(m), turn(b), m]], ["Sağ tərəfə güzgü qoy. Güzgüdəki şəkli yarım dövr fırlat.", half(m), [m, half(b), turn(m)]], ["Sağa dörddəbir dövr fırlat, sonra sağ tərəfə güzgü qoy. Güzgüdə nə görünür?", mirror(turn(b)), [turn(b), turn(m), m]], ["Yarım dövr fırlat, sonra sağa dörddəbir dövr də fırlat.", left(b), [turn(b), half(b), left(m)]]] as [string, Board, Board[]][]);
    return k.c(`İki hərəkət et. ${text}`, art(f), bad.map(art), "Əvvəl birinci hərəkətin nəticəsini tap, sonra onunla ikincini et.", { v: art(b) });
  }] },
];

export const LOGIC_1: [string, Level[]][] = [["Qanunauyğunluqlar 🧩", PATTERNS], ["Detektiv ipucları 🔎", DETECTIVE], ["Qruplar və Venn dairələri ⭕", VENN], ["Analogiyalar 🔗", ANALOGIES], ["Fırlat və qatla 🔄", FOLDS]];
