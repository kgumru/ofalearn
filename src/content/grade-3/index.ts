import type { Lesson, Subject, SubjectId } from "../../types/content.ts";
import { incesenet, musiqi, texnologiya } from "./arts.ts";
import { LANGUAGE } from "./azdili.ts";
import { LIFE } from "./heyat.ts";
import { ART } from "./incesenet.ts";
import { TECH } from "./informatika.ts";
import { ENGLISH } from "./ingilis.ts";
import { mentiq } from "./mentiq.ts";
import { MUSIC } from "./musiqi.ts";
import { MATHS } from "./riyaziyyat.ts";
import { CRAFT } from "./texnologiya.ts";
import { byBook } from "./book.ts";
import { DEEPER } from "./deeper.ts";
import { azdili, ingilis } from "./languages.ts";
import { informatika, riyaziyyat } from "./numbers.ts";
import { heyat } from "./world.ts";

/** Lessons written for the units of the school books */
const MORE: Partial<Record<SubjectId, Record<string, Lesson[]>>> = { azdili: LANGUAGE, riyaziyyat: MATHS, heyat: LIFE, informatika: TECH, ingilis: ENGLISH, musiqi: MUSIC, incesenet: ART, texnologiya: CRAFT };

const withDeeper = (s: Subject): Subject => ({ ...s, topics: s.topics.map((t) => ({ ...t, lessons: t.lessons.map((l) => (DEEPER[l.id] ? { ...l, cards: [...l.cards, ...DEEPER[l.id]] } : l)) })) });

/** To add a subject: extend SubjectId, write its topics and add it here. */
export const SUBJECTS: Subject[] = [azdili, riyaziyyat, ingilis, heyat, informatika, mentiq, musiqi, incesenet, texnologiya].map((s) => withDeeper(byBook(s, MORE[s.id])));

// Lessons an admin has hidden. They disappear from lists; results already earned on them stay.
let hidden: ReadonlySet<string> = new Set();
const watchers = new Set<() => void>();
export const hiddenLessons = () => hidden;
export const watchHidden = (w: () => void) => { watchers.add(w); return () => { watchers.delete(w); }; };
export const setHiddenLessons = (ids: string[]) => { hidden = new Set(ids); watchers.forEach((w) => w()); };

export const openLessons = (lessons: Lesson[]) => lessons.filter((l) => !hidden.has(l.id));
/** Lessons of a subject that children can open */
export const lessonsOf = (s: Subject) => openLessons(s.topics.flatMap((t) => t.lessons));
export const lessonCount = () => SUBJECTS.reduce((n, s) => n + lessonsOf(s).length, 0);

const byId = new Map(SUBJECTS.flatMap((subject) => lessonsOf(subject).map((lesson) => [lesson.id, { subject, lesson }] as const)));
/** Also finds hidden lessons, so that old results keep their names */
export const findLesson = (id: string) => byId.get(id);
export const findOpenLesson = (id: string) => hidden.has(id) ? undefined : byId.get(id);
export const findSubject = (id: string | undefined) => SUBJECTS.find((s) => s.id === id);
