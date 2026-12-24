import { findLesson } from "../content/grade-3/index.ts";

/** Activity on a lesson an admin has just hidden still counts; unknown lessons do not. */
export const isHiddenOrUnknown = (id: string) => !findLesson(id);
