import { findLesson, findOpenLesson, lessonsOf, SUBJECTS } from "../content/grade-3/index.ts";
import { TALKS } from "../services/ai/demoTutor.ts";
import type { Lesson, Subject } from "../types/content.ts";
import type { GameId, StudentEvent } from "../types/student.ts";
import { dayKey, isCompleted, ratingOf, type Summary } from "./rewards.ts";

export const GAME_NAMES: Record<GameId, string> = { riyaziyyat: "Riyaziyyat yarışı", soz: "Söz ovçusu", yaddas: "Yaddaş kartları" };

export type Mission = { title: string; to: string; done: boolean };

/** Daily missions, worked out from what really happened today */
export function missionsToday(events: StudentEvent[], now: number): Mission[] {
  const today = events.filter((e) => dayKey(e.at) === dayKey(now));
  const has = (...kinds: StudentEvent["kind"][]) => today.some((e) => kinds.includes(e.kind));
  return [
    { title: "Bir dərs oxu", to: "/sinif", done: has("read") },
    { title: "Bir dərsin tapşırıqlarını və ya testini bitir", to: "/sinif", done: has("practice", "quiz") },
    { title: "Oyun oyna və ya Ofi ilə söhbət et", to: "/oyunlar", done: has("game", "talk") },
  ];
}

/** Each lesson has three steps: read, practise, pass the test */
const stepsOf = (s: Summary, l: Lesson) => Number(s.read.has(l.id)) + Number(s.practiced.has(l.id)) + Number(isCompleted(s, l.id));

export function subjectProgress(subject: Subject, s: Summary) {
  const all = lessonsOf(subject);
  const steps = all.reduce((n, l) => n + stepsOf(s, l), 0), total = all.length * 3;
  return { steps, total, percent: total ? Math.round((steps / total) * 100) : 0, completed: all.filter((l) => isCompleted(s, l.id)).length, lessons: all.length };
}

/** Passed lessons out of all lessons that are open now */
export function overall(s: Summary) {
  const all = SUBJECTS.flatMap(lessonsOf);
  return `${all.filter((l) => isCompleted(s, l.id)).length} / ${all.length}`;
}

/** Next unfinished lesson of each subject; subjects with the least done come first */
export function recommended(s: Summary, count: number) {
  return SUBJECTS
    .flatMap((subject) => {
      const lesson = lessonsOf(subject).find((l) => !isCompleted(s, l.id));
      return lesson ? [{ subject, lesson, percent: subjectProgress(subject, s).percent }] : [];
    })
    .sort((a, b) => a.percent - b.percent)
    .slice(0, count);
}

/** Lessons whose latest test was under 80% */
export const needPractice = (s: Summary) =>
  [...s.latest].flatMap(([id, r]) => { const f = findOpenLesson(id); return f && ratingOf(r.score, r.total) < 2 ? [{ ...f, ...r }] : []; }).sort((a, b) => a.score / a.total - b.score / b.total);

const DAYS = ["B.", "B.e.", "Ç.a.", "Ç.", "C.a.", "C.", "Ş."];

/** The last seven days, oldest first, with the number of finished activities on each */
export function lastWeek(events: StudentEvent[], now: number) {
  return Array.from({ length: 7 }, (_, i) => {
    const day = dayKey(now) - 6 + i;
    return { label: DAYS[(day + 4) % 7], count: events.filter((e) => dayKey(e.at) === day).length, today: i === 6 }; // day 0 was a Thursday
  });
}

const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"];
const two = (n: number) => String(n).padStart(2, "0");
const when = (at: number) => { const d = new Date(at); return `${d.getDate()} ${MONTHS[d.getMonth()]}, ${two(d.getHours())}:${two(d.getMinutes())}`; };

export type HistoryRow = { icon: "book" | "check" | "shield" | "chat" | "game"; title: string; note: string; when: string };

/** Latest activity as readable rows, newest first */
export function historyOf(events: StudentEvent[], count: number): HistoryRow[] {
  const rows: HistoryRow[] = [];
  for (let i = events.length - 1; i >= 0 && rows.length < count; i--) {
    const e = events[i], time = when(e.at);
    if (e.kind === "game") { rows.push({ icon: "game", title: GAME_NAMES[e.ref], note: `Oyun, nəticə ${e.score} / 20`, when: time }); continue; }
    if (e.kind === "talk") { const t = TALKS.find((x) => x.id === e.ref); if (t) rows.push({ icon: "chat", title: t.title, note: "Ofi ilə söhbət", when: time }); continue; }
    const f = findLesson(e.ref);
    if (!f) continue;
    const kind = e.kind === "quiz" ? `Test, nəticə ${e.score} / ${e.total}` : e.kind === "practice" ? "Tapşırıqlar bitdi" : "Dərs oxundu";
    rows.push({ icon: e.kind === "read" ? "book" : e.kind === "practice" ? "check" : "shield", title: f.lesson.title, note: `${f.subject.name} · ${kind}`, when: time });
  }
  return rows;
}
