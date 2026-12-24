// Pure reward rules: no React, no storage. Phase 4 runs the same rules on the server.
import { findLesson, lessonsOf, SUBJECTS } from "../content/grade-3/index.ts";
import type { GameId, Look, StudentEvent } from "../types/student.ts";

export const ratingOf = (score: number, total: number) => {
  const p = total ? score / total : 0;
  return p >= 0.99 ? 3 : p >= 0.8 ? 2 : p >= 0.5 ? 1 : 0;
};

export const STARS = { read: 1, practice: 2, talk: 2, quizStep: 5, missions: 5 };
/** Only the first rounds of each game earn stars each day, so games never crowd out lessons. */
export const REWARDED_ROUNDS = 3;
export const gameStars = (score: number) => Math.floor(score / 5);

/** Day number in Baku time, so the device and the server always agree when a new day starts */
export const dayKey = (at: number) => Math.floor((at + 4 * 36e5) / 864e5);

export type QuizResult = { score: number; total: number; at: number };
export type Summary = {
  stars: number;
  read: Set<string>; practiced: Set<string>; talks: Set<string>;
  /** Best rating (0 to 3) of each tested lesson */
  best: Map<string, number>;
  latest: Map<string, QuizResult>;
  games: number; bestGame: Map<GameId, number>; days: number;
};

/** Replays the event list. Repeats earn nothing twice: tests pay only for improvement. */
export function summarize(events: StudentEvent[]): Summary {
  const s: Summary = { stars: 0, read: new Set(), practiced: new Set(), talks: new Set(), best: new Map(), latest: new Map(), games: 0, bestGame: new Map(), days: 0 };
  const days = new Map<number, { learn: boolean; task: boolean; fun: boolean; paid: boolean; rounds: Map<GameId, number> }>();
  const once = (set: Set<string>, ref: string, stars: number) => { if (!set.has(ref)) { set.add(ref); s.stars += stars; } };
  for (const e of events) {
    if ((e.kind === "read" || e.kind === "practice" || e.kind === "quiz") && !findLesson(e.ref)) continue;
    const key = dayKey(e.at);
    const day = days.get(key) ?? { learn: false, task: false, fun: false, paid: false, rounds: new Map<GameId, number>() };
    days.set(key, day);
    switch (e.kind) {
      case "read": once(s.read, e.ref, STARS.read); day.learn = true; break;
      case "practice": once(s.practiced, e.ref, STARS.practice); day.task = true; break;
      case "talk": once(s.talks, e.ref, STARS.talk); day.fun = true; break;
      case "quiz": {
        const rating = ratingOf(e.score, e.total), before = s.best.get(e.ref) ?? 0;
        s.stars += Math.max(0, rating - before) * STARS.quizStep;
        s.best.set(e.ref, Math.max(before, rating));
        s.latest.set(e.ref, { score: e.score, total: e.total, at: e.at });
        day.task = true; break;
      }
      case "game": {
        const n = (day.rounds.get(e.ref) ?? 0) + 1;
        day.rounds.set(e.ref, n);
        if (n <= REWARDED_ROUNDS) s.stars += gameStars(e.score);
        s.games++;
        s.bestGame.set(e.ref, Math.max(s.bestGame.get(e.ref) ?? 0, e.score));
        day.fun = true; break;
      }
    }
    if (day.learn && day.task && day.fun && !day.paid) { day.paid = true; s.stars += STARS.missions; }
  }
  s.days = days.size;
  return s;
}

/** A lesson is completed when its test is passed */
export const isCompleted = (s: Summary, id: string) => (s.best.get(id) ?? 0) > 0;
export const completedCount = (s: Summary) => [...s.best.values()].filter((r) => r > 0).length;

// ---------- levels ----------

const TITLES = ["Balaca kəşfiyyatçı", "Maraqlı səyyah", "Ulduz ovçusu", "Söz ustası", "Kosmos pilotu", "Bilik cəngavəri", "Qəsr memarı", "Dahi alim"];
const startOf = (level: number) => 5 * (level - 1) * (level + 2); // 0, 20, 50, 90, 140, 200 ...
export function levelOf(stars: number) {
  let level = 1;
  while (startOf(level + 1) <= stars) level++;
  const from = startOf(level), to = startOf(level + 1);
  return { level, title: TITLES[Math.min(level, TITLES.length) - 1], into: stars - from, need: to - from };
}

// ---------- places, clothes ----------

export const PLACES = [
  { id: "qesr", scene: "castle", name: "Xəyallar qəsri", level: 1 },
  { id: "yol", scene: "signpost", name: "Bilik yolu", level: 2 },
  { id: "ada", scene: "island", name: "Uçan kitab adası", level: 4 },
  { id: "kosmos", scene: "space", name: "Ulduzlar aləmi", level: 6 },
] as const;

