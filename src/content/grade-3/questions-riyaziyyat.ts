import type { Builders, Question, Rng } from "../../utils/questions.ts";
import type { Set2 } from "./questions.ts";

type Extra = { v?: string; big?: boolean };
type Kit = ReturnType<typeof kit>;
type Task = () => Question;

const ONES = ["", "bir", "iki", "üç", "dörd", "beş", "altı", "yeddi", "səkkiz", "doqquz"], TENS = ["", "on", "iyirmi", "otuz", "qırx", "əlli", "altmış", "yetmiş", "səksən", "doxsan"];
/** 4007 → 4 007 */
const f = (n: number) => (n > 999 ? `${Math.floor(n / 1000)} ${String(n % 1000).padStart(3, "0")}` : String(n));
/** Number in words */
const words = (n: number): string => {
  const [t, h, d, o] = [Math.floor(n / 1000), Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10];
  return [t > 1 ? ONES[t] : "", t ? "min" : "", h > 1 ? ONES[h] : "", h ? "yüz" : "", TENS[d], ONES[o]].filter(Boolean).join(" ");
};
const open = (n: number) => [Math.floor(n / 1000) * 1000, (Math.floor(n / 100) % 10) * 100, (Math.floor(n / 10) % 10) * 10, n % 10].filter(Boolean).map(f).join(" + ");
const digits = (n: number) => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10] as const;
const round = (n: number, to: number) => Math.floor((n + to / 2) / to) * to;
/** 2/5 → beşdə iki */
const IN = ["", "", "ikidə", "üçdə", "dörddə", "beşdə", "altıda", "yeddidə", "səkkizdə", "doqquzda", "onda"];
const said = (k: number, n: number) => `${IN[n]} ${ONES[k]}`;
const time = (h: number, m: number) => `${h}:${String(m).padStart(2, "0")}`;

/** Everything the makers below need for one set of questions */
function kit(b: Builders, r: Rng) {
  const int = r.int, one = <T,>(list: readonly T[]) => list[int(0, list.length - 1)], flip = () => int(0, 1) === 1;
  /** Choice with wrong numbers near the answer; usual mistakes can be given first */
  const near = (q: string, a: number, e: string, x: Extra & { step?: number; traps?: number[] } = {}) => {
    const s = x.step ?? 1, all = [...(x.traps ?? []), ...r.shuffle([a - 2 * s, a - s, a + s, a + 2 * s, a + 3 * s])].filter((y) => y >= 0 && y !== a);
    return b.c(q, f(a), [...new Set(all)].slice(0, 3).map(f), e, { v: x.v, big: x.big });
  };
  const n = (q: string, a: number, e: string, x: Extra = {}) => b.n(q, a, e, x);
  const c = (q: string, right: string, wrong: string[], e: string, x: Extra = {}) => b.c(q, right, [...new Set(wrong)].filter((w) => w !== right), e, x);
  const sign = (l: number, m: number, left = f(l), right = f(m), e = "") => c(`Hansı işarə uyğundur? ${left} ... ${right}`, l > m ? ">" : l < m ? "<" : "=", [">", "<", "="], e || `${left} ${l > m ? ">" : l < m ? "<" : "="} ${right}.`);
  /** Makes one question after another; the same question never comes twice in a set */
  const set = (...tasks: Task[]) => { const out: Question[] = []; for (const t of tasks) { let q = t(); for (let i = 0; i < 200 && out.some((o) => o.q === q.q); i++) q = t(); out.push(q); } return out; };
  /** Pairs with different left and right sides */
  const pairs = (q: string, k: number, make: () => [string, string], e: string) => { const p: [string, string][] = []; for (let i = 0; i < 300 && p.length < k; i++) { const x = make(); if (!p.some((y) => y[0] === x[0] || y[1] === x[1])) p.push(x); } return b.m(q, p, e); };
  return { b, r, int, one, flip, near, n, c, sign, set, pairs, m: b.m, o: b.o };
}
const task = (practice: (k: Kit) => Task[], quiz: (k: Kit) => Task[]): Set2 => ({
  practice: (b, r) => { const k = kit(b, r); return k.set(...practice(k)); },
  quiz: (b, r) => { const k = kit(b, r); return k.set(...quiz(k)); },
});

// ---------- Toplama və çıxma ----------
type Carry = "yox" | "onluq" | "yüzlük" | "iki";
/** Two numbers whose sum needs exactly this kind of carrying */
function addends({ int }: Kit, kind: Carry): [number, number] {
  for (;;) {
    const x = int(112, 780), y = int(105, 780), o = (x % 10) + (y % 10) > 9, d = (Math.floor(x / 10) % 10) + (Math.floor(y / 10) % 10) + (o ? 1 : 0) > 9;
    if (x + y < 1000 && o === (kind === "onluq" || kind === "iki") && d === (kind === "yüzlük" || kind === "iki")) return [x, y];
  }
}
const THINGS = [["kitabxanada", "kitab", "📚"], ["anbarda", "qutu", "📦"], ["bağda", "alma", "🍎"], ["mağazada", "top", "⚽"], ["bankada", "kürəcik", "🔮"]] as const;
const sum = (k: Kit, kind: Carry, look: "alt" | "sətir" | "seç" | "hekayə" | "boş" = "alt"): Task => () => {
  const [x, y] = addends(k, kind), a = x + y, e = `${x} + ${y} = ${a}.`, t = k.one(THINGS);
  if (look === "alt") return k.n(`Cəmi tap: ${x} + ${y}`, a, e, { v: `{alt_a_${x}_${y}}` });
  if (look === "sətir") return k.n(`${x} + ${y} = ?`, a, e);
  if (look === "seç") return k.near(`${x} + ${y} neçədir?`, a, e, { step: 10, traps: kind === "yox" ? [] : [a - (kind === "yüzlük" ? 100 : 10), kind === "iki" ? a - 110 : a + 100] });
  if (look === "boş") return k.n(`? + ${y} = ${a}. Gizli ədəd hansıdır?`, x, `${a} − ${y} = ${x}.`);
  return k.n(`Səhər ${t[0]} ${x} ${t[1]} var idi. Daha ${y} ${t[1]} gətirdilər. Cəmi neçə ${t[1]} oldu?`, a, e, { v: t[2] });
};
const minus = (k: Kit, kind: Carry, look: "alt" | "sətir" | "seç" | "hekayə" | "yoxla" = "alt"): Task => () => {
  const [d, y] = addends(k, kind), x = d + y, e = `${x} − ${y} = ${d}.`, t = k.one(THINGS);
  if (look === "alt") return k.n(`Fərqi tap: ${x} − ${y}`, d, `${e} Yoxla: ${d} + ${y} = ${x}.`, { v: `{alt_s_${x}_${y}}` });
  if (look === "sətir") return k.n(`${x} − ${y} = ?`, d, e);
  if (look === "seç") return k.near(`${x} − ${y} neçədir?`, d, e, { step: 10, traps: kind === "yox" ? [] : [d + (kind === "yüzlük" ? 100 : 10), kind === "iki" ? d + 110 : d - 100] });
  if (look === "yoxla") return k.c(`${x} − ${y} = ${d} misalını necə yoxlayarıq?`, `${d} + ${y}`, [`${x} + ${y}`, `${x} + ${d}`], `${d} + ${y} = ${x}. Azalan alındı, deməli düzdür.`);
  return k.n(`Səhər ${t[0]} ${x} ${t[1]} var idi. Axşama qədər ${y} ${t[1]} aparıldı. Neçə ${t[1]} qaldı?`, d, e, { v: t[2] });
};

// ---------- Vurma və bölmə ----------
const times = (k: Kit, list: number[], look: "n" | "seç" = "n"): Task => () => {
  const x = k.one(list), y = k.int(3, 9), [a, b] = k.flip() ? [x, y] : [y, x], e = `${a} · ${b} = ${a * b}.`;
  return look === "n" ? k.n(`${a} · ${b} = ?`, a * b, e) : k.near(`${a} · ${b} neçədir?`, a * b, e, { step: x });
};
const share = (k: Kit, list: number[], look: "n" | "seç" | "aile" = "n"): Task => () => {
  const y = k.one(list), q = k.int(2, 9), a = y * q, e = `${y} · ${q} = ${a}, deməli ${a} : ${y} = ${q}.`;
  if (look === "aile") return k.n(`Sual işarəsinin yerində hansı ədəd olmalıdır? (${a} və ${y})`, q, e, { v: `{aile_${a}_${y}_0}` });
  return look === "n" ? k.n(`${a} : ${y} = ?`, q, e) : k.near(`${a} : ${y} neçədir?`, q, e);
};
const matchTimes = (k: Kit, list: number[]): Task => () => k.pairs("Misalları cavabları ilə birləşdir.", 4, () => { const x = k.one(list), y = k.int(2, 9); return [`${x} · ${y}`, String(x * y)]; }, "Vurma cədvəlini tez-tez təkrarla, tezliklə əzbər biləcəksən.");
const matchShare = (k: Kit, list: number[]): Task => () => k.pairs("Bölmə misallarını cavabları ilə birləşdir.", 4, () => { const x = k.one(list), y = k.int(2, 9); return [`${x * y} : ${x}`, String(y)]; }, "Hər bölməni vurma ilə yoxla.");
const BOXES = [["qutunun", "karandaş", "✏️"], ["vazanın", "gül", "🌷"], ["səbətin", "yumurta", "🥚"], ["rəfin", "kitab", "📚"]] as const;
const boxes = (k: Kit, list: number[]): Task => () => { const x = k.int(3, 9), y = k.one(list), t = k.one(BOXES); return k.n(`${x} ${t[0]} hər birində ${y} ${t[1]} var. Cəmi neçə ${t[1]} var?`, x * y, `${x} · ${y} = ${x * y}.`, { v: t[2] }); };
const KIDS = [["konfeti", "konfet", "🍬"], ["stikeri", "stiker", "⭐"], ["almanı", "alma", "🍎"]] as const;
const shared = (k: Kit, list: number[]): Task => () => { const y = k.one(list), q = k.int(2, 9), t = k.one(KIDS); return k.n(`${y * q} ${t[0]} ${y} uşağa bərabər payladılar. Hər uşağa neçə ${t[1]} düşdü?`, q, `${y * q} : ${y} = ${q}.`, { v: t[2] }); };
const written = (k: Kit, lo: number, hi: number, carry: boolean | null, look: "alt" | "sətir" | "seç" | "yoxla" = "alt"): Task => () => {
  let x = 0, y = 0;
  do { x = k.int(lo, hi); y = k.int(2, 9); } while (x * y > 999 || x % 10 === 0 || (carry !== null && (x % 10) * y > 9 !== carry));
  const a = x * y, e = `${open(x).split(" + ").map((p) => `${p} · ${y}`).join(" + ")} = ${a}.`;
  if (look === "alt") return k.n(`Hasili tap: ${x} · ${y}`, a, e, { v: `{alt_m_${x}_${y}}` });
  if (look === "seç") return k.near(`${x} · ${y} neçədir?`, a, e, { step: 10 });
  if (look === "yoxla") return k.c(`${x} · ${y} misalını necə ayırmaq olar?`, open(x).split(" + ").map((p) => `${p} · ${y}`).join(" + "), [open(x).split(" + ").map((p, i) => (i ? p : `${p} · ${y}`)).join(" + "), `${open(x)} + ${y}`], e);
  return k.n(`${x} · ${y} = ?`, a, e);
};
const divide = (k: Kit, lo: number, hi: number, rest: boolean, look: "n" | "qalıq" | "seç" | "sütun" = "n"): Task => () => {
  let x = 0, y = 0;
  do { x = k.int(lo, hi); y = k.int(2, 9); } while (x / y < (lo > 99 ? 20 : 10) || x % y > 0 !== rest);
  const q = Math.floor(x / y), z = x % y, e = `${y} · ${q}${z ? ` + ${z}` : ""} = ${x}.`;
  if (look === "qalıq") return k.n(`${x} : ${y} bölməsində qalıq neçədir?`, z, `${x} : ${y} = ${q} (q ${z}). ${e}`);
  if (look === "sütun") return k.c(`${x} : ${y} neçədir?`, z ? `${q} (q ${z})` : String(q), z ? [`${q - 1} (q ${z})`, `${q} (q ${z === 1 ? 2 : z - 1})`] : [String(q + 1), String(q - 1)], e);
  return look === "n" ? k.n(`${x} : ${y} = ?`, q, `Yoxla: ${e}`) : k.near(`${x} : ${y} neçədir?`, q, e, { step: lo > 99 ? 10 : 1 });
};

// ---------- Fiqurlar ----------
const PLANE = [["f_kvadrat", "kvadrat"], ["f_duzbucaqli", "düzbucaqlı"], ["f_romb", "romb"], ["f_trapesiya", "trapesiya"], ["f_besbucaqli", "beşbucaqlı"], ["f_ucbucaq", "üçbucaq"]] as const;
const SOLID = [["kub", "kub"], ["kuboid", "kuboid"], ["silindr", "silindr"], ["konus", "konus"], ["kure", "kürə"], ["pir_dord", "piramida"]] as const;
const SIDES = [["uc_beraber", "bərabərtərəfli"], ["uc_yanli", "bərabəryanlı"], ["uc_muxtelif", "müxtəliftərəfli"]] as const;
const ANGLES = [["uc_duz", "düzbucaqlı"], ["uc_iti", "itibucaqlı"], ["uc_kor", "korbucaqlı"]] as const;
const LINES = [["duz_paralel", "paralel"], ["duz_kesisen", "kəsişən, amma perpendikulyar deyil"], ["duz_perpen", "perpendikulyar"]] as const;
/** A square is also a rhombus and a rectangle, and a cube is a cuboid, so they never stand side by side */
const alike = (a: string, b: string) => a === b || [a, b].sort().join() === "kub,kuboid" || ((a === "kvadrat" || b === "kvadrat") && [a, b].some((x) => x === "romb" || x === "düzbucaqlı"));
const see = (k: Kit, q: string, list: readonly (readonly [string, string])[], e: (name: string) => string): Task => () => { const [d, name] = k.one(list); return k.c(q, name, k.r.shuffle(list.filter((x) => !alike(x[1], name)).map((x) => x[1])).slice(0, 3), e(name), { v: `{${d}}` }); };
/** The same, but the child chooses among drawings */
const find = (k: Kit, list: readonly (readonly [string, string])[], what = ""): Task => () => { const [d, name] = k.one(list); return k.c(`Hansı şəkildə ${name}${what} var?`, `{${d}}`, k.r.shuffle(list.filter((x) => !alike(x[1], name)).map((x) => `{${x[0]}}`)).slice(0, 3), `Burada ${name}${what} çəkilib.`); };

