export type SubjectId = "riyaziyyat" | "azdili" | "ingilis" | "heyat" | "tebiet" | "informatika" | "mentiq";

export type LessonCard = {
  title: string;
  text: string;
  /** Large example shown under the title */
  visual?: string;
  /** English text the browser can read aloud */
  say?: string;
};
export type Lesson = { id: string; title: string; about: string; cards: LessonCard[] };
export type Topic = { title: string; lessons: Lesson[] };
export type Subject = { id: SubjectId; name: string; about: string; topics: Topic[] };