export type Item = { id: string; kind: "color" | "hat"; name: string; price: number };
export const ITEMS: Item[] = [
  { id: "mavi", kind: "color", name: "Mavi", price: 0 },
  { id: "benovseyi", kind: "color", name: "Bənövşəyi", price: 10 },
  { id: "cehrayi", kind: "color", name: "Çəhrayı", price: 15 },
  { id: "yasil", kind: "color", name: "Yaşıl", price: 20 },
  { id: "qizili", kind: "color", name: "Qızılı", price: 50 },
  { id: "yox", kind: "hat", name: "Antena", price: 0 },
  { id: "bayram", kind: "hat", name: "Bayram papağı", price: 10 },
  { id: "kepka", kind: "hat", name: "Kepka", price: 20 },
  { id: "alim", kind: "hat", name: "Alim papağı", price: 35 },
  { id: "tac", kind: "hat", name: "Tac", price: 70 },
];
export const DEFAULT_LOOK: Look = { color: "mavi", hat: "yox", place: "qesr" };

export const owns = (owned: string[], id: string) => owned.includes(id) || ITEMS.some((i) => i.id === id && i.price === 0);
/** Stars left to spend. Spending never lowers the level. */
export const balanceOf = (stars: number, owned: string[]) => stars - ITEMS.filter((i) => owned.includes(i.id)).reduce((n, i) => n + i.price, 0);

// ---------- badges ----------

export type BadgeIcon = "arrow" | "book" | "star" | "heart" | "trophy" | "game" | "chat" | "map" | "shield" | "smile";
export const BADGES: { id: string; icon: BadgeIcon; name: string; how: string; test: (s: Summary) => boolean }[] = [
  { id: "ilk", icon: "arrow", name: "İlk addım", how: "Bir dərs oxu", test: (s) => s.read.size >= 1 },
  { id: "test", icon: "shield", name: "Cəsur", how: "İlk testini keç", test: (s) => completedCount(s) >= 1 },
  { id: "qusursuz", icon: "star", name: "Qüsursuz", how: "Bir testdən üç ulduz al", test: (s) => [...s.best.values()].includes(3) },
  { id: "caliskan", icon: "heart", name: "Çalışqan", how: "5 dərsin tapşırıqlarını bitir", test: (s) => s.practiced.size >= 5 },
  { id: "kesf", icon: "map", name: "Kəşfiyyatçı", how: "Doqquz fənnin hamısından dərs oxu", test: (s) => SUBJECTS.every((x) => !lessonsOf(x).length || lessonsOf(x).some((l) => s.read.has(l.id))) },
  { id: "oyuncu", icon: "game", name: "Oyun ustası", how: "10 oyun oyna", test: (s) => s.games >= 10 },
  { id: "dost", icon: "chat", name: "Ofinin dostu", how: "Ofi ilə 3 fərqli söhbət et", test: (s) => s.talks.size >= 3 },
  { id: "gunler", icon: "smile", name: "Vərdiş ustası", how: "5 fərqli gündə öyrən", test: (s) => s.days >= 5 },
  { id: "kitab", icon: "book", name: "Kitab qurdu", how: "11 dərsin testini keç", test: (s) => completedCount(s) >= 11 },
  { id: "dahi", icon: "trophy", name: "Sinif ulduzu", how: "Bütün dərslərin testini keç", test: (s) => SUBJECTS.flatMap(lessonsOf).every((l) => isCompleted(s, l.id)) },
];

// ---------- what one finished activity brought ----------

export type Gain = { stars: number; missions: boolean; level: string | null; places: string[]; badges: { id: string; icon: BadgeIcon; name: string }[] };

export function gainBetween(before: StudentEvent[], after: StudentEvent[], now: number): Gain {
  const a = summarize(before), b = summarize(after);
  const la = levelOf(a.stars), lb = levelOf(b.stars);
  const allDone = (events: StudentEvent[]) => {
    const today = events.filter((e) => dayKey(e.at) === dayKey(now));
    return today.some((e) => e.kind === "read") && today.some((e) => e.kind === "practice" || e.kind === "quiz") && today.some((e) => e.kind === "talk" || e.kind === "game");
  };
  return {
    stars: b.stars - a.stars,
    missions: !allDone(before) && allDone(after),
    level: lb.level > la.level ? `${lb.level}. ${lb.title}` : null,
    places: PLACES.filter((p) => p.level > la.level && p.level <= lb.level).map((p) => p.name),
    badges: BADGES.filter((x) => x.test(b) && !x.test(a)).map(({ id, icon, name }) => ({ id, icon, name })),
  };
}
