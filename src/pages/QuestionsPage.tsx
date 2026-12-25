import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import { MyOfi } from "@/components/brand/MyOfi";
import { LessonTabs } from "@/components/lesson/LessonTabs";
import { QuestionView } from "@/components/lesson/QuestionView";
import { Listen } from "@/components/lesson/Sound";
import { keepSums, Pictures } from "@/components/lesson/WordArt";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card, ProgressBar } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { GainPanel, Rating } from "@/components/ui/Rewards";
import { findOpenLesson, lessonsOf } from "@/content/grade-3";
import { questionsFor, type Mode } from "@/content/grade-3/questions";
import { finishActivity } from "@/services/student";
import type { Lesson, Subject } from "@/types/content";
import { answerText, isCorrect, newSeed, type Answer } from "@/utils/questions";
import { ratingOf, type Gain } from "@/utils/rewards";
import { canSpeak, speakEnglish } from "@/utils/speech";
import { NotFoundPage } from "./NotFoundPage";

const PRAISE = ["Afərin!", "Əla!", "Düzdür!", "Mükəmməl!", "Çox yaxşı!"];

export function QuestionsPage({ mode }: { mode: Mode }) {
  const { subject, lesson } = useParams();
  const [round, setRound] = useState(0);
  const found = findOpenLesson(lesson ?? "");
  if (!found || found.subject.id !== subject) return <NotFoundPage />;
  return (
    <div className="mx-auto grid max-w-[760px] gap-5">
      <LessonTabs {...found} />
      <Runner key={`${found.lesson.id}-${round}`} {...found} mode={mode} again={() => { setRound(round + 1); window.scrollTo(0, 0); }} />
    </div>
  );
}

/**
 * Exercises: a wrong answer gets a second try before the solution is shown.
 * Test: one try each, then the explanation; the score decides the stars.
 */
function Runner({ subject, lesson, mode, again }: { subject: Subject; lesson: Lesson; mode: Mode; again: () => void }) {
  const [seed] = useState(newSeed);
  const [questions] = useState(() => questionsFor(lesson.id, mode, seed));
  const [answers, setAnswers] = useState<Answer[]>([]); // the server marks the test again from these
  const [i, setI] = useState(0);
  const [tries, setTries] = useState(0);
  const [verdict, setVerdict] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [gain, setGain] = useState<Gain | null>(null);
  const go = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (verdict !== null) { go.current?.focus({ preventScroll: true }); go.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); } }, [verdict]);

  if (gain) return <Result subject={subject} lesson={lesson} mode={mode} score={score} total={questions.length} gain={gain} again={again} />;

  const q = questions[i];
  const retry = mode === "practice" && verdict === false && tries < 2;
  const last = i === questions.length - 1;
  const next = () => {
    if (retry) { setVerdict(null); return; }
    if (last) { setGain(mode === "quiz" ? finishActivity({ kind: "quiz", ref: lesson.id, score, total: questions.length }, { seed, answers }) : finishActivity({ kind: "practice", ref: lesson.id })); window.scrollTo(0, 0); return; }
    setI(i + 1); setTries(0); setVerdict(null);
  };
  return (
    <>
      <div className="flex items-center gap-3"><div className="flex-1"><ProgressBar value={((i + (verdict !== null && !retry ? 1 : 0)) / questions.length) * 100} label={mode === "quiz" ? "Testin gedişi" : "Tapşırıqların gedişi"} /></div><span className="text-sm font-extrabold text-soft">{i + 1} / {questions.length}</span></div>
      <motion.div key={i} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
        <Card className="grid gap-5 sm:p-8">
          <h2 className="text-2xl">{keepSums(q.q)}</h2>
          {q.v && <p className="rounded-3xl bg-panel px-4 py-5 text-center font-display text-[clamp(1.6rem,1.2rem+2vw,2.6rem)] font-medium text-royal"><span className={q.big ? "text-[2em]" : ""}><Pictures text={q.v} /></span></p>}
          {q.tune && <Listen tune={q.tune} />}
          {q.say && canSpeak && (q.t !== "order" || (verdict !== null && !retry)) && <Button look="outline" className="justify-self-start" onClick={() => speakEnglish(q.say!)}><Icon name="sound" />İngiliscə dinlə</Button>}
          <QuestionView key={`${i}-${tries - (verdict !== null ? 1 : 0)}`} q={q} done={verdict !== null} reveal={!retry}
            answer={(a) => { const ok = isCorrect(q, a); setVerdict(ok); setTries(tries + 1); setAnswers([...answers, a]); if (ok) setScore(score + 1); }} />
        </Card>
      </motion.div>
      <div aria-live="polite">
        {verdict !== null && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className={`flex flex-wrap items-center gap-4 rounded-card p-4 sm:p-5 ${verdict ? "bg-fresh/15" : "bg-sunny/25"}`}>
            <MyOfi size={84} mood={verdict ? "wow" : "kind"} />
            <div className="min-w-0 flex-1 basis-52">
              <strong className="font-display text-xl font-semibold">{verdict ? PRAISE[i % PRAISE.length] : retry ? "Hələ alınmadı. Bir də düşün!" : "Az qaldı! Birlikdə baxaq."}</strong>
              {!verdict && !retry && <p>Düzgün cavab: <b><Pictures text={answerText(q)} /></b></p>}
              {!retry && <p>{q.e}</p>}
            </div>
            <Button ref={go} size="lg" className="scroll-mb-28" onClick={next}>{retry ? "Bir də cəhd et" : last ? "Nəticəyə bax" : "Davam et"}</Button>
          </motion.div>
        )}
      </div>
    </>
  );
}