// ---------- Kəsrlər ----------
const colored = (k: Kit, look: "kesr" | "zolaq" | "qrup"): Task => () => { const n = k.int(3, 8), a = k.int(1, n - 1); return k.c(look === "qrup" ? "Narıncı dairələr bütün dairələrin hansı hissəsidir?" : look === "kesr" ? "Dairənin hansı hissəsi rənglidir?" : "Zolağın hansı hissəsi rənglidir?", `${a}/${n}`, [`${n - a}/${n}`, `${a}/${n + 1}`, `${n}/${a}`], `${n} bərabər hissədən ${a} hissə: ${said(a, n)}.`, { v: `{${look}_${a}_${n}}` }); };
const partOf = (k: Kit, top: boolean, look: "n" | "seç" = "n"): Task => () => { const n = k.int(top ? 3 : 2, 8), a = top ? k.int(2, n - 1) : 1, u = k.int(2, 9), e = `${n * u} : ${n} = ${u}${top ? `, ${u} · ${a} = ${u * a}` : ""}.`, q = `${n * u} ədədinin ${a}/${n} hissəsi neçədir?`; return look === "n" ? k.n(q, u * a, e) : k.near(q, u * a, e, { traps: top ? [u] : [n] }); };
const SAME = [["1/2", "2/4"], ["1/2", "3/6"], ["1/3", "2/6"], ["2/3", "4/6"], ["1/4", "2/8"], ["3/4", "6/8"], ["1/5", "2/10"]] as const;

// ---------- Ölçü ----------
const FIVE = ["bazar ertəsi", "çərşənbə axşamı", "çərşənbə", "cümə axşamı", "cümə"];
const week = (k: Kit, step: number, lo: number, hi: number) => { for (;;) { const v = FIVE.map(() => k.int(lo, hi) * step); if (new Set(v).size === 5) return v; } };
const readChart = (k: Kit, kind: "xetti" | "sutun", ask: "gün" | "çox" | "az" | "fərq"): Task => () => {
  const v = week(k, 10, 1, 5), pic = { v: `{${kind}_${v.join("_")}}` }, i = k.int(0, 4), max = v.indexOf(Math.max(...v)), min = v.indexOf(Math.min(...v)), wrong = (d: number) => k.r.shuffle(FIVE.filter((_, j) => j !== d)).slice(0, 2);
  if (ask === "gün") return k.n(`Diaqram satılan biletlərin sayını göstərir. ${FIVE[i][0].toLocaleUpperCase("az")}${FIVE[i].slice(1)} günü neçə bilet satılıb?`, v[i], `Günü tap, sonra sola bax: ${v[i]}.`, pic);
  if (ask === "çox") return k.c("Ən çox bilet hansı gün satılıb?", FIVE[max], wrong(max), `Ən yüksək yer: ${v[max]} bilet.`, pic);
  if (ask === "az") return k.c("Ən az bilet hansı gün satılıb?", FIVE[min], wrong(min), `Ən aşağı yer: ${v[min]} bilet.`, pic);
  return k.n("Ən çox və ən az bilet satılan günlərin fərqi neçə biletdir?", v[max] - v[min], `${v[max]} − ${v[min]} = ${v[max] - v[min]}.`, pic);
};
const convert = (k: Kit, big1: string, small: string, by: number, hi: number, back = false): Task => () => { const x = k.int(2, hi); return back ? k.n(`${f(x * by)} ${small} neçə ${big1} edir?`, x, `${by === 1000 ? "1 000" : by} ${small} = 1 ${big1}.`) : k.n(`${x} ${big1} neçə ${small} edir?`, x * by, `1 ${big1} = ${f(by)} ${small}, ona görə ${f(x * by)} ${small}.`); };
const mixed = (k: Kit, big1: string, small: string, by: number, step = 1): Task => () => { const x = k.int(1, 8), y = k.int(1, by / step - 1) * step; return k.n(`${x} ${big1} ${y} ${small} neçə ${small} edir?`, x * by + y, `${f(x * by)} + ${y} = ${f(x * by + y)} ${small}.`); };
const unit = (k: Kit, list: [string, string, string][], all: string[], e: string): Task => () => { const [what, right, v] = k.one(list); return k.c(`${what} hansı vahidlə ölçmək rahatdır?`, right, all.filter((x) => x !== right).slice(0, 3), e, { v }); };
const BALLS = ["qırmızı", "sarı", "yaşıl", "göy"], CHANCE = ["mütləq", "çox güman ki", "çətin ki", "mümkün deyil"];
const chance = (k: Kit): Task => () => {
  const kind = k.int(0, 3), a = k.int(0, 1), o = 1 - a, bag = [0, 0];
  bag[a] = kind === 0 ? k.int(5, 8) : kind === 1 ? 7 : kind === 2 ? 1 : 0; bag[o] = kind === 0 ? 0 : kind === 1 ? 1 : kind === 2 ? 7 : k.int(5, 8);
  return k.c(`Torbadan baxmadan bir top çıxarırıq. ${BALLS[a][0].toLocaleUpperCase("az")}${BALLS[a].slice(1)} top çıxacaqmı?`, CHANCE[kind], CHANCE.filter((_, i) => i !== kind), ["Torbada yalnız belə toplar var.", "Belə toplar çoxdur.", "Belə top cəmi birdir.", "Torbada belə top yoxdur."][kind], { v: `{torba_${bag.join("_")}}` });
};

