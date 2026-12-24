import type { Lesson, LessonCard } from "../../types/content.ts";

/** say: English text the child can listen to */
export const card = (title: string, visual: string, text: string, say?: string): LessonCard => ({ title, visual, text, ...(say ? { say } : {}) });
/** Lesson maker of one subject. Ids must never change: children's stars are saved under them. */
export const lessonsOfSubject = (prefix: string) =>
  (id: string, title: string, about: string, ...cards: LessonCard[]): Lesson => ({ id: `${prefix}-3-${id}`, title, about, cards });
