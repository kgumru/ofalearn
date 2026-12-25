import type { Builders, Question, Rng } from "../../utils/questions.ts";
import type { Set2 } from "./questions.ts";

type Extra = { v?: string; big?: boolean };
export type Kit = ReturnType<typeof kit>;
export type Task = () => Question;

/** 4007 → 4 007 */
export const f = (n: number) => (n > 999 ? `${Math.floor(n / 1000)} ${String(n % 1000).padStart(3, "0")}` : String(n));

/** Everything the makers below need for one set of questions */
export function kit(b: Builders, r: Rng) {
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
export const task = (practice: (k: Kit) => Task[], quiz: (k: Kit) => Task[]): Set2 => ({
  practice: (b, r) => { const k = kit(b, r); return k.set(...practice(k)); },
  quiz: (b, r) => { const k = kit(b, r); return k.set(...quiz(k)); },
});

