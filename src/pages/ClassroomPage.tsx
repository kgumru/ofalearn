import { Link, useParams } from "react-router";
import signpost from "@/assets/scenes/signpost.jpg";
import { Card, Chip, ProgressBar } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { LessonLink } from "@/components/ui/LessonLink";
import { SubjectIcon } from "@/components/ui/SubjectIcon";
import { findSubject, openLessons, SUBJECTS } from "@/content/grade-3";
import { useStudent } from "@/hooks/useStudent";
import { subjectProgress } from "@/utils/progress";
import { NotFoundPage } from "./NotFoundPage";

/** All subjects of the grade */
export function ClassroomPage() {
  const { summary } = useStudent();
  return (
    <div className="grid gap-6">
      <section className="grid overflow-hidden rounded-card bg-panel sm:grid-cols-[1.6fr_1fr]">
        <div className="grid content-center gap-3 p-6 sm:p-8">
          <h1 className="page-title">Mənim sinfim</h1>
          <p className="text-lg text-soft">Bir fənn seç və yola çıx!</p>
          <ul className="flex flex-wrap items-center gap-2" aria-label="Siniflər">
            <li className="rounded-full bg-royal px-4 py-1.5 font-extrabold text-white">3-cü sinif</li>
            <li className="text-sm text-soft">1, 2 və 4-cü siniflər tezliklə</li>
          </ul>
        </div>
        <img src={signpost} alt="" className="h-64 w-full object-cover object-[center_35%] sm:h-72" />
      </section>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {SUBJECTS.map((s) => {
          const p = subjectProgress(s, summary);
          return (
            <Link key={s.id} to={`/sinif/${s.id}`} className="flex flex-col gap-4 rounded-card bg-white p-5 no-underline shadow-soft transition hover:-translate-y-1">
              <span className="flex items-center gap-4"><SubjectIcon id={s.id} size={72} /><span><span className="block font-display text-xl font-semibold leading-tight">{s.name}</span><span className="text-soft">{s.about}</span></span></span>
              <span className="mt-auto block"><ProgressBar value={p.percent} label={`${s.name}: gediş`} /><span className="mt-1.5 block text-sm text-soft">{p.completed} / {p.lessons} dərs tamamlanıb</span></span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/** Topics and lessons of one subject */
export function SubjectPage() {
  const subject = findSubject(useParams().subject);
  const { summary } = useStudent();
  if (!subject) return <NotFoundPage />;
  const p = subjectProgress(subject, summary);
  return (
    <div className="grid gap-6">
      <Link to="/sinif" className="inline-flex min-h-11 items-center gap-2 justify-self-start font-extrabold text-royal no-underline hover:underline"><span className="rotate-180"><Icon name="arrow" size={20} /></span>Bütün fənlər</Link>
      <Card className="flex flex-wrap items-center gap-5">
        <SubjectIcon id={subject.id} size={92} />
        <div className="flex-1 basis-60"><h1 className="page-title">{subject.name}</h1><p className="mb-3 text-lg text-soft">{subject.about}</p><ProgressBar value={p.percent} label="Fənnin gedişi" /><p className="mt-1.5 text-sm text-soft">{p.completed} / {p.lessons} dərs tamamlanıb</p></div>
      </Card>
      {subject.topics.map((t) => ({ title: t.title, lessons: openLessons(t.lessons), soon: t.soon ?? [] })).filter((t) => t.lessons.length || t.soon.length).map((t) => (
        <section key={t.title}>
          <div className="mb-3 flex flex-wrap items-center gap-3"><h2 className="section-title">{t.title}</h2>{t.lessons.length > 0 && <Chip>{t.lessons.length} dərs</Chip>}</div>
          {t.lessons.length > 0 && <div className="grid gap-3 md:grid-cols-2">{t.lessons.map((l) => <LessonLink key={l.id} subject={subject} lesson={l} summary={summary} />)}</div>}
          {t.soon.length > 0 && (
            <div className="mt-3 rounded-3xl bg-panel p-4">
              <p className="mb-2 text-sm font-extrabold text-royal">Tezliklə</p>
              <ul className="flex flex-wrap gap-2">{t.soon.map((name) => <li key={name} className="rounded-2xl bg-white px-3 py-1.5 text-sm font-bold text-soft">{name}</li>)}</ul>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
