import { Link, NavLink } from "react-router";
import { Icon } from "@/components/ui/Icon";
import { useStudent } from "@/hooks/useStudent";
import type { Lesson, Subject } from "@/types/content";
import { isCompleted } from "@/utils/rewards";

/** Lesson title with its three steps: explanation, exercises, test */
export function LessonTabs({ subject, lesson }: { subject: Subject; lesson: Lesson }) {
  const { summary: s } = useStudent();
  const base = `/sinif/${subject.id}/${lesson.id}`;
  const steps = [
    { to: base, label: "Dərs", done: s.read.has(lesson.id) },
    { to: `${base}/tapsiriq`, label: "Tapşırıq", done: s.practiced.has(lesson.id) },
    { to: `${base}/test`, label: "Test", done: isCompleted(s, lesson.id) },
  ];
  return (
    <div className="grid gap-3">
      <Link to={`/sinif/${subject.id}`} className="inline-flex min-h-11 items-center gap-2 justify-self-start font-extrabold text-royal no-underline hover:underline"><span className="rotate-180"><Icon name="arrow" size={20} /></span>{subject.name}</Link>
      <h1 className="page-title">{lesson.title}</h1>
      <nav aria-label="Dərsin addımları" className="grid grid-cols-3 gap-1 rounded-button bg-panel p-1.5">
        {steps.map((x) => <NavLink key={x.to} to={x.to} end className={({ isActive }) => `flex min-h-12 items-center justify-center gap-1.5 rounded-2xl px-1 font-extrabold no-underline ${isActive ? "bg-white text-royal shadow-soft" : "text-soft hover:bg-white/60"}`}>{x.label}{x.done && <span className="text-fresh-deep"><Icon name="check" size={20} /><span className="sr-only">hazırdır</span></span>}</NavLink>)}
      </nav>
    </div>
  );
}
