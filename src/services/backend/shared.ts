// Used by both the browser and the server function
import type { SupabaseClient } from "@supabase/supabase-js";
import type { StudentEvent } from "../../types/student.ts";
import { isEvent } from "../student/parseState.ts";

/** Children have no e-mail: Supabase gets an address that cannot exist (.invalid is reserved for this). */
export const STUDENT_EMAIL_DOMAIN = "students.ofalearn.invalid";

const PAGE = 1000;
/** All activity of one child, oldest first. The API returns at most 1000 rows at a time. */
export async function fetchActivities(db: SupabaseClient, student: string): Promise<StudentEvent[]> {
  const events: StudentEvent[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await db.from("activities").select("kind, ref, score, total, created_at").eq("student_id", student).order("created_at").order("id").range(from, from + PAGE - 1);
    if (error) throw new Error(error.message);
    for (const r of data) {
      const e = { kind: r.kind, ref: r.ref, at: Date.parse(r.created_at), ...(r.score === null ? {} : { score: r.score }), ...(r.total === null ? {} : { total: r.total }) };
      if (isEvent(e)) events.push(e);
    }
    if (data.length < PAGE) return events;
  }
}
