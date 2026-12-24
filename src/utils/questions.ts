type Base = {
  q: string;
  /** Explanation shown after answering */
  e: string;
  /** Large visual shown above the question */
  v?: string;
  /** Shows v as a large picture */
  big?: boolean;
  /** English text the browser can read aloud */
  say?: string;
  /** Short tune to listen to, see utils/tune.ts. Only in exercises: a test must also work without sound */
  tune?: string;
};
export type ChoiceQ = Base & { t: "choice"; o: string[]; a: number };
export type NumberQ = Base & { t: "number"; a: number };
export type OrderQ = Base & { t: "order"; w: string[]; s: string[] };
export type MatchQ = Base & { t: "match"; p: [string, string][]; r: string[] };
export type Question = ChoiceQ | NumberQ | OrderQ | MatchQ;

/** Option index, number, word order, or number of wrong tries when matching */
export type Answer = number | string[];

export type Rng = { int: (min: number, max: number) => number; shuffle: <T>(list: readonly T[]) => T[] };

/** Same seed, same questions: tests can be rebuilt and checked, also on a server later */
export function rng(seed: number): Rng {
  let s = seed >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (min: number, max: number) => min + Math.floor(next() * (max - min + 1));
  return {
    int,
    shuffle: (list) => {
      const a = [...list];
      for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; }
      return a;
    },
  };
}
export const newSeed = () => Math.floor(Math.random() * 2 ** 31);

/** Shuffles, but never returns the solved order */
export function scramble(r: Rng, w: string[]) {
  const s = r.shuffle(w);
  return s.join("|") === w.join("|") ? [...w.slice(1), w[0]] : s;
}

type Extra = Pick<Base, "v" | "big" | "say" | "tune">;
export const builders = (r: Rng) => ({
  c: (q: string, right: string | number, wrong: (string | number)[], e: string, x: Extra = {}): ChoiceQ => {
    const o = r.shuffle([right, ...wrong].map(String));
    return { t: "choice", q, o, a: o.indexOf(String(right)), e, ...x };
  },
  n: (q: string, a: number, e: string, x: Extra = {}): NumberQ => ({ t: "number", q, a, e, ...x }),
  o: (q: string, w: string[], e: string, x: Extra = {}): OrderQ => ({ t: "order", q, w, s: scramble(r, w), e, ...x }),
  m: (q: string, p: [string, string][], e: string): MatchQ => ({ t: "match", q, p, r: scramble(r, p.map((x) => x[1])), e }),
});
export type Builders = ReturnType<typeof builders>;

export function isCorrect(q: Question, a: Answer): boolean {
  switch (q.t) {
    case "choice":
    case "number": return a === q.a;
    case "order": return Array.isArray(a) && a.length === q.w.length && a.every((w, i) => w === q.w[i]);
    case "match": return typeof a === "number" && a <= 1; // one slip is allowed
  }
}

export function answerText(q: Question): string {
  switch (q.t) {
    case "choice": return q.o[q.a];
    case "number": return String(q.a);
    case "order": return q.w.join(" ");
    case "match": return q.p.map((p) => p.join(" → ")).join(", ");
  }
}