function Result({ subject, lesson, mode, score, total, gain, again }: { subject: Subject; lesson: Lesson; mode: Mode; score: number; total: number; gain: Gain; again: () => void }) {
  const rating = ratingOf(score, total);
  const base = `/sinif/${subject.id}/${lesson.id}`;
  const all = lessonsOf(subject);
  const next = all[all.findIndex((l) => l.id === lesson.id) + 1];
  const quiz = mode === "quiz";
  const text = !quiz ? "Artıq testə hazırsan. Tələsmə, sualları diqqətlə oxu!"
    : rating === 3 ? "Möhtəşəm! Bir dənə də səhv yoxdur."
    : rating === 2 ? "Çox yaxşı nəticədir! Üçüncü ulduz üçün bir də cəhd edə bilərsən."
    : rating === 1 ? "Yaxşı başlanğıcdır. Dərsi bir də oxusan, daha çox ulduz qazanarsan."
    : "Bu mövzu hələ təzədir. Dərsə bir də baxaq, mütləq alınacaq!";
  return (
    <Card className="grid justify-items-center gap-4 text-center sm:p-10">
      <MyOfi size={150} mood={!quiz || rating >= 2 ? "wow" : "kind"} />
      {quiz && <Rating value={rating} size={56} />}
      <h2 className="page-title">{quiz ? `${total} sualdan ${score} düzgün cavab` : "Tapşırıqları bitirdin!"}</h2>
      <p className="max-w-[30em] text-lg text-soft">{text}</p>
      <GainPanel gain={gain} />
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Button look="outline" onClick={again}>Yenidən cəhd et</Button>
        {!quiz ? <ButtonLink to={`${base}/test`}>Testə başla<Icon name="arrow" /></ButtonLink>
          : rating === 0 ? <ButtonLink to={base}>Dərsi yenidən oxu<Icon name="book" /></ButtonLink>
          : next ? <ButtonLink to={`/sinif/${subject.id}/${next.id}`}>Növbəti: {next.title}<Icon name="arrow" /></ButtonLink>
          : <ButtonLink to="/sinif">Başqa fənn seç<Icon name="arrow" /></ButtonLink>}
      </div>
    </Card>
  );
}
