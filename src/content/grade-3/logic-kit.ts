import type { Lesson } from "../../types/content.ts";
import { answerText, builders, rng, type Question } from "../../utils/questions.ts";
import { kit, type Kit, type Task } from "./kit.ts";
import type { Set2 } from "./questions.ts";

/** One logic test: a trick to learn and makers of puzzles, which are used in turn */
export type Level = { id: string; title: string; see: string; tip: string; make: (k: Kit) => Task[] };

// ---------- Azerbaijani endings ----------
const lastVowel = (w: string) => w.toLocaleLowerCase("az").match(/[aıoueəiöü]/g)!.at(-1)!;
const back = (w: string) => "aıou".includes(lastVowel(w)), open = (w: string) => /[aıoueəiöü]$/i.test(w);
const high = (w: string) => ({ a: "ı", ı: "ı", o: "u", u: "u", e: "i", ə: "i", i: "i", ö: "ü", ü: "ü" })[lastVowel(w)]!;
/** Aysudan, Lalədən */
export const from = (w: string) => w + (back(w) ? "dan" : "dən");
/** Aysunun, Turalın */
export const of = (w: string) => `${w}${open(w) ? "n" : ""}${high(w)}n`;
const said = (n: number) => { const [t, o] = [Math.floor(n / 10) % 10, n % 10]; return o ? ["", "bir", "iki", "üç", "dörd", "beş", "altı", "yeddi", "səkkiz", "doqquz"][o] : t ? ["", "on", "iyirmi", "otuz", "qırx", "əlli", "altmış", "yetmiş", "səksən", "doxsan"][t] : n % 1000 ? "yüz" : n ? "min" : "sıfır"; };
/** 40-dan, 6-ya, 20-ci, 9-dur */
export const nFrom = (n: number) => `${n}-${back(said(n)) ? "dan" : "dən"}`;
export const nTo = (n: number) => `${n}-${open(said(n)) ? "y" : ""}${back(said(n)) ? "a" : "ə"}`;
export const nTh = (n: number) => `${n}-c${high(said(n))}`;
export const nIs = (n: number) => `${n}-d${high(said(n))}r`;
export const up = (w: string) => w.toLocaleUpperCase("az");
export const cap = (w: string) => up(w[0]) + w.slice(1);
export const NAMES = ["Aysu", "Tural", "Lalə", "Orxan", "Nigar", "Kənan", "Zəhra", "Murad"];
export const ABC = [..."ABCÇDEƏFGĞHXIİJKQLMNOÖPRSŞTUÜVYZ"];

// ---------- Coloured shapes, see LogicDrawings.tsx ----------
export const COLOR: Record<string, string> = { r: "qırmızı", b: "göy", g: "yaşıl", y: "sarı", p: "bənövşəyi", o: "narıncı" };
export const SHAPE: Record<string, string> = { c: "dairə", s: "kvadrat", t: "üçbucaq", d: "romb", u: "ulduz", h: "ürək" };
/** {sira_cr0_q}: things in a row */
export const row = (...t: (string | number)[]) => `{sira_${t.join("_")}}`;
export const scale = (...t: (string | number)[]) => `{ceki_${t.join("_")}}`;
/** Things with different shapes and different colours */
export const things = (k: Kit, n: number) => { const s = k.r.shuffle(Object.keys(SHAPE)), c = k.r.shuffle(Object.keys(COLOR)); return s.slice(0, n).map((x, i) => `${x}${c[i]}0`); };
export const named = (t: string) => `${COLOR[t[1]]} ${SHAPE[t[0]]}`;

// ---------- Puzzles ----------
/** Tries again until the puzzle is good */
export function until<T>(make: () => T | undefined | false): T {
  for (let i = 0; i < 5000; i++) { const x = make(); if (x) return x; }
  throw new Error("no puzzle");
}
export type Clue<T> = [text: string, fits: (x: T) => boolean];
/** Clues that leave only the truth. None of them can be left out. Nothing when the truth cannot be told apart. */
export function clues<T>(k: Kit, all: T[], truth: T, pool: Clue<T>[], max = 4, min = 2): string | undefined {
  for (let i = 0; i < 40; i++) {
    let left = all, out: Clue<T>[] = [];
    for (const c of k.r.shuffle(pool)) {
      if (!c[1](truth)) continue;
      const next = left.filter(c[1]);
      if (next.length < left.length) { left = next; out.push(c); }
      if (left.length === 1) break;
    }
    if (left.length !== 1) continue;
    for (const c of [...out]) { const rest = out.filter((x) => x !== c); if (all.filter((x) => rest.every((y) => y[1](x))).length === 1) out = rest; }
    if (out.length <= max && out.length >= min) return out.map((c) => c[0]).join(" ");
  }
}
export const orders = <T,>(list: T[]): T[][] => list.length < 2 ? [list] : list.flatMap((x, i) => orders([...list.slice(0, i), ...list.slice(i + 1)]).map((r) => [x, ...r]));
export const some = <T,>(k: Kit, list: readonly T[], n: number) => k.r.shuffle(list).slice(0, n);
/** Task that takes a random entry of a list */
export const from1 = <T,>(k: Kit, list: readonly T[], make: (x: T) => Question): Task => () => make(k.one(list));

const OPENERS = ["Ofi soruşur:", "Detektiv üçün sual:", "Kosmosdan məktub:", "Xəzinə sandığından:", "Dəniz quldurunun sualı:", "Bayquşun sualı:", "Sehrli qapının sualı:", "Robotlar ölkəsindən:"];
const same = (q: Question) => [q.q, q.v, answerText(q)].join("|");
/** Different puzzles in one set. When the words repeat, somebody else asks them. */
function puzzles(k: Kit, tasks: Task[], count: number): Question[] {
  const out: Question[] = [], names = k.r.shuffle(OPENERS);
  for (let i = 0; i < count; i++) {
    let q = tasks[i % tasks.length]();
    for (let t = 0; t < 300 && out.some((o) => same(o) === same(q)); t++) q = tasks[i % tasks.length]();
    out.push(q);
  }
  return out.map((q, i) => out.some((o, j) => j < i && o.q === q.q) ? { ...q, q: `${names.pop()} ${q.q}` } : q);
}

export const questionsOf = (l: Level): Set2 => ({
  practice: (b, r) => { const k = kit(b, r); return puzzles(k, l.make(k), 4); },
  quiz: (b, r) => { const k = kit(b, r); return puzzles(k, k.r.shuffle(l.make(k)), 5); },
});

/** The trick, then one solved puzzle */
export function lessonOf(l: Level, i: number): Lesson {
  const r = rng(11), q = l.make(kit(builders(r), r))[0](), a = q.t === "order" ? q.w.join(" → ") : answerText(q), drawn = a.includes("{");
  return {
    id: `men-3-${l.id}`, title: `${i + 1}. ${l.title}`, about: i < 3 ? "🌱 İsinmə" : i < 7 ? "🔥 Qızışırıq" : "🏆 Çempionlar üçün",
    cards: [
      { title: "Sirr budur", visual: l.see, text: l.tip },
      { title: "Birlikdə həll edək", visual: [q.v, drawn || !q.v ? a : ""].filter(Boolean).join("\n"), text: `${q.q} ${drawn ? "Cavab şəklin sonundadır." : `Cavab: ${a}.`} ${q.e}` },
    ],
  };
}
