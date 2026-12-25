import type { Subject } from "../../types/content.ts";
import { LOGIC_1 } from "./logic-1.ts";
import { LOGIC_2 } from "./logic-2.ts";
import { lessonOf, questionsOf } from "./logic-kit.ts";

/** Ten topics of ten logic tests, from easier to harder. There is no school book for this subject: the puzzles are our own. */
const LOGIC = [...LOGIC_1, ...LOGIC_2];
export const mentiq: Subject = { id: "mentiq", name: "Məntiq", about: "Tapmacalar, şifrələr və ağıllı düşüncə", topics: LOGIC.map(([title, levels]) => ({ title, lessons: levels.map(lessonOf) })) };
export const LOGIC_QUESTIONS = Object.fromEntries(LOGIC.flatMap(([, levels]) => levels.map((l) => [`men-3-${l.id}`, questionsOf(l)])));
