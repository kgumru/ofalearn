import { Link } from "react-router";
import type { Lesson, Subject } from "@/types/content";
import type { Summary } from "@/utils/rewards";
import { Icon } from "./Icon";
import { Rating } from "./Rewards";
import { SubjectIcon } from "./SubjectIcon";

/** One lesson as a tappable row, used in the classroom, dashboard and progress pages */
export function LessonLink({ subject, lesson, summary, showSubject = false }: { subject: Subject; lesson: Lesson; summary: Summary; showSubject?: boolean }) {
  const best = summary.best.get(lesson.id);
  return (
    <Link to={`/sinif/${subject.id}/${lesson.id}`} className="flex items-center gap-4 rounded-3xl border-2 border-line bg-white p-3 pr-4 no-underline transition hover:border-violet hover:bg-panel">
      <SubjectIcon id={subject.id} size={52} />
      <span className="min-w-0 flex-1">
        <span className="block font-display text-lg font-medium leading-snug">{lesson.title}</span>
        <span className="block text-sm text-soft">{showSubject ? subject.name : lesson.about}</span>
      </span>
      {best !== undefined ? <Rating value={best} size={24} /> : summary.read.has(lesson.id) ? <span className="flex items-center gap-1 text-sm font-extrabold text-fresh-deep"><Icon name="check" size={20} />Oxunub</span> : <span className="text-royal"><Icon name="arrow" /></span>}
    </Link>
  );
}
