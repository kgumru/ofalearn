import { Link } from "react-router";
import { Rocket, SCENES } from "@/components/brand/Elements";
import { Star } from "@/components/brand/Star";
import { Avatar } from "@/components/ui/Avatar";
import { ButtonLink } from "@/components/ui/Button";
import { Card, Chip, ProgressBar } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { LessonLink } from "@/components/ui/LessonLink";
import { SubjectIcon } from "@/components/ui/SubjectIcon";
import { SUBJECTS } from "@/content/grade-3";
import { useStudent } from "@/hooks/useStudent";
import { missionsToday, overall, recommended, subjectProgress } from "@/utils/progress";
import { PLACES } from "@/utils/rewards";
import { ProfilePage } from "./ProfilePage";

export function DashboardPage() {
  const { profile, events, summary, level, balance, look } = useStudent();
  if (!profile) return <ProfilePage />;
  const place = PLACES.find((p) => p.id === look.place) ?? PLACES[0];
  const missions = missionsToday(events, Date.now());
  const ready = missions.filter((m) => m.done).length;
  const next = recommended(summary, 3);
  return (
    <div className="grid gap-6">
      <section className="relative overflow-hidden rounded-card bg-linear-to-r from-royal to-violet text-white">
        <img src={SCENES[place.scene]} alt="" className="absolute inset-y-0 right-0 hidden h-full w-[42%] object-cover mask-l-from-55% sm:block" />
        <div className="relative flex flex-wrap items-center gap-4 p-5 sm:max-w-[66%] sm:p-7">
          <Link to="/profil" aria-label="Profilimi dəyiş"><Avatar id={profile.avatar} size={92} /></Link>
          <div className="min-w-0 flex-1 basis-48">
            <h1 className="page-title break-words">Salam, {profile.name}!</h1>
            <p className="text-lg">Bu gün nə öyrənək?</p>
            <div className="mt-2 flex flex-wrap gap-2 text-sm font-extrabold">
              <span className="rounded-full bg-white/20 px-3 py-1">3-cü sinif</span>
              <span className="rounded-full bg-white/20 px-3 py-1">{overall(summary)} dərs tamamlanıb</span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_1fr]">
        <Card>
          <div className="mb-4 flex items-center justify-between gap-3"><h2 className="section-title">Bugünkü tapşırıqlar</h2><Chip tone={ready === missions.length ? "fresh" : "royal"}>{ready} / {missions.length}</Chip></div>
          <ul className="grid gap-2">
            {missions.map((m) => {
              const { done } = m;
              return (
                <li key={m.title}>
                  <Link to={m.to} className="flex min-h-14 items-center gap-3 rounded-2xl px-2 py-1 no-underline hover:bg-panel">
                    <Star size={38} off={!done} face={done} />
                    <span className="flex-1 font-bold">{m.title}</span>
                    {done ? <span className="text-sm font-extrabold text-fresh-deep">Hazırdır!</span> : <span className="text-royal"><Icon name="arrow" size={20} /></span>}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-sm text-soft">Üçünü də bitirsən, 5 hədiyyə ulduz qazanarsan.</p>
        </Card>
        <Card tone="panel" className="flex flex-col items-start gap-3">
          <div className="flex w-full items-center gap-4"><Rocket size={84} /><div><h2 className="section-title">Səviyyə {level.level}</h2><p className="font-bold text-royal">{level.title}</p></div></div>
          <div className="w-full"><ProgressBar value={(level.into / level.need) * 100} label="Növbəti səviyyəyə qədər" /><p className="mt-1.5 text-sm text-soft">Növbəti səviyyəyə {level.need - level.into} ulduz qalıb</p></div>
          <p className="flex items-center gap-2 text-lg font-extrabold"><Star size={32} />{balance} ulduzun var</p>
          <ButtonLink to="/macera" look="outline" className="mt-auto"><Icon name="map" />Macərama keç</ButtonLink>
        </Card>
      </div>

      {next.length > 0 && (
        <section>
          <h2 className="section-title mb-3">Sənin üçün növbəti dərslər</h2>
          <div className="grid gap-3 md:grid-cols-3">{next.map((x) => <LessonLink key={x.lesson.id} subject={x.subject} lesson={x.lesson} summary={summary} showSubject />)}</div>
        </section>
      )}

      <section>
        <h2 className="section-title mb-3">Fənlərim</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {SUBJECTS.map((s) => {
            const p = subjectProgress(s, summary);
            return (
              <Link key={s.id} to={`/sinif/${s.id}`} className="grid content-start justify-items-center gap-2 rounded-card bg-white p-4 text-center no-underline shadow-soft transition hover:-translate-y-1">
                <SubjectIcon id={s.id} size={68} />
                <span className="font-display text-lg font-medium leading-tight">{s.name}</span>
                <span className="mt-auto w-full"><ProgressBar value={p.percent} label={`${s.name}: gediş`} /><span className="mt-1 block text-sm text-soft">{p.completed} / {p.lessons} dərs</span></span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
