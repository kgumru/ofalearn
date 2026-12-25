import assert from "node:assert/strict";
import { test } from "node:test";
import { findLesson, lessonsOf, SUBJECTS } from "../../src/content/grade-3/index.ts";
import { questionsFor } from "../../src/content/grade-3/questions.ts";
import { TALKS } from "../../src/services/ai/demoTutor.ts";
import { parseState } from "../../src/services/student/parseState.ts";
import type { StudentEvent } from "../../src/types/student.ts";
import { historyOf, lastWeek, missionsToday, needPractice, recommended, subjectProgress } from "../../src/utils/progress.ts";
import { isCorrect } from "../../src/utils/questions.ts";
import { parseTune } from "../../src/utils/tune.ts";
import { BADGES, balanceOf, gainBetween, levelOf, ratingOf, summarize } from "../../src/utils/rewards.ts";

const now = Date.UTC(2026, 11, 23, 11), yesterday = now - 864e5;
const LESSONS = SUBJECTS.flatMap(lessonsOf);
const read = (ref: string, at = now): StudentEvent => ({ kind: "read", ref, at });
const practice = (ref: string, at = now): StudentEvent => ({ kind: "practice", ref, at });
const quiz = (ref: string, score: number, at = now): StudentEvent => ({ kind: "quiz", ref, score, total: 5, at });
const game = (score: number, at = now): StudentEvent => ({ kind: "game", ref: "soz", score, at });
const stars = (...e: StudentEvent[]) => summarize(e).stars;

test("lesson ids are unique and every card has text", () => {
  assert.equal(new Set(LESSONS.map((l) => l.id)).size, LESSONS.length);
  for (const l of LESSONS) { assert.ok(l.cards.length >= 2, l.id); for (const c of l.cards) assert.ok(c.title && c.text, l.id); }
});

test("every lesson has 4 exercises and 5 test questions that can be solved, whatever the numbers", () => {
  for (const l of LESSONS) for (const mode of ["practice", "quiz"] as const) for (let seed = 1; seed <= 200; seed++) {
    const qs = questionsFor(l.id, mode, seed * 7919), at = `${l.id} ${mode} seed ${seed}`;
    assert.equal(qs.length, mode === "quiz" ? 5 : 4, at);
    assert.equal(new Set(qs.map((q) => q.q + (q.v ?? "") + (q.t === "choice" ? [...q.o].sort() : ""))).size, qs.length, at);
    for (const q of qs) {
      assert.ok(q.q && q.e, at);
      if (q.t === "choice") { assert.equal(new Set(q.o).size, q.o.length, `${at}: ${q.o}`); assert.ok(isCorrect(q, q.a) && !isCorrect(q, (q.a + 1) % q.o.length), at); }
      if (q.t === "number") { assert.ok(Number.isInteger(q.a) && q.a >= 0 && q.a < 1e5, at); assert.ok(isCorrect(q, q.a) && !isCorrect(q, q.a + 1), at); }
      if (q.t === "order") { assert.deepEqual([...q.s].sort(), [...q.w].sort(), at); assert.ok(isCorrect(q, q.w) && !isCorrect(q, q.s), at); }
      if (q.t === "match") { assert.equal(new Set(q.r).size, q.p.length, at); assert.ok(isCorrect(q, 1) && !isCorrect(q, 2), at); }
    }
  }
});

test("every tune can be played, and tests never need sound", () => {
  const { notes, length } = parseTune("nefes 60 p: a c5*2 - k");
  assert.deepEqual([Math.round(notes[0].hz), Math.round(notes[1].hz), notes.length, length], [440, 523, 3, 5]);
  assert.throws(() => parseTune("metal: c h"));
  for (const l of LESSONS) {
    for (const c of l.cards) if (c.tune) assert.ok(parseTune(c.tune).length < 25, l.id);
    for (let seed = 1; seed <= 50; seed++) {
      for (const q of questionsFor(l.id, "practice", seed * 7919)) if (q.tune) assert.ok(parseTune(q.tune).length < 25, l.id);
      assert.ok(questionsFor(l.id, "quiz", seed * 7919).every((q) => !q.tune), l.id);
    }
  }
});

test("each conversation step has one right answer, and links to a real lesson", () => {
  for (const t of TALKS) {
    assert.ok(findLesson(t.lesson), t.id);
    for (const s of t.steps) { assert.equal(s.options.filter((o) => o.right).length, 1); assert.equal(new Set(s.options.map((o) => o.text)).size, s.options.length); assert.ok(s.hint); }
  }
});

test("stars: repeats pay nothing, tests pay only for improvement", () => {
  assert.deepEqual([0, 2, 3, 4, 5].map((n) => ratingOf(n, 5)), [0, 0, 1, 2, 3]);
  assert.equal(stars(read("az-3-isim"), read("az-3-isim")), 1);
  assert.equal(stars(practice("az-3-isim"), practice("az-3-isim")), 2);
  assert.equal(stars(quiz("az-3-isim", 3)), 5);
  assert.equal(stars(quiz("az-3-isim", 3), quiz("az-3-isim", 5), quiz("az-3-isim", 1), quiz("az-3-isim", 5)), 15);
  assert.equal(stars(read("silinmis"), quiz("silinmis", 5)), 0);
});

