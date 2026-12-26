import { Link } from "react-router";
import { Trophy } from "@/components/brand/Elements";
import { MyOfi } from "@/components/brand/MyOfi";
import { HistoryList, WeekStars } from "@/components/ui/Activity";
import { ButtonLink } from "@/components/ui/Button";
import { Card, ProgressBar } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { LessonLink } from "@/components/ui/LessonLink";
import { Rating } from "@/components/ui/Rewards";
import { SubjectIcon } from "@/components/ui/SubjectIcon";
import { findLesson, SUBJECTS } from "@/content/grade-3";
import { useStudent } from "@/hooks/useStudent";
import { needPractice, overall, subjectProgress } from "@/utils/progress";
import { ratingOf } from "@/utils/rewards";

export function ProgressPage() {
  const { events, summary, level } = useStudent();
  const weak = needPractice(summary);
  const results = [...summary.results].sort((a, b) => b[1].at - a[1].at).slice(0, 6);
  return (
    <div className="grid gap-6">
      <div><h1 className="page-title">Nəticələrim</h1><p className="text-lg text-soft">Hər kiçik addım sayılır!</p></div>
      <dl className="grid gap-4 sm:grid-cols-3">
        {[["Tamamlanan dərslər", overall(summary)], ["Qazanılan ulduzlar", summary.stars], ["Səviyyə", level.level]].map(([label, value]) => (
          <Card key={label} className="flex items-center justify-between gap-3 sm:flex-col-reverse sm:items-start"><dt className="font-bold text-soft">{label}</dt><dd className="font-display text-4xl font-semibold text-royal">{value}</dd></Card>
        ))}
      </dl>
      {weak.length > 0 && (
        <section className="rounded-card bg-sunny/20 p-5 sm:p-6">
          <h2 className="section-title">Bir də məşq edək</h2>
          <p className="mb-4">Bu mövzuları təkrar etsən, daha çox ulduz qazanarsan.</p>
          <div className="grid gap-3 md:grid-cols-2">{weak.slice(0, 4).map((w) => <LessonLink key={w.lesson.id} subject={w.subject} lesson={w.lesson} summary={summary} showSubject />)}</div>
        </section>
      )}
      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <Card>
          <h2 className="section-title mb-4">Fənlər üzrə</h2>
          <ul className="grid gap-1">
            {SUBJECTS.map((s) => {
              const p = subjectProgress(s, summary);
              return <li key={s.id}><Link to={`/sinif/${s.id}`} className="flex items-center gap-3 rounded-2xl p-2 no-underline hover:bg-panel"><SubjectIcon id={s.id} size={44} /><span className="flex-1"><span className="mb-1 flex justify-between gap-2 font-bold"><span>{s.name}</span><span className="text-soft">{p.steps} / {p.total} addım</span></span><ProgressBar value={p.percent} label={`${s.name}: gediş`} /></span></Link></li>;
            })}
          </ul>
        </Card>
        <div className="grid content-start gap-6">
          <Card><h2 className="section-title mb-4">Son 7 gün</h2><WeekStars events={events} /></Card>
          <Card>
            <div className="mb-2 flex items-center gap-3"><Trophy size={56} /><h2 className="section-title">Ən yaxşı Məşq nəticələrim</h2></div>
            {results.length ? <ul className="grid gap-2">{results.map(([id, r]) => <li key={id} className="flex items-center gap-2"><span className="min-w-0 flex-1 font-bold">{findLesson(id)!.lesson.title}</span><span className="text-sm text-soft">{r.score} / {r.total}</span><Rating value={ratingOf(r.score, r.total)} size={22} /></li>)}</ul> : <p className="text-soft">Hələ məşq etməmisən. Bir dərs oxu və Məşqə başla!</p>}
          </Card>
        </div>
      </div>
      <Card>
        <h2 className="section-title mb-4">Son fəaliyyətin</h2>
        {events.length ? <HistoryList events={events} count={8} /> : <div className="flex flex-wrap items-center gap-4"><MyOfi size={100} /><p className="flex-1 basis-52 text-lg">Hələ heç nə yoxdur. İlk dərsini oxu, burada görünsün!</p><ButtonLink to="/sinif">Dərs seç<Icon name="arrow" /></ButtonLink></div>}
      </Card>
    </div>
  );
}
