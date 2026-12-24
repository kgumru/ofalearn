import type { Lesson, LessonCard } from "../../types/content.ts";

export const card = (title: string, visual: string, text: string): LessonCard => ({ title, visual, text });
/** Lesson maker of one subject. Ids must never change: children's stars are saved under them. */
export const lessonsOfSubject = (prefix: string) =>
  (id: string, title: string, about: string, ...cards: LessonCard[]): Lesson => ({ id: `${prefix}-3-${id}`, title, about, cards });