test("stars: only three rounds of a game count each day", () => {
  assert.equal(stars(game(20), game(20), game(20), game(20)), 12);
  assert.equal(stars(game(20, yesterday), game(20, yesterday), game(20, yesterday), game(20)), 16);
  assert.equal(stars(game(4)), 0);
});

test("daily missions give one bonus a day", () => {
  assert.deepEqual(missionsToday([read("az-3-isim", yesterday), game(9)], now).map((m) => m.done), [false, false, true]);
  const day = [read("az-3-isim"), practice("az-3-isim"), game(4)];
  assert.equal(stars(...day), 1 + 2 + 5);
  assert.equal(stars(...day, game(4)), 8);
  const g = gainBetween(day.slice(0, 2), day, now);
  assert.equal(g.stars, 5); assert.equal(g.missions, true);
  assert.equal(gainBetween(day, [...day, game(4)], now).missions, false);
});

test("levels rise with stars, and spending does not lower them", () => {
  assert.deepEqual([0, 19, 20, 49, 50, 90, 140, 200].map((n) => levelOf(n).level), [1, 1, 2, 2, 3, 4, 5, 6]);
  for (let n = 0; n < 600; n++) { const l = levelOf(n); assert.ok(l.into >= 0 && l.into < l.need); }
  assert.equal(balanceOf(40, ["bayram", "kepka"]), 10);
});

test("every badge can be earned, and none is given at the start", () => {
  assert.equal(BADGES.filter((b) => b.test(summarize([]))).length, 0);
  const all: StudentEvent[] = LESSONS.flatMap((l, i) => [read(l.id, now - i * 864e5), practice(l.id), quiz(l.id, 5)]);
  all.push(...Array.from({ length: 10 }, () => game(10)), ...TALKS.map((t): StudentEvent => ({ kind: "talk", ref: t.id, at: now })));
  assert.deepEqual(BADGES.filter((b) => !b.test(summarize(all))).map((b) => b.id), []);
  assert.deepEqual(gainBetween([], [read("az-3-isim")], now).badges.map((b) => b.id), ["ilk"]);
});

test("progress, recommendations and weak topics", () => {
  const s = summarize([read("riy-3-cedvel"), practice("riy-3-cedvel"), quiz("riy-3-cedvel", 5), quiz("riy-3-bolme", 2)]);
  const p = subjectProgress(SUBJECTS.find((x) => x.id === "riyaziyyat")!, s);
  assert.deepEqual([p.steps, p.total, p.completed, p.lessons], [3, 153, 1, 51]);
  assert.deepEqual(needPractice(s).map((w) => w.lesson.id), ["riy-3-bolme"]);
  assert.deepEqual(needPractice(summarize([quiz("riy-3-bolme", 2), quiz("riy-3-bolme", 4)])), []);
  const next = recommended(s, SUBJECTS.length);
  assert.equal(next.length, SUBJECTS.length);
  assert.equal(next.at(-1)!.lesson.id, "riy-3-ucreqem"); // the first unfinished lesson of the book
  assert.deepEqual(recommended(summarize(LESSONS.map((l) => quiz(l.id, 5))), 3), []);
});

test("week and history", () => {
  const w = lastWeek([read("az-3-isim", yesterday), game(5, yesterday)], now);
  assert.deepEqual(w.map((d) => d.count), [0, 0, 0, 0, 0, 2, 0]);
  assert.equal(w[6].label, "Ç."); // 23 December 2026 is a Wednesday
  assert.deepEqual(historyOf([read("silinmis"), read("az-3-isim"), quiz("az-3-isim", 4)], 5).map((h) => h.note), ["Azərbaycan dili · Test, nəticə 4 / 5", "Azərbaycan dili · Dərs oxundu"]);
});

test("damaged saved data never breaks the app, and Phase 2 data still loads", () => {
  const empty = parseState(null);
  assert.deepEqual([empty.profile, empty.events, empty.owned], [null, [], []]);
  for (const raw of ["", "{", "5", "[]", '{"profile":{"name":"","avatar":"qiz"},"events":[null,{"kind":"x"},{"kind":"quiz","ref":"a","at":1,"score":9,"total":5},{"kind":"game","ref":"soz","at":1,"score":999}],"owned":["yox-bele"],"look":{"hat":"tac"}}']) assert.deepEqual(parseState(raw), empty);
  const old = parseState('{"profile":{"name":"Aysel","avatar":"ofi","grade":3},"events":[{"kind":"read","ref":"az-3-isim","at":5}]}');
  assert.equal(old.profile?.name, "Aysel"); assert.equal(old.events.length, 1); assert.equal(old.look.hat, "yox");
  // A picture that was removed from the site becomes the girl; the name stays.
  assert.deepEqual(parseState('{"profile":{"name":"Aysel","avatar":"sehrbaz","grade":3}}').profile, { name: "Aysel", avatar: "qiz", grade: 3 });
});
