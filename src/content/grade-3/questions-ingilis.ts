import type { Builders, Rng } from "../../utils/questions.ts";
import { WORD_LISTS, type Word } from "./ingilis.ts";
import type { Set2 } from "./questions.ts";

const VOWELS = [..."aeiou"], CONSONANTS = [..."bcdfghklmnprstvw"];

/** The picture and the word without one letter; the child picks the letter */
function missing({ c }: Builders, r: Rng, [en, picture, az]: Word) {
  const places = [...en].map((ch, i) => (i > 0 && /[a-z]/.test(ch) ? i : -1)).filter((i) => i > 0);
  const at = places[r.int(0, places.length - 1)], letter = en[at];
  const others = r.shuffle((VOWELS.includes(letter) ? VOWELS : CONSONANTS).filter((x) => x !== letter)).slice(0, 3);
  return c("Hansı hərf çatışmır?", letter, others, `${en}: ${az}.`, { v: `${picture}\n${en.slice(0, at)}_${en.slice(at + 1)}`, say: en });
}

const pairs = (words: Word[]) => words.map(([en, picture]): [string, string] => [picture, en]);

/** Tasks made from a word list: other words and other letters each time */
const wordTasks = (words: Word[]): Set2 => ({
  practice: (b, r) => {
    const w = r.shuffle(words);
    return [
      b.m("Şəkli sözlə birləşdir.", pairs(w.slice(0, 4)), "Sözləri ucadan oxu, daha yaxşı yadda qalar."),
      missing(b, r, w[0]),
      b.m("İndi bu şəkilləri sözlərlə birləşdir.", pairs(w.length >= 8 ? w.slice(4, 8) : w.slice(-4)), "Bütün cütləri tapdın!"),
      missing(b, r, w[w.length - 1]),
    ];
  },
  quiz: (b, r) => {
    const w = r.shuffle(words), [first, second, third, fourth] = w;
    const wrong = (not: Word) => r.shuffle(words.filter((x) => x !== not)).slice(0, 3);
    return [
      missing(b, r, first),
      b.c("Şəkildəki sözü tap.", second[0], wrong(second).map((x) => x[0]), `${second[0]}: ${second[2]}.`, { v: second[1], big: true }),
      b.m("Şəkli sözlə birləşdir.", pairs(r.shuffle(words).slice(0, 4)), "Hər sözün öz şəkli var."),
      missing(b, r, third),
      b.c(`“${fourth[0]}” hansı şəkildir?`, fourth[1], wrong(fourth).map((x) => x[1]), `${fourth[0]}: ${fourth[2]}.`, { say: fourth[0] }),
    ];
  },
});

export const ENGLISH_QUESTIONS: Record<string, Set2> = Object.fromEntries(WORD_LISTS.map(([id, words]) => [id, wordTasks(words)]));