/** Exercises and tests of the Riyaziyyat lessons in riyaziyyat.ts. Numbers are drawn anew each time. */
export const MATHS_QUESTIONS: Record<string, Set2> = {
  // ---------- Ədədlər (1000-ə qədər) ----------
  "riy-3-ucreqem": task((k) => [
    () => { const [h, t, o] = [k.int(1, 5), k.int(0, 7), k.int(1, 9)]; return k.n("Kublar hansı ədədi göstərir?", h * 100 + t * 10 + o, `${h} yüzlük, ${t} onluq, ${o} təklik.`, { v: `{blok_${h}_${t}_${o}}` }); },
    () => { const x = k.int(123, 987), d = digits(x), i = k.int(0, 2); return k.n(`${x} ədədində ${["yüzlüklər", "onluqlar", "təkliklər"][i]} mərtəbəsində hansı rəqəm var?`, d[i], `${d[0]} yüzlük, ${d[1]} onluq, ${d[2]} təklik.`); },
    () => { const h = k.int(1, 9), t = k.int(1, 9), o = k.int(1, 9); return k.n(`${h} yüzlük, ${t} onluq və ${o} təklik hansı ədəddir?`, h * 100 + t * 10 + o, `${h * 100} + ${t * 10} + ${o}.`); },
    () => k.m("Bərabər olanları birləşdir.", [["10 təklik", "1 onluq"], ["10 onluq", "1 yüzlük"], ["10 yüzlük", "1 000"]], "Hər mərtəbə əvvəlkindən 10 dəfə böyükdür."),
  ], (k) => [
    () => { let x = 0; do x = k.int(123, 987); while (new Set(digits(x)).size < 3 || digits(x).includes(0)); const d = digits(x), i = k.int(0, 2), a = d[i] * [100, 10, 1][i]; return k.c(`${x} ədədində ${d[i]} rəqəminin mərtəbə qiyməti neçədir?`, String(a), [100, 10, 1].map((w) => String(d[i] * w)), `${d[i]} rəqəmi ${["yüzlüklər", "onluqlar", "təkliklər"][i]} mərtəbəsindədir: ${a}.`); },
    () => { const h = k.int(2, 9), o = k.int(1, 9); return k.near(`${h} yüzlük və ${o} təklik hansı ədəddir?`, h * 100 + o, "Onluq yoxdur, yerinə 0 yazırıq.", { traps: [h * 10 + o, h * 100 + o * 10] }); },
    () => { const x = k.int(12, 98) * 10 + 9; return k.n(`${x} ədədindən sonra hansı ədəd gəlir?`, x + 1, `${x} + 1 = ${x + 1}.`); },
    () => { const s = k.int(1, 6) * 100 + 50; return k.n(`Sıranı davam etdir: ${s}, ${s + 50}, ${s + 100}, ...`, s + 150, "Hər ədəd 50 vahid artır."); },
    () => { const x = k.int(2, 9); return k.n(`${x} yüzlükdə neçə onluq var?`, x * 10, `1 yüzlük 10 onluqdur, ${x} yüzlük ${x * 10} onluq.`); },
  ]),
  "riy-3-forma": task((k) => [
    () => { const x = k.int(121, 989); return k.n(`"${words(x)}" rəqəmlərlə necə yazılır?`, x, `${open(x)} = ${x}.`); },
    () => { const x = k.int(121, 989), d = digits(x); return k.c(`${x} ədədinin açıq şəkli hansıdır?`, open(x), [`${d[0]} + ${d[1]} + ${d[2]}`, open(d[0] * 100 + d[2] * 10 + d[1] + (d[1] === d[2] ? 1 : 0))], "Hər rəqəmin mərtəbə qiymətini yazırıq."); },
    () => { const h = k.int(1, 9), t = k.int(1, 9), o = k.int(1, 9); return k.n(`${h * 100} + ${t * 10} + ${o} = ?`, h * 100 + t * 10 + o, `${words(h * 100 + t * 10 + o)}.`); },
    () => k.pairs("Ədədi sözlərlə yazılışı ilə birləşdir.", 3, () => { const h = k.int(1, 9), x = h * 100 + k.one([5, 50, 15]); return [String(x), words(x)]; }, "0 rəqəmi oxunmur, amma yerini saxlayır."),
  ], (k) => [
    () => { const h = k.int(2, 9), o = k.int(1, 9), x = h * 100 + o; return k.near(`"${words(x)}" hansı ədəddir?`, x, "Onluq yoxdur, yerinə 0 yazılır.", { traps: [h * 100 + o * 10, h * 10 + o] }); },
    () => { const h = k.int(1, 8), t = k.int(1, 8), o = k.int(1, 9), x = h * 100 + t * 10 + 10 + o; return k.n(`${h} yüzlük, ${t} onluq və ${10 + o} təklik hansı ədəddir?`, x, `${10 + o} təklik 1 onluq və ${o} təklikdir: ${x}.`); },
    () => { const x = k.int(21, 98) * 10; return k.n(`${x} = ? onluq`, x / 10, `${x} : 10 = ${x / 10} onluq.`); },
    () => { const x = k.int(211, 989), h = Math.floor(x / 100) * 100; return k.n(`${x} = ${h} + ?`, x - h, `${x} − ${h} = ${x - h}.`); },
    () => { const x = k.int(121, 989); return k.c(`${x} necə oxunur?`, words(x), [words(x > 890 ? x - 100 : x + 100), words(x % 100 > 89 ? x - 10 : x + 10)], `${open(x)}.`); },
  ]),
  "riy-3-muqayise": task((k) => [
    () => { const x = k.int(101, 989); return k.sign(x, k.int(101, 989)); },
    () => { const h = k.int(1, 9) * 100, x = h + k.int(10, 99); return k.sign(x, h + k.int(10, 99), undefined, undefined, "Yüzlüklər eynidir, onluqlara və təkliklərə bax."); },
    () => { const p = new Set<number>(); while (p.size < 4) p.add(k.int(120, 980)); const s = [...p].sort((x, y) => x - y); return k.o("Artan sıra ilə düz: kiçikdən böyüyə.", s.map(String), `${s.join(" < ")}.`); },
    () => { const h = k.int(3, 8) * 100, x = h + k.int(2, 8) * 10; return k.c(`Oxda işarələnən ədəd ${h + 50 > x ? h + 50 : h + 10} ədədindən böyükdür, yoxsa kiçik?`, x > (h + 50 > x ? h + 50 : h + 10) ? "böyükdür" : "kiçikdir", ["böyükdür", "kiçikdir"], "Sağdakı ədəd həmişə böyükdür.", { v: `{ox_${h}_${h + 100}_${x}}` }); },
  ], (k) => [
    () => { const p = new Set<number>(); while (p.size < 4) p.add(k.int(120, 980)); const s = [...p].sort((x, y) => y - x); return k.c(`Ən böyük ədəd hansıdır? (${k.r.shuffle(s).join(", ")})`, String(s[0]), s.slice(1).map(String), "Əvvəlcə yüzlüklərə bax."); },
    () => { const p = new Set<number>(), h = k.int(2, 9) * 100; while (p.size < 4) p.add(h + k.int(1, 99)); const s = [...p].sort((x, y) => y - x); return k.o("Azalan sıra ilə düz: böyükdən kiçiyə.", s.map(String), `${s.join(" > ")}.`); },
    () => { const t = k.int(11, 97) * 10, o = k.int(1, 4); return k.sign(t + o, t + o + k.int(-1, 1)); },
    () => { const x = k.int(210, 880); return k.c(`Hansı ədəd ${x} ədədindən kiçikdir?`, String(x - k.int(1, 90)), [String(x + k.int(1, 40)), String(x + k.int(41, 90))], "Kiçik ədəd ədəd oxunda solda durur."); },
    () => { const d = k.r.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), s = [...d].sort((x, y) => y - x); return k.n(`${d.join(", ")} rəqəmlərindən düzələn ən böyük üçrəqəmli ədəd hansıdır?`, Number(s.join("")), "Ən böyük rəqəmi yüzlüklər mərtəbəsinə qoy."); },
  ]),
  "riy-3-yuvarlaq": task((k) => [
    () => { let x = 0; do x = k.int(21, 98); while (x % 10 === 0); const a = round(x, 10), t = Math.floor(x / 10) * 10; return k.n(`${x} ədədini onluğa qədər yuvarlaqlaşdır.`, a, `Təklik ${x % 10}: ${x % 10 < 5 ? "5-dən kiçikdir, onluq dəyişmir" : "onluq 1 vahid artır"}. ${x} ≈ ${a}.`, { v: `{ox_${t}_${t + 10}_${x}}` }); },
    () => { let x = 0; do x = k.int(121, 988); while (x % 10 === 0); return k.near(`${x} ədədini onluğa qədər yuvarlaqlaşdır.`, round(x, 10), `${x} ≈ ${round(x, 10)}.`, { step: 10, traps: [round(x, 10) === x - (x % 10) ? x - (x % 10) + 10 : x - (x % 10), round(x, 100)] }); },
    () => { let x = 0; do x = k.int(121, 988); while (x % 100 === 0); return k.n(`${x} ədədini yüzlüyə qədər yuvarlaqlaşdır.`, round(x, 100), `Onluq ${digits(x)[1]}: ${x} ≈ ${f(round(x, 100))}.`); },
    () => k.c("≈ işarəsi nə deməkdir?", "Təqribən bərabərdir", ["Böyükdür", "Bərabər deyil"], "77 ≈ 80: təxminən bərabərdir."),
  ], (k) => [
    () => { let x = 0; do x = k.int(121, 988); while (x % 10 === 0); return k.n(`${x} ≈ ? (onluğa qədər)`, round(x, 10), `Təklik ${x % 10}, deməli ${round(x, 10)}.`); },
    () => { let x = 0; do x = k.int(121, 940); while (x % 100 === 0); return k.near(`${x} ≈ ? (yüzlüyə qədər)`, round(x, 100), `Onluğa bax: ${digits(x)[1]}.`, { step: 100, traps: [round(x, 10)] }); },
    () => { const a = k.int(3, 9) * 10; return k.c(`Hansı ədəd onluğa qədər yuvarlaqlaşdırılanda ${a} alınır?`, String(a + k.one([-4, -3, 2, 4])), [String(a + 7), String(a - 8)], `${a - 5} ilə ${a + 4} arasındakı ədədlər ${a} olur.`); },
    () => { const t = k.int(2, 9) * 10 + 5; return k.n(`Sonu 5 ilə bitən ${t} ədədi onluğa qədər neçə olur?`, t + 5, "Təklik 5 olanda onluq artır."); },
    () => { const x = k.int(3, 8) * 100 + k.one([12, 23, 34, 41]); return k.c(`Muzeyə ${x} nəfər gəldi. Təxminən neçə yüz nəfər?`, String(round(x, 100)), [String(round(x, 100) + 100), String(round(x, 100) - 100)], `${x} ≈ ${round(x, 100)}.`, { v: "🏛️" }); },
  ]),
  // ---------- Toplama ----------
  "riy-3-top": task((k) => [sum(k, "yox"), sum(k, "yox", "sətir"), sum(k, "yox", "seç"), sum(k, "yox", "hekayə")], (k) => [sum(k, "yox"), sum(k, "yox", "sətir"), sum(k, "yox", "seç"), sum(k, "yox", "boş"),
    () => { const h = k.int(2, 7), o = k.int(1, 4), y = k.int(1, 5); return k.near(`${h}0${o} + ${y} neçədir?`, h * 100 + o + y, "Təkliyi təkliyə əlavə edirik.", { traps: [h * 100 + o + y * 10, h * 100 + o + y * 100] }); }]),
  "riy-3-top_onluq": task((k) => [sum(k, "onluq"), sum(k, "onluq"), sum(k, "onluq", "seç"), () => { const s = k.int(11, 18); return k.c(`${s} təklik nə qədərdir?`, `1 onluq ${s - 10} təklik`, [`${s - 10} onluq 1 təklik`, `1 yüzlük ${s - 10} təklik`], "10 təklik 1 onluqdur."); }],
    (k) => [sum(k, "onluq"), sum(k, "onluq", "sətir"), sum(k, "onluq", "seç"), sum(k, "onluq", "hekayə"), sum(k, "onluq", "boş")]),
  "riy-3-top_yuzluk": task((k) => [sum(k, "yüzlük"), sum(k, "yüzlük"), sum(k, "yüzlük", "seç"), () => { const s = k.int(11, 18); return k.n(`${s} onluq hansı ədəddir?`, s * 10, `10 onluq 100, ${s - 10} onluq ${(s - 10) * 10}.`); }],
    (k) => [sum(k, "yüzlük"), sum(k, "yüzlük", "sətir"), sum(k, "yüzlük", "seç"), sum(k, "yüzlük", "hekayə"), () => { const x = k.int(5, 9) * 10 + k.int(1, 4), y = k.int(6, 9) * 10 + k.int(1, 5); return k.n(`${x} + ${y} = ?`, x + y, `Onluqların cəmi 10-dan çoxdur: ${x + y}.`, { v: `{alt_a_${x}_${y}}` }); }]),
  "riy-3-top_iki": task((k) => [sum(k, "iki"), sum(k, "iki"), sum(k, "iki", "seç"), () => { const x = k.int(92, 99), y = k.int(100 - x, 9); return k.n(`${x} + ${y} = ?`, x + y, `${x} + ${100 - x} = 100${y > 100 - x ? `, üstəgəl ${x + y - 100}` : ""}.`); }],
    (k) => [sum(k, "iki"), sum(k, "iki", "sətir"), sum(k, "iki", "seç"), sum(k, "iki", "hekayə"), sum(k, "iki", "boş")]),
  "riy-3-top_uc": task((k) => [
    () => { const x = [k.int(110, 330), k.int(110, 330), k.int(110, 330)], a = x[0] + x[1] + x[2]; return k.n(`Cəmi tap: ${x.join(" + ")}`, a, `${x[0] + x[1]} + ${x[2]} = ${a}.`, { v: `{alt_a_${x.join("_")}}` }); },
    () => { const o = k.int(1, 9), x = k.int(11, 18) * 10 + o, y = k.int(1, 4) * 10 + 10 - o, z = k.int(101, 199); return k.c(`${x} + ${z} + ${y}: əvvəl hansı ikisini toplamaq asandır?`, `${x} və ${y}`, [`${x} və ${z}`, `${z} və ${y}`], `${x} + ${y} = ${x + y}, yuvarlaq ədəd.`); },
    () => { const o = k.int(1, 9), x = k.int(2, 6) * 10 + o, y = k.int(1, 3) * 10 + 10 - o, z = k.int(1, 6) * 100; return k.n(`${x} + ${z} + ${y} = ?`, x + y + z, `${x} + ${y} = ${x + y}, sonra ${z} əlavə et.`); },
    () => { const x = [k.int(20, 60), k.int(20, 60), k.int(20, 60)]; return k.n(`Üç gündə ${x[0]}, ${x[1]} və ${x[2]} səhifə oxudun. Cəmi neçə səhifə?`, x[0] + x[1] + x[2], `${x.join(" + ")} = ${x[0] + x[1] + x[2]}.`, { v: "📖" }); },
  ], (k) => [
    () => { const x = [k.int(110, 330), k.int(30, 99), k.int(110, 330)], a = x[0] + x[1] + x[2]; return k.n(`Hesabla: ${x.join(" + ")}`, a, `${x[0] + x[1]} + ${x[2]} = ${a}.`, { v: `{alt_a_${x.join("_")}}` }); },
    () => k.c("Toplananların yerini dəyişsək, cəm necə olar?", "Dəyişməz", ["Artar", "Azalar"], "2 + 3 də, 3 + 2 də 5 edir."),
    () => { const t = k.int(1, 9) * 10, z = k.int(2, 8) * 100; return k.near(`${t} + ${z} + ${100 - t} neçədir?`, z + 100, `${t} + ${100 - t} = 100.`, { step: 100, traps: [z + 90] }); },
    () => { const x = [k.int(2, 9), k.int(2, 9), k.int(2, 9), k.int(2, 9)]; return k.n(`${x.join(" + ")} = ?`, x.reduce((p, q) => p + q), "Cəmi 10 edən cütləri axtar."); },
    () => { const x = [k.int(98, 180), k.int(98, 180), k.int(98, 180)]; return k.n(`Üç sinif paralelində ${x[0]}, ${x[1]} və ${x[2]} şagird var. Cəmi neçə şagird var?`, x[0] + x[1] + x[2], `${x.join(" + ")} = ${x[0] + x[1] + x[2]}.`, { v: "🏫" }); },
  ]),
  "riy-3-top_usul": task((k) => [
    () => { const h = k.int(1, 6) * 100, d = k.int(1, 4), y = k.int(11, 60); return k.n(`${h + 100 - d} + ${y} = ?`, h + 100 - d + y, `${h + 100} + ${y - d} = ${h + 100 + y - d}.`); },
    () => { const d = k.int(2, 4), x = k.int(12, 48) * 10 - d, y = k.int(21, 69); return k.c(`${x} + ${y} misalını necə asanlaşdırarıq?`, `${x + d} + ${y - d}`, [`${x + d} + ${y + d}`, `${x + d} + ${y}`], `Birinə ${d} əlavə etdik, o birindən ${d} çıxdıq.`); },
    () => { const [x, y] = addends(k, "onluq"), p = digits(x), q = digits(y); return k.n(`${(p[0] + q[0]) * 100} + ${(p[1] + q[1]) * 10} + ${p[2] + q[2]} = ?`, x + y, `Bu, ${x} + ${y} misalının mərtəbələrə ayrılmış cavabıdır: ${x + y}.`); },
    () => { const [x, y] = addends(k, "yox"); return k.c(`${x} + ${y} misalını mərtəbələrə ayır.`, `${digits(x)[0] * 100 + digits(y)[0] * 100} + ${(digits(x)[1] + digits(y)[1]) * 10} + ${digits(x)[2] + digits(y)[2]}`, [`${digits(x)[0] + digits(y)[0]} + ${digits(x)[1] + digits(y)[1] + 10} + ${digits(x)[2] + digits(y)[2]}`, `${digits(x)[0] * 100 + digits(y)[0] * 100 + 100} + ${(digits(x)[1] + digits(y)[1]) * 10} + ${digits(x)[2] + digits(y)[2]}`], `Cavab ${x + y}.`); },
  ], (k) => [
    () => { const d = k.int(1, 4), x = k.int(2, 7) * 100 - d, y = k.int(101, 250); return k.n(`Asan yolla hesabla: ${x} + ${y}`, x + y, `${x + d} + ${y - d} = ${x + y}.`); },
    () => { const d = k.int(1, 4), x = k.int(2, 8) * 100 - d; return k.n(`${x} ədədinə neçə əlavə etsək, ${x + d} olar?`, d, `${x + d} − ${x} = ${d}.`); },
    () => { const x = k.int(21, 79) * 10; return k.n(`${x} + ? = 1 000`, 1000 - x, `1 000 − ${x} = ${1000 - x}.`); },
    sum(k, "onluq", "seç"), sum(k, "iki", "sətir"),
  ]),
  // ---------- Çıxma ----------
  "riy-3-cix": task((k) => [minus(k, "yox"), minus(k, "yox", "sətir"), () => k.m("578 − 143 = 435. Hansı necə adlanır?", [["578", "azalan"], ["143", "çıxılan"], ["435", "fərq"]], "Azalandan çıxılanı çıxırıq, fərq alınır."), minus(k, "yox", "hekayə")],
    (k) => [minus(k, "yox"), minus(k, "yox", "sətir"), minus(k, "yox", "seç"), minus(k, "yox", "yoxla"), minus(k, "yox", "hekayə")]),
  "riy-3-cix_onluq": task((k) => [minus(k, "onluq"), minus(k, "onluq"), minus(k, "onluq", "seç"), () => { const t = k.int(3, 8), o = k.int(1, 4); return k.c(`${t} onluq ${o} təklikdən 1 onluq ayırıb təkliklərə versək, nə alınar?`, `${t - 1} onluq ${o + 10} təklik`, [`${t} onluq ${o + 10} təklik`, `${t - 1} onluq ${o + 1} təklik`], "Onluq bir vahid azalır, təklik 10 vahid artır."); }],
    (k) => [minus(k, "onluq"), minus(k, "onluq", "sətir"), minus(k, "onluq", "seç"), minus(k, "onluq", "yoxla"), minus(k, "onluq", "hekayə")]),
  "riy-3-cix_yuzluk": task((k) => [minus(k, "yüzlük"), minus(k, "yüzlük"), minus(k, "yüzlük", "seç"), () => k.n("1 yüzlük neçə onluqdur?", 10, "100 = 10 onluq.", { v: "{blok_1_0_0}" })],
    (k) => [minus(k, "yüzlük"), minus(k, "yüzlük", "sətir"), minus(k, "yüzlük", "seç"), minus(k, "yüzlük", "yoxla"), minus(k, "yüzlük", "hekayə")]),
  "riy-3-cix_iki": task((k) => [minus(k, "iki"), minus(k, "iki"), minus(k, "iki", "seç"), () => { const x = k.int(2, 9) * 100, y = k.int(11, 89); return k.n(`${x} − ${y} = ?`, x - y, `Yoxla: ${x - y} + ${y} = ${x}.`, { v: `{alt_s_${x}_${y}}` }); }],
    (k) => [minus(k, "iki"), minus(k, "iki", "sətir"), minus(k, "iki", "seç"), minus(k, "iki", "hekayə"), () => { const x = k.int(2, 8) * 100 + k.int(1, 5), y = k.int(16, 99); return k.n(`Diqqətli ol: ${x} − ${y} = ?`, x - y, `Onluqda 0 var, əvvəl yüzlükdən ayırırıq. Cavab ${x - y}.`, { v: `{alt_s_${x}_${y}}` }); }]),
  "riy-3-cix_usul": task((k) => [
    () => { const d = k.int(1, 4), y = k.int(3, 8) * 10 - d, x = k.int(110, 190); return k.c(`${x} − ${y} misalını necə asanlaşdırarıq?`, `${x + d} − ${y + d}`, [`${x} − ${y + d}`, `${x - d} − ${y + d}`], `Hər ikisinə ${d} əlavə etsək, fərq dəyişmir.`); },
    () => { const d = k.int(1, 4), y = k.int(2, 5) * 100 - d, x = y + k.int(110, 300); return k.n(`Asan yolla hesabla: ${x} − ${y}`, x - y, `${x + d} − ${y + d} = ${x - y}.`); },
    () => { const o = k.int(11, 49), h = k.int(2, 8) * 100, m = k.int(2, 5) * 10; return k.n(`${h + o} − ${o} − ${m} = ?`, h - m, `${h + o} − ${o} = ${h}, ${h} − ${m} = ${h - m}.`); },
    () => { const a = k.int(8, 10), d = k.int(25, 31), y = k.int(3, 9); return k.n(`Qızın ${a}, atasının ${a + d} yaşı var. ${y} ildən sonra yaş fərqi neçə olacaq?`, d, "Hər ikisi eyni qədər böyüyür, fərq dəyişmir.", { v: "👨‍👧" }); },
  ], (k) => [
    () => { const d = k.int(1, 4), y = k.int(2, 6) * 100 - d, x = y + k.int(105, 290); return k.n(`${x} − ${y} = ?`, x - y, `${x + d} − ${y + d} = ${x - y}.`); },
    () => { const o = k.int(11, 49), h = k.int(2, 8) * 100, m = k.int(2, 4) * 10; return k.c(`${h + o} − ${o + m}: çıxılanı necə ayırmaq rahatdır?`, `${o} və ${m}`, [`${o + m - 1} və 1`, `${o + 5} və ${m - 5}`], `${h + o} − ${o} = ${h}, sonra ${m} çıx.`); },
    () => k.c("Azalana və çıxılana 5 əlavə etsək, fərq necə dəyişər?", "Dəyişməz", ["5 artar", "10 artar"], "Yaş fərqi kimi: hər ikisi eyni qədər böyüyür."),
    minus(k, "iki", "sətir"), minus(k, "onluq", "seç"),
  ]),
  "riy-3-teqribi": task((k) => [
    () => { const x = k.int(110, 480), y = k.int(110, 480); return k.n(`Yüzlüyə qədər yuvarlaqlaşdırıb topla: ${x} + ${y}`, round(x, 100) + round(y, 100), `${round(x, 100)} + ${round(y, 100)} = ${f(round(x, 100) + round(y, 100))}.`); },
    () => { const x = k.int(510, 940), y = k.int(110, 440); return k.n(`Yüzlüyə qədər yuvarlaqlaşdırıb çıx: ${x} − ${y}`, round(x, 100) - round(y, 100), `${round(x, 100)} − ${round(y, 100)}.`); },
    () => { const x = k.int(21, 88), y = k.int(21, 88); return k.n(`Onluğa qədər yuvarlaqlaşdırıb topla: ${x} + ${y}`, round(x, 10) + round(y, 10), `${round(x, 10)} + ${round(y, 10)}.`); },
    () => { const x = k.int(210, 390), y = k.int(210, 390), s = round(x + y, 100); return k.c(`Stol ${x} manat, şkaf ${y} manatdır. Təxminən neçə manat lazımdır?`, String(s), [String(s + 300), String(s - 300)], `Dəqiq cavab ${x + y}, bu da ${s} ədədinə yaxındır.`, { v: "🛒" }); },
  ], (k) => [
    () => { const x = k.int(110, 440), y = k.int(110, 440); return k.near(`${x} + ${y} təxminən neçədir? (yüzlüyə qədər)`, round(x, 100) + round(y, 100), `${round(x, 100)} + ${round(y, 100)}.`, { step: 100 }); },
    () => { const x = k.int(510, 890), y = k.int(110, 390); return k.near(`${x} − ${y} təxminən neçədir? (onluğa qədər)`, round(x, 10) - round(y, 10), `${round(x, 10)} − ${round(y, 10)}.`, { step: 50 }); },
    () => k.c("Hansı üsul dəqiq cavaba daha yaxın olur?", "Onluğa qədər yuvarlaqlaşdırma", ["Yüzlüyə qədər yuvarlaqlaşdırma", "Heç biri"], "Onluq kiçikdir, ona görə səhv də az olur."),
    () => { const x = k.int(210, 290), y = k.int(310, 390); return k.c(`${x} və ${y} manatlıq iki şey alırsan. 800 manat çatarmı?`, "Bəli", ["Xeyr"], `Ən çoxu 300 + 400 = 700 manat edər. Dəqiq: ${x + y}.`, { v: "💰" }); },
    () => { const [x, y] = addends(k, "iki"), a = x + y, w = a > 500 ? a - 300 : a + 300; return k.c(`${x} + ${y} üçün hansı cavab ağlabatandır?`, String(a), [String(w), String(a + 1000)], `Təxminən ${round(x, 100)} + ${round(y, 100)} = ${f(round(x, 100) + round(y, 100))}.`); },
  ]),
  // ---------- Vurma və bölmə ----------
  "riy-3-cedvel": task((k) => [times(k, [6, 7]), times(k, [6, 7], "seç"), matchTimes(k, [6, 7]), boxes(k, [6, 7])],
    (k) => [times(k, [6, 7]), times(k, [6, 7], "seç"), () => { const x = k.int(3, 9), y = k.one([6, 7]); return k.n(`▢ · ${y} = ${x * y}. Boş xanada hansı ədəd olmalıdır?`, x, `${x * y} : ${y} = ${x}.`); }, boxes(k, [6, 7]), () => k.c("8 · 7 misalını necə hissələrə ayırmaq olar?", "8 · 5 və 8 · 2", ["8 · 5 və 8 · 3", "4 · 7 və 2 · 7"], "7 = 5 + 2, ona görə 40 + 16 = 56.")]),
  "riy-3-vurma8": task((k) => [times(k, [8, 9]), () => { const x = k.int(3, 9); return k.n(`Fəndlə hesabla: 9 · ${x}`, 9 * x, `${x * 10} − ${x} = ${9 * x}.`); }, matchTimes(k, [8, 9, 10]), boxes(k, [8, 9, 10])],
    (k) => [times(k, [8, 9]), times(k, [8, 9], "seç"), () => { const x = k.int(2, 10); return k.n(`${x} · 10 = ?`, x * 10, "Sağına bir 0 yazırıq."); }, () => { const x = k.int(3, 9); return k.n(`${x} hörümçəyin cəmi neçə ayağı var? (Bir hörümçəyin 8 ayağı var.)`, x * 8, `${x} · 8 = ${x * 8}.`, { v: "🕷️" }); }, () => { const x = k.int(4, 9); return k.c(`${x} · 9 hansına bərabərdir?`, `${x * 10} − ${x}`, [`${x * 10} − 9`, `${x * 10} + ${x}`], `9 = 10 − 1, ona görə bir dəfə ${x} çıxırıq.`); }]),
  "riy-3-bolme2": task((k) => [share(k, [2, 3, 4, 5]), share(k, [2, 3, 4, 5], "aile"), matchShare(k, [2, 3, 4, 5]), shared(k, [2, 3, 4, 5])],
    (k) => [share(k, [2, 3]), share(k, [4, 5], "seç"), share(k, [2, 3, 4, 5], "aile"), shared(k, [2, 3, 4, 5]), () => { const x = k.int(2, 9); return k.c(`0 : ${x} neçədir?`, "0", [String(x), "Bölmək olmaz"], "Heç nəyi paylasan, hərəyə 0 düşər. Yalnız 0-a bölmək olmaz."); }]),
  "riy-3-bolme6": task((k) => [share(k, [6, 7]), share(k, [6, 7], "aile"), matchShare(k, [6, 7]), shared(k, [6, 7])],
    (k) => [share(k, [6]), share(k, [7]), share(k, [6, 7], "seç"), shared(k, [6, 7]), () => { const x = k.int(2, 8); return k.n(`${x * 7} gün neçə həftədir?`, x, `1 həftə 7 gündür: ${x * 7} : 7 = ${x}.`, { v: "📅" }); }]),
  "riy-3-bolme8": task((k) => [share(k, [8, 9]), share(k, [8, 9], "aile"), matchShare(k, [8, 9, 10]), shared(k, [8, 9])],
    (k) => [share(k, [8]), share(k, [9]), share(k, [8, 9], "seç"), () => { const x = k.int(3, 10); return k.n(`${x * 10} yumurtanı onluq qablara yığdılar. Neçə qab lazım oldu?`, x, `${x * 10} : 10 = ${x}.`, { v: "🥚" }); }, () => { const y = k.one([8, 9]), q = k.int(3, 9); return k.c(`${y * q} : ${y} = ${q} misalını necə yoxlayarıq?`, `${q} · ${y}`, [`${y * q} + ${y}`, `${y * q} − ${q}`], "Bölməni vurma ilə yoxlayırıq."); }]),
  "riy-3-mechul": task((k) => {
    const pair = () => [k.int(3, 9), k.int(3, 9)] as const;
    return [
      () => { const [x, y] = pair(); return k.n(`${x} · ? = ${x * y}`, y, `${x * y} : ${x} = ${y}.`); }, () => { const [x, y] = pair(); return k.n(`? : ${x} = ${y}`, x * y, `Bölünəni tapmaq üçün vur: ${y} · ${x} = ${x * y}.`); },
      () => { const [x, y] = pair(); return k.n(`${x * y} : ? = ${y}`, x, `${x * y} : ${y} = ${x}.`); }, () => k.m("Nəyi necə tapırıq?", [["? · 5 = 35", "35 : 5"], ["? : 5 = 7", "7 · 5"], ["45 : ? = 9", "45 : 9"]], "Bölünən gizlidirsə, vururuq, qalan hallarda bölürük."),
    ];
  }, (k) => {
    const pair = () => [k.int(3, 9), k.int(3, 9)] as const;
    return [
      () => { const [x, y] = pair(); return k.n(`? · ${x} = ${x * y}`, y, `${x * y} : ${x} = ${y}.`); }, () => { const [x, y] = pair(); return k.near(`? : ${x} = ${y}. Məchul neçədir?`, x * y, `${x} · ${y} = ${x * y}.`, { step: x, traps: [x + y] }); },
      () => { const [x, y] = pair(); return k.n(`${x * y} : ? = ${x}`, y, `${x * y} : ${x} = ${y}.`); }, () => { const [x, y] = pair(); return k.n(`Üçbucağın yuxarısında hansı ədəd gizlənib? (${x} və ${y})`, x * y, `${x} · ${y} = ${x * y}.`, { v: `{aile_0_${x}_${y}}` }); },
      () => { const [x, y] = pair(); return k.n(`Bir ədədi ${x} ədədinə böldüm, ${y} alındı. Hansı ədədi böldüm?`, x * y, `${y} · ${x} = ${x * y}.`, { v: "🤔" }); },
    ];
  }),
  // ---------- Riyazi ifadələr. Tənlik ----------
  "riy-3-ardicil": task((k) => {
    const abc = () => [k.int(2, 9), k.int(2, 9), k.int(2, 9)] as const;
    return [
      () => { const [x, y, z] = abc(); return k.n(`${x} + ${y} · ${z} = ?`, x + y * z, `Əvvəl vurma: ${y} · ${z} = ${y * z}, sonra ${x} + ${y * z}.`); }, () => { const [x, y, z] = abc(); return k.n(`(${x} + ${y}) · ${z} = ?`, (x + y) * z, `Əvvəl mötərizə: ${x + y}, sonra ${x + y} · ${z}.`); },
      () => { const [x, y, z] = abc(), a = x * 10; return k.n(`${a} − ${y} + ${z} = ?`, a - y + z, `Soldan sağa: ${a - y} + ${z}.`); }, () => k.o("Əməllərin sırasını düz.", ["mötərizə", "vurma və bölmə", "toplama və çıxma"], "Mötərizə həmişə birincidir."),
    ];
  }, (k) => {
    const abc = () => [k.int(2, 9), k.int(2, 9), k.int(2, 9)] as const;
    return [
      () => { const [x, y, z] = abc(); return k.near(`${x} + ${y} · ${z} neçədir?`, x + y * z, `Əvvəl ${y} · ${z} = ${y * z}.`, { step: 2, traps: [(x + y) * z] }); }, () => { const [x, y, z] = abc(); return k.n(`${50 + x} − ${y * z} : ${z} = ?`, 50 + x - y, `Əvvəl bölmə: ${y * z} : ${z} = ${y}.`); },
      () => { const [x, y, z] = abc(); return k.n(`${x} · (${y + z} − ${z}) = ?`, x * y, `Mötərizədə ${y} alınır, ${x} · ${y} = ${x * y}.`); }, () => { const [x, y, z] = abc(); return k.c(`${40 + x} − ${y} · ${z} ifadəsində hansı əməl birincidir?`, "vurma", ["çıxma", "fərqi yoxdur"], "Vurma çıxmadan qabaq gəlir."); },
      () => { const y = k.int(2, 5), x = k.int(2, 6); return k.n(`${x} qutunun hər birində ${y + 3} konfet var idi. ${y} konfet yedilər. Neçəsi qaldı?`, x * (y + 3) - y, `${x} · ${y + 3} − ${y} = ${x * (y + 3) - y}.`, { v: "🍬" }); },
    ];
  }),
  "riy-3-deyisen": task((k) => [
    () => { const x = k.int(5, 40), a = k.int(3, 20); return k.n(`a = ${a} olduqda ${x} + a neçədir?`, x + a, `${x} + ${a} = ${x + a}.`); }, () => { const x = k.int(3, 9), b = k.int(3, 9); return k.n(`b = ${b} olduqda ${x} · b neçədir?`, x * b, `${x} · ${b} = ${x * b}.`); },
    () => { const s = k.int(3, 9), p = k.r.shuffle([2, 4, 5, 7, 10]).slice(0, 3); return k.m(`Robot hər ədədə ${s} əlavə edir. Nə çıxacaq?`, p.map((x) => [String(x), String(x + s)] as [string, string]), `Giriş a, çıxış a + ${s}.`); }, () => k.c("Bankada 12 kürəcik var idi. Daha n kürəcik qoydular. İndi neçədir?", "12 + n", ["12 − n", "12 · n"], "Əlavə etdik, deməli toplayırıq.", { v: "🔮" }),
  ], (k) => [
    () => { const c = k.int(12, 40), x = k.int(50, 99); return k.n(`c = ${c} olduqda ${x} − c neçədir?`, x - c, `${x} − ${c} = ${x - c}.`); }, () => { const y = k.int(2, 9), q = k.int(2, 9); return k.n(`d = ${y * q} olduqda d : ${y} neçədir?`, q, `${y * q} : ${y} = ${q}.`); },
    () => { const x = k.int(3, 9), a = k.int(2, 9), z = k.int(2, 20); return k.n(`a = ${a} olduqda ${x} · a + ${z} neçədir?`, x * a + z, `${x * a} + ${z} = ${x * a + z}.`); }, () => { const s = k.int(3, 8); return k.c(`Robot 2 ədədini ${2 * s}, 5 ədədini ${5 * s} etdi. O nə edir?`, `${s} ədədinə vurur`, [`${s} əlavə edir`, `${2 * s - 2} əlavə edir`], `2 · ${s} = ${2 * s}, 5 · ${s} = ${5 * s}.`, { v: "🤖" }); },
    () => k.c("30 güldən n dənəsi satıldı. Qalan güllər hansı ifadədir?", "30 − n", ["30 + n", "n − 30"], "Satılanı çıxırıq.", { v: "🌹" }),
  ]),
  "riy-3-tenlik": task((k) => [
    () => { const x = k.int(2, 9), y = k.int(2, 9); return k.n(`Tərəzi tarazlıqdadır: x + ${y} = ${x + y}. x neçədir?`, x, `x = ${x + y} − ${y} = ${x}.`, { v: `{terezi_x_${y}_e_${x + y}}` }); }, () => { const x = k.int(12, 60), y = k.int(3, 11); return k.n(`x − ${y} = ${x - y}. x neçədir?`, x, `x = ${x - y} + ${y} = ${x}.`); },
    () => { const x = k.int(3, 20), s = x + k.int(5, 30); return k.n(`${s} − x = ${s - x}. x neçədir?`, x, `x = ${s} − ${s - x} = ${x}.`); }, () => k.c("Hansı tənlikdir?", "x + 8 = 15", ["7 + 8 = 15", "x + 8"], "Tənlikdə həm məchul, həm də bərabər işarəsi var."),
  ], (k) => [
    () => { const x = k.int(15, 60), y = k.int(11, 40); return k.n(`x + ${y} = ${x + y}. x = ?`, x, `${x + y} − ${y} = ${x}.`); }, () => { const x = k.int(20, 80), y = k.int(5, 19); return k.near(`y − ${y} = ${x - y}. y neçədir?`, x, `${x - y} + ${y} = ${x}.`, { traps: [Math.abs(x - 2 * y)] }); },
    () => { const x = k.int(5, 30), y = k.int(31, 60); return k.c(`${y} − n = ${y - x} tənliyində n-i necə tapırıq?`, `${y} − ${y - x}`, [`${y} + ${y - x}`, `${y - x} + ${y - x}`], `n = ${x}. Azalandan fərqi çıxırıq.`); }, () => { const x = k.int(4, 9), s = k.int(3, 9); return k.c(`Bir ədədə ${s} əlavə etdim, ${x + s} alındı. Uyğun tənlik hansıdır?`, `x + ${s} = ${x + s}`, [`x − ${s} = ${x + s}`, `${x + s} + x = ${s}`], `x = ${x}.`); },
    () => { const x = k.int(4, 12), g = k.int(13, 25); return k.n(`${g + x} stikerin vardı. Dostuna bir neçəsini verdin, ${g} qaldı. Neçəsini verdin?`, x, `${g + x} − x = ${g}, x = ${x}.`, { v: "⭐" }); },
  ]),
  // ---------- Həndəsi fiqurlar ----------
  "riy-3-xetler": task((k) => [
    see(k, "Şəkildəki düz xətlər necədir?", LINES, (n) => (n === "paralel" ? "Onlar heç vaxt kəsişmir." : n === "perpendikulyar" ? "Düz bucaq yaranıb." : "Bir nöqtədə görüşürlər, amma bucaq düz deyil.")), () => k.m("Əşyanı xətlərlə birləşdir.", [["dəmir yolu relsləri", "paralel"], ["açıq qayçının ağızları", "iti bucaqla kəsişən"], ["künclüyün kənarları", "düz bucaqla kəsişən"]], "Ətrafına bax, belə xətlər çoxdur!"),
    () => k.c("Paralel düz xətlərin şəklini tap.", "{duz_paralel}", ["{duz_kesisen}", "{duz_perpen}"], "Aralarındakı məsafə həmişə eynidir."), () => k.c("ABC üçbucağının tərəfləri hansılardır?", "AB, BC, AC", ["A, B, C", "AD, BD, CD"], "Tərəf iki təpəni birləşdirən parçadır.", { v: "{f_ucbucaq}" }),
  ], (k) => [
    see(k, "Bu düz xətlər necə adlanır?", LINES, (n) => `Düzgün cavab: ${n}.`), () => k.c("Perpendikulyar düz xətlər hansı bucağı əmələ gətirir?", "düz bucaq", ["iti bucaq", "kor bucaq"], "Kitabın küncü kimi.", { v: "📐" }), () => k.n("İki paralel düz xəttin neçə ortaq nöqtəsi var?", 0, "Paralel xətlər kəsişmir."),
    () => { const h = k.one([3, 9]); return k.c(`Saat tam ${h} olanda əqrəblər necə durur?`, "perpendikulyar", ["paralel", "üst-üstə"], "Aralarında düz bucaq yaranır.", { v: `{saat_${h}_0}` }); }, () => k.c("Bütün perpendikulyar xətlər kəsişirmi?", "Bəli", ["Xeyr"], "Perpendikulyar xətlər düz bucaq yaradaraq kəsişir."),
  ]),
  "riy-3-mustevi": task((k) => [
    see(k, "Bu üçbucaq tərəflərinə görə necədir?", SIDES, (n) => `Bu, ${n} üçbucaqdır.`), see(k, "Bu üçbucaq bucaqlarına görə necədir?", ANGLES, (n) => `Bu, ${n} üçbucaqdır.`), find(k, PLANE), () => k.m("Fiquru təsviri ilə birləşdir.", [["kvadrat", "4 bərabər tərəf, 4 düz bucaq"], ["trapesiya", "yalnız 2 tərəfi paralel"], ["üçbucaq", "3 tərəf"]], "Fiquru tərəflərinə və bucaqlarına görə tanıyırıq."),
  ], (k) => [
    see(k, "Bu fiqurun adı nədir?", PLANE, (n) => `Bu, ${n} fiqurudur.`), see(k, "Üçbucağın bucaqlarına bax. O necədir?", ANGLES, (n) => `Bu, ${n} üçbucaqdır.`),
    () => { const a = k.int(4, 9), t = k.int(0, 2), s = t === 0 ? [a, a, a] : t === 1 ? [a, a, a - 2] : [a, a - 1, a - 2]; return k.c(`Tərəfləri ${s.join(" sm, ")} sm olan üçbucaq necədir?`, SIDES[t][1], SIDES.map((x) => x[1]), `Bərabər tərəflərin sayına bax: ${SIDES[t][1]}.`); },
    () => k.c("Yalnız iki tərəfi paralel olan dördbucaqlı hansıdır?", "trapesiya", ["romb", "kvadrat"], "O birilərin hər iki cüt tərəfi paraleldir."), () => k.c("Rombla kvadratın oxşarlığı nədir?", "Bütün tərəfləri bərabərdir", ["Bütün bucaqları düzdür", "Üç tərəfi var"], "Rombun bucaqları düz olmaya bilər.", { v: "{f_romb} {f_kvadrat}" }),
  ]),
  "riy-3-simmetriya": task((k) => [
    () => k.c("Qırıq xətt simmetriya oxudurmu?", "Bəli", ["Xeyr"], "Qatlasaq, iki tərəf üst-üstə düşər.", { v: "{ox_urek}" }), () => k.c("Düzbucaqlının küncdən-küncə çəkilən xətti simmetriya oxudurmu?", "Xeyr", ["Bəli"], "Kağız götür və qatla: tərəflər üst-üstə düşmür!", { v: "{ox_sehv}" }),
    () => (k.flip() ? k.c("Bu nədir: güzgü əksi, yoxsa yerdəyişmə?", "güzgü əksi", ["yerdəyişmə"], "Fiqur çevrilib, sağ ilə sol yerini dəyişib.", { v: "{guzgu}" }) : k.c("Bu nədir: güzgü əksi, yoxsa yerdəyişmə?", "yerdəyişmə", ["güzgü əksi"], "Fiqur çevrilməyib, yalnız sürüşüb.", { v: "{yerdeyisme}" })),
    () => k.c("Simmetriya oxu olmayan fiquru tap.", "{simmetrik_deyil}", ["{f_kvadrat}", "{f_ucbucaq}"], "Onu heç bir xətt üzrə tən qatlamaq olmur."),
  ], (k) => [
    () => k.n("Kvadratın neçə simmetriya oxu var?", 4, "İki orta xətt və iki diaqonal.", { v: "{ox_kvadrat}" }), () => k.c("Hansı hərf simmetrikdir?", k.one(["A", "M", "H", "O", "T"]), ["F", "R"], "Onu ortadan qatlamaq olar."),
    () => k.c("Yerdəyişmədə nə dəyişir?", "Yalnız fiqurun yeri", ["Fiqurun ölçüsü", "Fiqurun forması"], "Fiqur sürüşür, özü isə eyni qalır."), () => k.c("Hansı şəkildə güzgü əksi var?", "{guzgu}", ["{yerdeyisme}", "{duz_paralel}"], "Güzgüdəki kimi tərs dayanıb."),
    () => { const [v, a] = k.one([["🦋", "Bəli"], ["❤️", "Bəli"], ["🐌", "Xeyr"], ["🐘", "Xeyr"]] as const); return k.c("Bu şəkil simmetrikdirmi?", a, ["Bəli", "Xeyr"], a === "Bəli" ? "Ortadan qatlasaq, tərəflər üst-üstə düşər." : "İki tərəfi fərqlidir.", { v }); },
  ]),
  "riy-3-feza": task((k) => [
    see(k, "Bu fəza fiqurunun adı nədir?", SOLID, (n) => `Bu, ${n} fiqurudur.`), see(k, "Piramidanın oturacağına bax. O hansıdır?", [["pir_uc", "üçbucaqlı piramida"], ["pir_dord", "dördbucaqlı piramida"], ["pir_bes", "beşbucaqlı piramida"]], (n) => `Bu, ${n}dır.`),
    () => k.m("Kubu sayaq.", [["üz", "6"], ["til", "12"], ["təpə", "8"]], "Bir oyun zərini götür və say."), () => k.c("Hansı fiqur prizmadır?", k.one(["{pr_uc}", "{pr_bes}", "{kuboid}"]), ["{pir_dord}", "{konus}", "{kure}"], "Prizmanın iki eyni oturacağı var."),
  ], (k) => [
    see(k, "Fiquru tanı.", SOLID, (n) => `Bu, ${n} fiqurudur.`), () => { const [n, a] = k.one([["Üçbucaqlı", 4], ["Dördbucaqlı", 5], ["Beşbucaqlı", 6]] as const); return k.n(`${n} piramidanın neçə üzü var?`, a, `1 oturacaq və ${a - 1} yan üz.`, { v: `{pir_${{ 4: "uc", 5: "dord", 6: "bes" }[a]}}` }); },
    () => { const [v, a] = k.one([["⚽", "kürə"], ["🎲", "kub"], ["🥫", "silindr"]] as const); return k.c("Bu əşya hansı fiqura bənzəyir?", a, ["kürə", "kub", "silindr"], `Bu əşya ${a} şəklindədir.`, { v }); },
    () => k.c("Hansı fiqurun təpəsi yoxdur?", "{kure}", ["{kub}", "{pir_dord}"], "Kürə hər tərəfdən yumrudur."), () => k.c("Bütün üzləri kvadrat olan fiqur hansıdır?", "kub", ["kuboid", "konus"], "Kuboidin üzləri düzbucaqlıdır."),
  ]),
  "riy-3-elaqe": task((k) => [
    () => k.m("Oturacağı hansı fiqurdur?", [["{silindr}", "dairə"], ["{kub}", "kvadrat"], ["{pr_uc}", "üçbucaq"]], "Boyaya batırıb kağıza bassan, bu izlər qalar."), () => { const [d, a] = k.one([["konus", "dairə"], ["silindr", "dairə"], ["kub", "kvadrat"], ["kure", "dairə"]] as const); return k.c("Bu fiqura üstdən baxanda nə görərik?", a, ["dairə", "kvadrat", "üçbucaq"], `Üstdən ${a} görünür.`, { v: `{${d}}` }); },
    () => k.n("Üçbucaqlı prizmanın neçə üçbucaq üzü var?", 2, "İki oturacağı üçbucaqdır.", { v: "{pr_uc}" }), () => k.c("Yandan üçbucaq kimi görünən fiqur hansıdır?", "{konus}", ["{silindr}", "{kub}"], "Konus yuxarıya doğru daralır."),
  ], (k) => [
    () => { const [d, a] = k.one([["silindr", "düzbucaqlı"], ["konus", "üçbucaq"], ["kure", "dairə"], ["kub", "kvadrat"]] as const); return k.c("Bu fiqura düz yandan baxanda nə görərik?", a, (a === "kvadrat" ? ["üçbucaq", "dairə"] : ["düzbucaqlı", "üçbucaq", "dairə"]).filter((x) => x !== a), `Yandan ${a} görünür.`, { v: `{${d}}` }); },
    () => k.n("Dördbucaqlı piramidanın neçə üçbucaq üzü var?", 4, "4 yan üz üçbucaqdır, oturacaq isə dördbucaqlı.", { v: "{pir_dord}" }), () => k.c("Kub düzəltmək üçün hansı fiqurlar lazımdır?", "6 kvadrat", ["4 kvadrat", "6 üçbucaq"], "Kubun 6 üzü var, hamısı kvadratdır.", { v: "{kub}" }),
    () => k.c("4 üçbucaq və 1 kvadratdan nə düzəlir?", "{pir_dord}", ["{kub}", "{pr_uc}"], "Kvadrat oturacaq olur, üçbucaqlar yuxarıda birləşir."), () => k.c("Oturacaqları dairə olan fiqur hansıdır?", "silindr", ["prizma", "piramida"], "Silindrin üstü və altı dairədir.", { v: "🥁" }),
  ]),
  // ---------- Vurma və bölmə. 2-ci hissə ----------
  "riy-3-xasse": task((k) => [
    () => { const x = k.int(2, 5), y = k.int(6, 9), z = k.int(3, 6); return k.n(`(${x} + ${y}) · ${z} = ${x * z} + ?`, y * z, `İkinci toplananı da vururuq: ${y} · ${z} = ${y * z}.`); }, () => { const x = k.int(2, 9), y = k.int(2, 9); return k.n(`${x} · ${y * 10} = ?`, x * y * 10, `${x} · ${y} = ${x * y}, sağına 0 yaz.`); },
    () => { const y = k.int(3, 9); return k.n(`Asan yolla vur: 5 · ${y} · 2`, 10 * y, `5 · 2 = 10, 10 · ${y} = ${10 * y}.`); }, () => k.pairs("Bərabər olanları birləşdir.", 3, () => { const x = k.int(2, 4), y = k.int(2, 4) * 100; return [`${x} · ${y}`, f(x * y)]; }, "Yüzlüklərin sayını vur, sağına iki 0 yaz."),
  ], (k) => [
    () => { const x = k.int(2, 6), y = k.int(7, 9), z = k.int(3, 6); return k.c(`(${x} + ${y}) · ${z} hansına bərabərdir?`, `${x} · ${z} + ${y} · ${z}`, [`${x} + ${y} · ${z}`, `${x} · ${y} + ${z}`], `Hər toplananı ${z} dəfə götürürük.`); }, () => { const x = k.int(2, 9), y = k.int(2, 9); return k.near(`${x * 10} · ${y} neçədir?`, x * y * 10, `${x} · ${y} = ${x * y}, sağına 0.`, { step: 10, traps: [x * y] }); },
    () => { const x = k.int(2, 3), y = k.int(2, 3); return k.n(`${x} · ${y}00 = ?`, x * y * 100, `${x} · ${y} yüzlük = ${x * y} yüzlük.`); }, () => { const x = k.int(6, 9), y = k.int(2, 5), z = k.int(3, 6); return k.n(`(${x} − ${y}) · ${z} = ?`, (x - y) * z, `${x * z} − ${y * z} = ${(x - y) * z}.`); },
    () => { const x = k.int(2, 4), y = k.int(2, 4), z = k.int(5, 9); return k.n(`${x} · ${y} · ${z} = ?`, x * y * z, `${x * y} · ${z} = ${x * y * z}.`); },
  ]),
  "riy-3-vur2": task((k) => [written(k, 12, 48, false), written(k, 13, 89, true), written(k, 13, 89, true, "seç"), written(k, 21, 89, null, "yoxla")],
    (k) => [written(k, 12, 48, false), written(k, 13, 89, true), written(k, 13, 89, true, "sətir"), written(k, 13, 89, true, "seç"), () => { const x = k.int(12, 28), y = k.int(3, 8); return k.n(`Bir avtobusda ${x} uşaq var. ${y} belə avtobusda neçə uşaq olar?`, x * y, `${x} · ${y} = ${x * y}.`, { v: "🚌" }); }]),
  "riy-3-vur3": task((k) => [written(k, 111, 333, false), written(k, 112, 333, true), written(k, 112, 333, null, "seç"), () => { const h = k.int(1, 3), o = k.int(3, 8), y = k.int(2, 3); return k.n(`Ortada 0 var: ${h}0${o} · ${y}`, (h * 100 + o) * y, `${h * 100 * y} + ${o * y} = ${(h * 100 + o) * y}.`, { v: `{alt_m_${h}0${o}_${y}}` }); }],
    (k) => [written(k, 111, 333, false), written(k, 112, 333, true), written(k, 112, 333, true, "sətir"), written(k, 112, 333, null, "yoxla"), () => { const x = k.int(112, 240), y = k.int(2, 4); return k.n(`Bir bilet ${y} manatdır. ${x} bilet satıldı. Neçə manat yığıldı?`, x * y, `${x} · ${y} = ${x * y}.`, { v: "🎟️" }); }]),
  "riy-3-bolme": task((k) => {
    const rest = () => { const y = k.int(3, 7), q = k.int(3, 8), z = k.int(1, y - 1); return { x: y * q + z, y, q, z }; };
    return [
      () => { const { x, y, q, z } = rest(); return k.n(`${x} : ${y} bölməsində qalıq neçədir?`, z, `${y} · ${q} = ${y * q}, üstəlik ${z} qalır.`); }, () => { const { x, y, q, z } = rest(); return k.c(`${x} : ${y} neçədir?`, `${q} (q ${z})`, [`${q + 1} (q ${z})`, `${q - 1} (q ${z})`], `${q} · ${y} + ${z} = ${x}.`); },
      () => { const { x, y, q, z } = rest(); return k.n(`${x} topu ${y}-${y} qutulara yığırıq. Neçə qutu tam dolar?`, q, `${x} : ${y} = ${q} (q ${z}).`, { v: "🎾" }); }, () => k.c("Qalıq böləndən böyük ola bilərmi?", "Xeyr", ["Bəli"], "Böyükdürsə, bir qrup da düzəltmək olar."),
    ];
  }, (k) => {
    const rest = () => { const y = k.int(4, 8), q = k.int(3, 8), z = k.int(1, y - 1); return { x: y * q + z, y, q, z }; };
    return [
      () => { const { x, y, q, z } = rest(); return k.n(`${x} : ${y} = ${q} (q ?)`, z, `${y} · ${q} = ${y * q}, ${x} − ${y * q} = ${z}.`); }, () => { const { x, y, q, z } = rest(); return k.n(`? : ${y} = ${q} (q ${z}). Bölünən neçədir?`, x, `${q} · ${y} + ${z} = ${x}.`); },
      () => { const t = k.int(2, 9) * 10; return k.c("Hansı ədəd 5-ə qalıqsız bölünür?", String(t + 5), [String(t + 3), String(t + 7)], "Sonu 0 və ya 5 olan ədəd 5-ə bölünür."); }, () => { const t = k.int(2, 9) * 10; return k.c("Hansı ədəd 2-yə qalıqsız bölünmür?", String(t + 7), [String(t + 4), String(t + 8)], "Sonu 0, 2, 4, 6, 8 olmayan ədəd 2-yə bölünmür."); },
      () => { const { x, y, q, z } = rest(); return k.n(`${x} stikeri ${y} uşağa bərabər payladılar. Neçə stiker artıq qaldı?`, z, `${x} : ${y} = ${q} (q ${z}).`, { v: "⭐" }); },
    ];
  }),
  "riy-3-bol2": task((k) => [divide(k, 24, 98, false), divide(k, 24, 98, true, "sütun"), divide(k, 24, 98, false, "seç"), divide(k, 24, 98, true, "qalıq")],
    (k) => [divide(k, 24, 98, false), divide(k, 24, 98, false, "seç"), divide(k, 24, 98, true, "sütun"), divide(k, 24, 98, true, "qalıq"), () => { const y = k.int(3, 6), q = k.int(11, 16); return k.n(`${y * q} kq almanı ${y} yeşiyə bərabər yığdılar. Bir yeşikdə neçə kiloqram var?`, q, `${y * q} : ${y} = ${q}.`, { v: "🍎" }); }]),
  "riy-3-bol3": task((k) => [divide(k, 201, 989, false), divide(k, 201, 989, false, "seç"), divide(k, 201, 989, true, "qalıq"), () => { const y = k.int(2, 4), q = k.int(1, 2) * 100 + k.int(2, 9); return k.n(`Ortadakı sıfırı unutma: ${y * q} : ${y}`, q, `${q} · ${y} = ${y * q}.`); }],
    (k) => [divide(k, 201, 989, false), divide(k, 201, 989, false, "sütun"), divide(k, 201, 989, true, "sütun"), () => { const y = k.int(5, 9), q = k.int(21, 88); return k.c(`${y * q} : ${y} bölməsində qismət neçərəqəmlidir?`, y * q >= y * 100 ? "üçrəqəmli" : "ikirəqəmli", ["üçrəqəmli", "ikirəqəmli", "birrəqəmli"], `Yüzlük ${y} ədədinə bölünmür, onluqdan başlayırıq: ${q}.`); }, () => { const y = k.int(3, 6), q = k.int(41, 140); return k.n(`${y * q} keksi ${y}-${y} qutulara yığdılar. Neçə qutu lazım oldu?`, q, `${y * q} : ${y} = ${q}.`, { v: "🧁" }); }]),
  "riy-3-vb_usul": task((k) => [
    () => { const t = k.int(2, 7) * 10, y = k.int(3, 9); return k.n(`Asan yolla: ${t - 1} · ${y}`, (t - 1) * y, `${t} · ${y} − ${y} = ${t * y} − ${y}.`); }, () => { const t = k.int(3, 7) * 10, y = k.int(3, 9); return k.c(`${t + 2} · ${y} hansına bərabərdir?`, `${t} · ${y} + 2 · ${y}`, [`${t} · ${y} + 2`, `${t} + 2 · ${y}`], `${t * y} + ${2 * y} = ${(t + 2) * y}.`); },
    () => { const y = k.int(4, 9), q = k.int(2, 9); return k.n(`${y * 10} : ${y} + ${y * q} : ${y} = ?`, 10 + q, `Bu, ${y * 10 + y * q} : ${y} misalıdır: 10 + ${q}.`); }, () => { const t = k.int(3, 8) * 10, y = k.int(3, 9), d = k.one([-2, -1, 1, 2]); return k.n(`Təxmin et: ${t + d} · ${y} ≈ ${t} · ${y} = ?`, t * y, "Yaxın onluqla vurduq."); },
  ], (k) => [
    () => { const x = k.int(11, 89), y = k.int(2, 9); return k.n(`${x} · ${y} · 0 = ?`, 0, "Vuruqlardan biri 0-dırsa, hasil 0-dır."); }, () => { const t = k.int(2, 8) * 10, y = k.int(3, 9); return k.near(`${t - 1} · ${y} neçədir?`, (t - 1) * y, `${t * y} − ${y}.`, { step: y, traps: [t * y - 1] }); },
    () => { const y = k.int(4, 9), q = k.int(2, 8), x = y * 10 + y * q; return k.c(`${x} : ${y} üçün hansı ayırma rahatdır?`, `${y * 10} : ${y} + ${y * q} : ${y}`, [`${y * 10 - 1} : ${y} + ${y * q + 1} : ${y}`, `${y * 10} + ${y * q} : ${y}`], `10 + ${q} = ${10 + q}.`); }, () => { const y = k.int(3, 8), q = k.int(2, 6) * 10; return k.near(`${y * q - 1} : ${y} təxminən neçədir?`, q, `${y * q} : ${y} = ${q}.`, { step: 10 }); },
    () => { const y = k.int(3, 8); return k.n(`Bir köynək 19 manatdır. ${y} köynək neçə manatdır?`, 19 * y, `20 · ${y} − ${y} = ${19 * y}.`, { v: "👕" }); },
  ]),
  // ---------- Kəsrlər ----------
  "riy-3-kesr": task((k) => [colored(k, "kesr"), colored(k, "zolaq"), () => k.pairs("Kəsri oxunuşu ilə birləşdir.", 3, () => { const n = k.int(3, 9), a = k.int(1, n - 1); return [`${a}/${n}`, said(a, n)]; }, "Əvvəl məxrəci, sonra surəti deyirik."), () => { const n = k.int(4, 9), a = k.int(1, n - 1); return k.n(`${a}/${n} kəsrinin məxrəci neçədir?`, n, "Məxrəc xəttin altındadır.", { v: `{k_${a}_${n}}` }); }],
    (k) => [colored(k, "kesr"), () => { const n = k.int(4, 9), a = k.int(1, n - 1); return k.c(`"${said(a, n)[0].toLocaleUpperCase("az")}${said(a, n).slice(1)}" hansı kəsrdir?`, `${a}/${n}`, [`${n}/${a}`, `${n - a}/${n}`, `${a}/${n + 1}`], "Məxrəc altda, surət üstdədir."); }, () => k.c("Kəsrin surəti nəyi göstərir?", "Neçə hissə götürülüb", ["Neçə hissəyə bölünüb", "Cəmi neçə dairə var"], "Məxrəc isə tamın neçə yerə bölündüyünü göstərir."),
      () => { const n = k.int(4, 8), a = k.int(1, n - 1); return k.n(`Pizzanı ${n} bərabər dilimə böldük, ${a} dilim yeyildi. Neçə dilim qaldı?`, n - a, `Qalan ${n - a}/${n} hissədir.`, { v: "🍕" }); }, colored(k, "zolaq")]),
  "riy-3-hisse": task((k) => [colored(k, "qrup"), partOf(k, false), partOf(k, true), () => { const n = k.int(3, 6), a = k.int(1, n - 1); return k.n(`Qabda ${n} meyvə var, onlardan ${a} dənəsi armuddur. Armudlar meyvələrin ?/${n} hissəsidir. Sualın yerində nə olmalıdır?`, a, `${a}/${n}: ${said(a, n)}.`, { v: "🍐🍎" }); }],
    (k) => [colored(k, "qrup"), partOf(k, false), partOf(k, true), partOf(k, true, "seç"), () => { const n = k.int(3, 8), u = k.int(3, 6), a = k.int(1, 2); return k.n(`Sinifdə ${n * u} şagird var. Onların ${a}/${n} hissəsi şahmat oynayır. Neçə şagird şahmat oynayır?`, u * a, `${n * u} : ${n} · ${a} = ${u * a}.`, { v: "♟️" }); }]),
  "riy-3-kesr_muq": task((k) => {
    const same: Task = () => { const n = k.int(4, 9), a = k.int(1, n), b = k.int(1, n); return a === b ? same() : k.sign(a, b, `${a}/${n}`, `${b}/${n}`, "Məxrəclər eynidir, surətləri müqayisə et."); };
    return [same, () => { const a = k.int(2, 5), b = k.int(6, 9), [x, y] = k.flip() ? [a, b] : [b, a]; return k.sign(1 / x, 1 / y, `1/${x}`, `1/${y}`, "Tam nə qədər çox hissəyə bölünsə, hər hissə o qədər kiçik olar."); },
      () => { const n = k.int(5, 8), a = k.int(1, 2), b = k.int(3, n - 1); return k.c("Hansı zolaqda rəngli hissə daha böyükdür?", `{zolaq_${b}_${n}}`, [`{zolaq_${a}_${n}}`], `${b}/${n} > ${a}/${n}.`); }, () => { const all = [["1/2", "2/4"], ["1/3", "2/6"], ["3/4", "6/8"], ["1/5", "2/10"]] as [string, string][]; return k.m("Bərabər kəsrləri birləşdir.", k.r.shuffle(all).slice(0, 3), "Zolaqlarını çəksən, eyni uzunluqda olar."); }];
  }, (k) => {
    const same: Task = () => { const n = k.int(4, 9), a = k.int(1, n), b = k.int(1, n); return a === b ? same() : k.sign(a, b, `${a}/${n}`, `${b}/${n}`, "Surəti böyük olan kəsr böyükdür."); };
    return [same, () => { const a = k.int(2, 5), b = k.int(6, 9); return k.c(`Eyni pizzadan hansı dilim böyükdür: 1/${a}, yoxsa 1/${b}?`, `1/${a}`, [`1/${b}`], "Az adama böləndə hərəyə çox düşür.", { v: "🍕" }); }, () => { const [x, y] = k.one(SAME); return k.c(`${x} hansı kəsrə bərabərdir?`, y, ["3/5", "5/6", "1/8"], `${x} = ${y}.`, { v: `{zolaq_${x.replace("/", "_")}}\n{zolaq_${y.replace("/", "_")}}` }); },
      () => { const n = k.int(3, 9); return k.n(`?/${n} = 1. Surət neçə olmalıdır?`, n, "Bütün hissələri götürsək, tam alınar."); }, () => { const n = k.int(7, 9), s = k.r.shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3).sort((x, y) => x - y).map((x) => `${x}/${n}`); return k.o("Kəsrləri artan sıra ilə düz.", s, `${s.join(" < ")}.`); }];
  }),
  // ---------- Ədədlər (10 000-ə qədər). Pullar ----------
  "riy-3-minlik": task((k) => [
    () => { const x = k.int(1123, 9876); return k.n(`"${words(x)}" rəqəmlərlə necə yazılır?`, x, `${open(x)} = ${f(x)}.`); }, () => { const x = k.int(1123, 9876), d = [Math.floor(x / 1000), ...digits(x % 1000)], i = k.int(0, 3); return k.n(`${f(x)} ədədində ${["minliklər", "yüzlüklər", "onluqlar", "təkliklər"][i]} mərtəbəsində hansı rəqəm var?`, d[i], `${open(x)}.`); },
    () => { const x = k.int(1100, 9800), y = k.int(1100, 9800); return k.sign(x, y); }, () => { const p = new Set<number>(); while (p.size < 3) p.add(k.int(1100, 9800)); const s = [...p].sort((x, y) => x - y).map(f); return k.o("Artan sıra ilə düz.", s, `${s.join(" < ")}.`); },
  ], (k) => [
    () => { const t = k.int(2, 9), o = k.int(1, 9); return k.near(`"${words(t * 1000 + o)}" hansı ədəddir?`, t * 1000 + o, "Yüzlük və onluq yoxdur, yerlərinə 0 yazılır.", { traps: [t * 100 + o, t * 1000 + o * 100, t * 1000 + o * 10] }); }, () => { const x = k.int(1123, 9876), h = Math.floor(x / 1000) * 1000; return k.n(`${f(x)} = ${f(h)} + ?`, x - h, `${open(x)}.`); },
    () => { const x = k.int(1, 8) * 1000 + 998; return k.n(`Sıranı davam etdir: ${f(x)}, ${f(x + 1)}, ...`, x + 2, "Hər dəfə 1 əlavə edirik."); }, () => { const x = k.int(1100, 7800); return k.n(`${f(x)} ədədindən 2 000 vahid böyük ədəd hansıdır?`, x + 2000, "Yalnız minlik dəyişir."); },
    () => k.c("1 minlik neçə yüzlükdür?", "10", ["100", "1 000"], "10 · 100 = 1 000."),
  ]),
  "riy-3-pul": task((k) => {
    const q = () => k.int(1, 19) * 5;
    return [
      () => { const x = k.int(1, 9), y = q(); return k.n(`${x} manat ${y} qəpik neçə qəpikdir?`, x * 100 + y, `${x * 100} + ${y} = ${x * 100 + y}.`, { v: "💰" }); }, () => { const x = k.int(1, 9), y = q(); return k.c(`${x * 100 + y} qəpik nə qədərdir?`, `${x} man ${y} qəp`, [`${x + 1} man ${y} qəp`, `${y} man ${x} qəp`], "100 qəpik 1 manatdır."); },
      () => { const x = k.int(2, 7), a = k.int(12, 19) * 5, z = k.int(1, 5), b = k.int(12, 19) * 5, s = a + b; return k.c(`${x} man ${a} qəp + ${z} man ${b} qəp nə qədərdir?`, `${x + z + 1} man ${s - 100} qəp`, [`${x + z} man ${s - 100} qəp`, `${x + z + 2} man ${s - 100} qəp`], `${a} + ${b} = ${s} qəpik, yəni 1 manat ${s - 100} qəpik.`); }, () => { const n = k.int(2, 6), c = k.one([10, 20, 50]); return k.n(`${n} dənə ${c} qəpiklik neçə qəpik edir?`, n * c, `${n} · ${c} = ${n * c}.`, { v: "💰" }); },
    ];
  }, (k) => {
    const q = () => k.int(1, 19) * 5;
    return [
      () => { const x = k.int(1, 9), y = q(); return k.n(`${x} man ${y} qəp = ? qəpik`, x * 100 + y, `${x * 100} + ${y}.`); }, () => { const p = k.int(2, 8), y = q(); return k.c(`Alış-veriş ${p} manat ${y} qəpik oldu. 10 manat verdin. Neçə qaytaracaqlar?`, `${9 - p} man ${100 - y} qəp`, [`${10 - p} man ${100 - y} qəp`, `${10 - p} man ${y} qəp`], `10 man − ${p} man ${y} qəp = ${9 - p} man ${100 - y} qəp.`, { v: "🛒" }); },
      () => { const n = k.int(3, 8), c = k.int(2, 9) * 10; return k.n(`Bir qələm ${c} qəpikdir. ${n} qələm neçə qəpikdir?`, n * c, `${n} · ${c} = ${n * c}.`, { v: "🖊️" }); }, () => { const x = k.int(5, 9), a = k.int(1, 8) * 5, z = k.int(1, 3), b = a + k.int(2, 9) * 5; return k.c(`${x} man ${a} qəp − ${z} man ${b} qəp nə qədərdir?`, `${x - z - 1} man ${100 + a - b} qəp`, [`${x - z} man ${100 + a - b} qəp`, `${x - z} man ${b - a} qəp`], "1 manatı 100 qəpiyə xırdalayırıq."); },
      () => { const n = k.one([2, 4, 5, 10]); return k.c(`1 manatın 1/${n} hissəsi neçə qəpikdir?`, String(100 / n), ["50", "25", "20", "10"].filter((v) => v !== String(100 / n)).slice(0, 3), `100 : ${n} = ${100 / n}.`); },
    ];
  }),
  "riy-3-gelir": task((k) => [
    () => { const n = k.int(5, 30), p = k.int(2, 5); return k.n(`Bir limonad ${p} manatdır, ${n} limonad satıldı. Gəlir neçə manatdır?`, n * p, `${n} · ${p} = ${n * p}.`, { v: "🍋" }); }, () => { const x = k.int(30, 90), y = k.int(10, 29); return k.n(`Gəlir ${x} manat, xərc ${y} manatdır. Qazanc neçə manatdır?`, x - y, `${x} − ${y} = ${x - y}.`, { v: "💰" }); },
    () => k.m("Limonad dükanında nə nədir?", [["satışdan gələn pul", "gəlir"], ["limon almağa gedən pul", "xərc"], ["sonda qalan pul", "qazanc"]], "Qazanc = gəlir − xərc."), () => { const x = k.int(15, 40), y = k.int(5, 20); return k.n(`Xərc ${x} manat, qazanc ${y} manatdır. Gəlir neçə manatdır?`, x + y, `Gəlir = xərc + qazanc: ${x} + ${y}.`); },
  ], (k) => [
    () => { const x = k.int(200, 900), y = k.int(110, 199); return k.n(`Mağaza gün ərzində ${x} manat gəlir götürdü, ${y} manat xərclədi. Qazanc neçədir?`, x - y, `${x} − ${y} = ${x - y}.`, { v: "🏪" }); }, () => { const a = k.int(20, 35), d = k.int(4, 9), n = k.int(2, 5); return k.n(`Oyuncaq ${a} manata alınıb, ${a + d} manata satılır. ${n} oyuncaqdan qazanc neçə manatdır?`, d * n, `Birindən ${d} manat, ${n} oyuncaqdan ${d * n} manat.`, { v: "🧸" }); },
    () => k.c("Qazancı necə tapırıq?", "Gəlirdən xərci çıxırıq", ["Gəlirlə xərci toplayırıq", "Xərcdən gəliri çıxırıq"], "Əvvəl xərci ödəyirik, qalanı qazancdır."), () => { const x = k.int(40, 80), q = k.int(10, 30); return k.n(`Gəlir ${x} manat, qazanc ${q} manat oldu. Xərc neçə manatdır?`, x - q, `${x} − ${q} = ${x - q}.`); },
    () => k.c("Gəlirlə xərc bərabərdirsə, qazanc neçədir?", "0", ["Gəlir qədər", "Xərcdən 2 dəfə çox"], "Qalan pul yoxdur."),
  ]),
  // ---------- Ölçmə ----------
  "riy-3-uzunluq": task((k) => [
    () => { const x = k.int(2, 8), y = k.int(1, 9); return k.n("Karandaşın uzunluğu neçə millimetrdir?", x * 10 + y, `${x} sm ${y} mm = ${x * 10 + y} mm.`, { v: `{xetkes_${x}_${y}}` }); }, mixed(k, "m", "sm", 100, 5), unit(k, [["Qarışqanın uzunluğunu", "millimetr", "🐜"], ["Ağacın hündürlüyünü", "metr", "🌳"], ["İki şəhər arasındakı yolu", "kilometr", "🚗"], ["Dəftərin enini", "santimetr", "📓"]], ["millimetr", "kilometr", "metr", "santimetr"], "Kiçik şeylər üçün kiçik, böyük məsafə üçün böyük vahid seçirik."), () => k.m("Bərabər olanları birləşdir.", [["1 sm", "10 mm"], ["1 m", "100 sm"], ["1 km", "1 000 m"]], "Bu üç bərabərliyi yadda saxla."),
  ], (k) => [mixed(k, "sm", "mm", 10), mixed(k, "km", "m", 1000, 50), convert(k, "dm", "sm", 10, 9), () => { const x = k.int(2, 8), y = k.int(1, 9) * 10; return k.sign(x * 100, x * 100 + y - 50, `${x} m`, `${x * 100 + y - 50} sm`, `${x} m = ${x * 100} sm.`); }, () => k.c("Yarım kilometr neçə metrdir?", "500", ["50", "5 000"], "1 000 : 2 = 500.", { v: "🏃" })]),
  "riy-3-perimetr": task((k) => [
    () => { const a = k.int(5, 9), b = k.int(2, 4); return k.n("Düzbucaqlının perimetri neçə santimetrdir?", 2 * (a + b), `2 · (${a} + ${b}) = ${2 * (a + b)} sm.`, { v: `{olcu_${a}_${b}}` }); }, () => { const a = k.int(3, 7), b = k.int(2, 4); return k.n("Rəngli fiqurun sahəsi neçə vahid kvadratdır?", a * b, `${b} sırada ${a} kvadrat: ${a * b}.`, { v: `{dama_${a}_${b}}` }); },
    () => { const a = k.int(5, 9), b = k.int(2, 4); return k.n("Düzbucaqlının sahəsi neçə sm²-dir?", a * b, `${a} · ${b} = ${a * b} sm².`, { v: `{olcu_${a}_${b}}` }); }, () => k.m("Nəyi tapırıq?", [["bağın hasarı", "perimetr"], ["otağın xalçası", "sahə"]], "Hasar kənardan keçir, xalça içini örtür."),
  ], (k) => [
    () => { const x = k.int(2, 9); return k.n(`Kvadratın perimetri ${4 * x} sm-dir. Bir tərəfi neçə santimetrdir?`, x, `${4 * x} : 4 = ${x} sm.`); }, () => { const a = k.int(3, 7); return k.n("Kvadratın sahəsi neçə sm²-dir?", a * a, `${a} · ${a} = ${a * a} sm².`, { v: `{olcu_${a}_${a}}` }); },
    () => { const t = [k.int(3, 6), k.int(4, 7), k.int(5, 8)]; return k.n(`Üçbucağın tərəfləri ${t.join(" sm, ")} sm-dir. Perimetri neçə santimetrdir?`, t[0] + t[1] + t[2], `${t.join(" + ")} = ${t[0] + t[1] + t[2]} sm.`, { v: "{f_ucbucaq}" }); }, () => { const a = k.int(4, 6), b = k.int(2, 3), z = k.int(1, 2); return k.n("Rəngli fiqurda neçə vahid kvadrat var?", a * b - z, `${a * b} − ${z} = ${a * b - z}.`, { v: `{dama_${a}_${b}_${z}}` }); },
    () => { const a = k.int(6, 9), b = k.int(3, 5); return k.near(`Otağın uzunluğu ${a} m, eni ${b} m-dir. Döşəməyə neçə m² xalça lazımdır?`, a * b, `Sahə: ${a} · ${b} = ${a * b} m².`, { step: 2, traps: [2 * (a + b)] }); },
  ]),
  "riy-3-kutle": task((k) => [mixed(k, "kq", "q", 1000, 50), convert(k, "t", "kq", 1000, 9), unit(k, [["Karandaşın kütləsini", "qram", "✏️"], ["Qarpızın kütləsini", "kiloqram", "🍉"], ["Filin kütləsini", "ton", "🐘"], ["Yük maşınının kütləsini", "ton", "🚚"]], ["qram", "kiloqram", "ton"], "Yüngül şeylər qramla, çox ağır şeylər tonla ölçülür."), () => k.m("Bərabər kütlələri birləşdir.", [["1 kq", "1 000 q"], ["1 t", "1 000 kq"], ["yarım kq", "500 q"]], "Min qram bir kiloqramdır.")],
    (k) => [mixed(k, "kq", "q", 1000, 50), convert(k, "kq", "q", 1000, 9, true), () => { const x = k.int(2, 8) * 100; return k.n(`Səbətdə ${x} q alma var. 1 kq olması üçün neçə qram lazımdır?`, 1000 - x, `1 000 − ${x} = ${1000 - x} q.`, { v: "🍎" }); }, () => { const x = k.int(2, 8); const y = x * 1000 + k.one([-500, 0, 500]); return k.sign(x * 1000, y, `${x} kq`, `${f(y)} q`, `${x} kq = ${f(x * 1000)} q.`); }, () => { const n = k.int(2, 6), m = k.int(2, 5); return k.n(`Hər biri ${m} kq olan ${n} paket un aldıq. Cəmi neçə kiloqramdır?`, n * m, `${n} · ${m} = ${n * m} kq.`, { v: "🛍️" }); }]),
  "riy-3-tutum": task((k) => [() => { const x = k.int(2, 9) * 100; return k.n("Qabda neçə millilitr su var?", x, `Hər xətt 100 ml-dir: ${x} ml.`, { v: `{qab_${x}}` }); }, mixed(k, "l", "ml", 1000, 50), () => k.m("Qaba uyğun tutumu seç.", [["çay qaşığı", "5 ml"], ["stəkan", "200 ml"], ["vedrə", "10 l"], ["vanna", "150 l"]], "Əvvəl qabın böyüklüyünü gözünün önünə gətir."), () => { const x = k.int(2, 8) * 100; return k.n(`Qabda ${x} ml su var. 1 litr olması üçün neçə millilitr tökmək lazımdır?`, 1000 - x, `1 000 − ${x} = ${1000 - x} ml.`, { v: `{qab_${x}}` }); }],
    (k) => [() => { const x = k.int(2, 9) * 100; return k.n("Suyun səviyyəsinə bax. Neçə millilitrdir?", x, `Hər xətt 100 ml: ${x} ml.`, { v: `{qab_${x}}` }); }, convert(k, "l", "ml", 1000, 9), convert(k, "l", "ml", 1000, 9, true), () => { const n = k.int(2, 5); return k.n(`Hər birinə 200 ml süd tutan ${n} stəkanı doldurduq. Neçə millilitr süd lazım oldu?`, 200 * n, `200 · ${n} = ${200 * n}.`, { v: "🥛" }); }, () => k.c("Yarım litr neçə millilitrdir?", "500", ["50", "250"], "1 000 : 2 = 500.")]),
  "riy-3-saat": task((k) => {
    const at = () => [k.int(1, 11), k.int(1, 11) * 5] as const;
    return [
      () => { const [h, m] = at(); return k.c("Saat neçəni göstərir?", time(h, m), [time(h === 11 ? 1 : h + 1, m), time(Math.max(1, Math.round(m / 5)), h * 5)].concat(time(h, (m + 10) % 60)), `Qısa əqrəb ${h} ədədini keçib, uzun əqrəb ${m / 5} üstündədir: ${m} dəqiqə.`, { v: `{saat_${h}_${m}}` }); }, () => { const h = k.int(13, 22); return k.n(`Rəqəmsal saatda ${h}:00 yazılıb. Əqrəbli saat neçəni göstərir?`, h - 12, `${h} − 12 = ${h - 12}.`); },
      () => { const h = k.int(7, 10), d = k.int(2, 5), m = k.int(1, 5) * 10; return k.c(`Gəzinti saat ${time(h, 0)} başladı, saat ${time(h + d, m)} bitdi. Nə qədər çəkdi?`, `${d} saat ${m} dəq`, [`${d + 1} saat ${m} dəq`, `${m} saat ${d} dəq`], `Saatlar: ${h + d} − ${h} = ${d}, dəqiqələr: ${m}.`, { v: "🚶" }); }, () => k.m("Bərabər vaxtları birləşdir.", [["1 dəqiqə", "60 saniyə"], ["1 gün", "24 saat"], ["1 həftə", "7 gün"], ["1 il", "12 ay"]], "Vaxt vahidlərini yadda saxla."),
    ];
  }, (k) => {
    const at = () => [k.int(1, 11), k.int(1, 11) * 5] as const;
    return [
      () => { const [h, m] = at(); return k.c("Əqrəblərə bax. Saat neçədir?", time(h, m), [time(h === 11 ? 1 : h + 1, m), time(h, (m + 10) % 60), time(h, (m + 30) % 60)], `Uzun əqrəb ${m} dəqiqəni göstərir.`, { v: `{saat_${h}_${m}}` }); }, () => { const x = k.int(2, 9); return k.n(`${x} saat neçə dəqiqədir?`, x * 60, `${x} · 60 = ${x * 60}.`); }, () => { const x = k.int(2, 4); return k.n(`${x} gün neçə saatdır?`, x * 24, `${x} · 24 = ${x * 24}.`); },
      () => { const h = k.int(1, 9), m = k.int(1, 5) * 10; return k.c(`Günortadan sonra ${time(h, m)} rəqəmsal saatda necə yazılır?`, time(h + 12, m), [time(h + 10, m), time(h, m)], `${h} + 12 = ${h + 12}.`); }, () => { const h = k.int(13, 18), m = k.int(2, 5) * 5, d = k.int(3, 6) * 5; return k.c(`Film saat ${time(h, m)} başlayır və ${d} dəqiqə davam edir. Nə vaxt bitir?`, time(h, m + d), [time(h + 1, m), time(h, m + d + 5 > 59 ? m : m + d + 5)], `${m} + ${d} = ${m + d} dəqiqə.`, { v: "🎬" }); },
    ];
  }),
  // ---------- Məlumatların təsviri. Hadisələr ----------
  "riy-3-diaqram": task((k) => [readChart(k, "xetti", "gün"), readChart(k, "xetti", "çox"), readChart(k, "sutun", "az"), () => k.c("Xətti diaqramda xətt yuxarı qalxırsa, nə baş verir?", "Say artır", ["Say azalır", "Say dəyişmir"], "Xətt aşağı enəndə isə azalır.", { v: "📈" })],
    (k) => [readChart(k, "xetti", "gün"), readChart(k, "sutun", "çox"), readChart(k, "xetti", "az"), readChart(k, "xetti", "fərq"), () => k.c("Xətti diaqram nəyi yaxşı göstərir?", "Zamanla necə dəyişdiyini", ["Əşyanın rəngini", "Fiqurun sahəsini"], "Günləri və ya ayları ardıcıl görürük.")]),
  "riy-3-hadise": task((k) => [chance(k), chance(k), () => k.m("Hadisəni qiymətləndir.", [["Çərşənbədən sonra cümə axşamı gələcək", "mütləq"], ["Balıq ağaca dırmaşacaq", "mümkün deyil"], ["Avqustda Bakıda isti olacaq", "çox güman ki"]], "Nə qədər əminsən? Ona uyğun söz seç."), () => k.c("Hansı torbadan mütləq qırmızı top çıxar?", "{torba_6}", ["{torba_3_3}", "{torba_0_6}"], "Orada başqa rəng yoxdur.")],
    (k) => [chance(k), () => k.c("Zəri atırıq. 7 düşə bilərmi?", "mümkün deyil", ["çox güman ki", "mütləq"], "Zərdə yalnız 1-dən 6-ya qədər xallar var.", { v: "🎲" }), () => k.c("Zəri atırıq. 7-dən kiçik ədəd düşəcəkmi?", "mütləq", ["çətin ki", "mümkün deyil"], "Zərdəki bütün ədədlər 7-dən kiçikdir.", { v: "🎲" }), () => k.o("Sözləri ehtimalı artan sıra ilə düz.", ["mümkün deyil", "çətin ki", "çox güman ki", "mütləq"], "Sonuncu söz tam əminlik bildirir."), () => k.c("Hansı torbadan sarı top çıxması çətindir?", "{torba_7_1}", ["{torba_1_7}", "{torba_0_6}"], "Orada sarı top cəmi birdir.")]),
  "riy-3-melumat": task((k) => [
    () => { const t = k.int(1, 7) * 5; return k.n("Termometr neçə dərəcə göstərir?", t, `${t} °C.`, { v: `{termo_${t}}` }); }, () => k.m("Temperaturu birləşdir.", [["su donur", "0 °C"], ["insanın bədəni", "36 °C"], ["su qaynayır", "100 °C"]], "Bu üç ədədi yadda saxla."),
    () => { const s = k.int(3, 9), a = k.int(3, 9); return k.n(`Sorğuda ${s} uşaq alma, ${a} uşaq üzüm seçdi. Neçə uşaqdan soruşublar?`, s + a, `${s} + ${a} = ${s + a}.`, { v: "🍎 🍇" }); }, () => k.o("Tədqiqatın addımlarını düz.", ["sual ver", "məlumat topla", "diaqram qur", "nəticə çıxar"], "Alimlər də belə işləyir!"),
  ], (k) => [
    () => { const t = k.int(1, 7) * 5; return k.n("Havanın temperaturu neçə dərəcədir?", t, `${t} °C.`, { v: `{termo_${t}}` }); }, () => { const x = k.int(18, 30), y = k.int(5, 15); return k.n(`Gündüz ${x} °C, gecə ${y} °C idi. Fərq neçə dərəcədir?`, x - y, `${x} − ${y} = ${x - y}.`, { v: "🌡️" }); },
    () => { const v = week(k, 5, 1, 6), i = v.indexOf(Math.min(...v)); return k.c("Diaqram havanın temperaturunu göstərir. Ən soyuq gün hansıdır?", FIVE[i], k.r.shuffle(FIVE.filter((_, j) => j !== i)).slice(0, 2), `Ən alçaq sütun: ${v[i]} °C.`, { v: `{sutun_${v.join("_")}}` }); },
    () => k.c("Temperaturu hansı cihazla ölçürük?", "Termometr", ["Tərəzi", "Xətkeş"], "Dərəcə °C işarəsi ilə yazılır."), () => k.c("Bir həftə hər səhər temperaturu yazdıq. Dəyişməni nə yaxşı göstərər?", "Xətti diaqram", ["Şeir", "Vurma cədvəli"], "Xətt temperaturun necə dəyişdiyini göstərir.", { v: "📈" }),
  ]),
};
