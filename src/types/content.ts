export type SubjectId = "riyaziyyat" | "azdili" | "ingilis" | "heyat" | "informatika" | "mentiq" | "musiqi" | "incesenet" | "texnologiya";

export type LessonCard = {
  title: string;
  text: string;
  /** Large example shown under the title */
  visual?: string;
  /** Questions in columns, each with its answer under it; used in place of the visual */
  pairs?: [question: string, answer: string][];
  /** Arrows between the columns of pairs */
  arrows?: boolean;
  /** Shows the visual as a large picture */
  big?: boolean;
  /** English text the browser can read aloud */
  say?: string;
  /** Short tune the child can play, see utils/tune.ts */
  tune?: string;
  /** Something to try: mixing paints, making a carpet pattern or cutting a snowflake */
  tool?: "mix" | "carpet" | "snow";
  /** Shows a metallophone to play on */
  bars?: boolean;
};
export type Lesson = { id: string; title: string; about: string; cards: LessonCard[] };
/** soon: topics of the school book that have no lesson yet */
export type Topic = { title: string; lessons: Lesson[]; soon?: string[] };
export type Subject = { id: SubjectId; name: string; about: string; topics: Topic[] };
