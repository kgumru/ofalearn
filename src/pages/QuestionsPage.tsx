import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import { MyOfi } from "@/components/brand/MyOfi";
import { AskAnswer } from "@/components/lesson/AskAnswer";
import { LessonTabs } from "@/components/lesson/LessonTabs";
import { QuestionView } from "@/components/lesson/QuestionView";
import { Listen } from "@/components/lesson/Sound";
import { keepSums, Pictures } from "@/components/lesson/WordArt";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card, ProgressBar } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { GainPanel, Rating } from "@/components/ui/Rewards";
import { findOpenLesson, lessonsOf } from "@/content/grade-3";
import { hintPage } from "@/content/grade-3/hints";
import { questionsFor } from "@/content/grade-3/questions";
import { useStudent } from "@/hooks/useStudent";
import { finishActivity } from "@/services/student";
import type { Lesson, LessonCard, Subject } from "@/types/content";
import { answerText, isCorrect, newSeed, type Answer } from "@/utils/questions";
import { isBetter, ratingOf, type Gain, type QuizResult } from "@/utils/rewards";
import { canSpeak, speakEnglish } from "@/utils/speech";
import { NotFoundPage } from "./NotFoundPage";

const PRAISE = ["Afərin!", "Əla!", "Düzdür!", "Mükəmməl!", "Çox yaxşı!"];

export function QuestionsPage() {
  const { subject, lesson } = useParams();
  const [round, setRound] = useState(0);
  const found = findOpenLesson(lesson ?? "");
  if (!found || found.subject.id !== subject) return <NotFoundPage />;
  return (
    <div className="mx-auto grid max-w-[760px] gap-5">
      <LessonTabs {...found} />
      <Runner key={`${found.lesson.id}-${round}`} {...found} again={() => { setRound(round + 1); window.scrollTo(0, 0); }} />
    </div>
  );
}

const Hint = ({ card }: { card: LessonCard }) => (
  <div className="grid gap-1.5 rounded-3xl border-2 border-sunny bg-white p-4">
    <p className="flex items-center gap-2 font-extrabold text-royal"><Icon name="book" size={20} />İpucu: {card.title}</p>
    {card.visual && <p className="font-display text-xl font-medium text-royal"><Pictures text={card.visual} /></p>}
    {card.pairs && <AskAnswer pairs={card.pairs} arrows={card.arrows} />}
    <p>{card.text}</p>
  </div>
);

/** A wrong first answer brings a hint from the lesson and a second try. Only first answers make the score. */
function Runner({ subject, lesson, again }: { subject: Subject; lesson: Lesson; again: () => void }) {
  const [seed] = useState(newSeed);
  const [questions] = useState(() => questionsFor(lesson.id, seed));
  const [answers, setAnswers] = useState<Answer[]>([]); // first answers only; a server can mark them again
  const [i, setI] = useState(0);
  const [tries, setTries] = useState(0);
  const [verdict, setVerdict] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [second, setSecond] = useState(0); // found on the second try
  const [before] = useState<QuizResult | undefined>(useStudent().summary.results.get(lesson.id));
  const [gain, setGain] = useState<Gain | null>(null);
  const go = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (verdict !== null) { go.current?.focus({ preventScroll: true }); go.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); } }, [verdict]);

  if (gain) return <Result subject={subject} lesson={lesson} score={score} second={second} total={questions.length} before={before} gain={gain} again={again} />;

  const q = questions[i];
  const retry = verdict === false && tries < 2;
  const hint = tries === 1 && verdict !== true ? hintPage(lesson.id, q, lesson.cards) : null;
  const last = i === questions.length - 1;
  const next = () => {
    if (retry) { setVerdict(null); return; }
    if (last) { setGain(finishActivity({ kind: "quiz", ref: lesson.id, score, total: questions.length }, { seed, answers })); window.scrollTo(0, 0); return; }
    setI(i + 1); setTries(0); setVerdict(null);
  };
  return (
    <>
      <div className="flex items-center gap-3"><div className="flex-1"><ProgressBar value={((i + (verdict !== null && !retry ? 1 : 0)) / questions.length) * 100} label="Məşqin gedişi" /></div><span className="text-sm font-extrabold text-soft">{i + 1} / {questions.length}</span></div>
      {i === 0 && tries === 0 && <p className="rounded-3xl bg-panel px-4 py-3">{before && <b className="block text-royal">Ən yaxşı nəticən: {before.score} / {before.total}</b>}Nəticən ilk cavablarından yığılır. Səhv etsən, qorxma: Ofi ipucu verəcək, bir də cəhd edəcəksən!</p>}
      <motion.div key={i} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
        <Card className="grid gap-5 sm:p-8">
          <h2 className="text-2xl">{keepSums(q.q)}</h2>
          {q.v && <p className="rounded-3xl bg-panel px-4 py-5 text-center font-display text-[clamp(1.6rem,1.2rem+2vw,2.6rem)] font-medium text-royal"><span className={q.big ? "text-[2em]" : ""}><Pictures text={q.v} /></span></p>}
          {q.tune && <Listen tune={q.tune} />}
          {q.say && canSpeak && (q.t !== "order" || (verdict !== null && !retry)) && <Button look="outline" className="justify-self-start" onClick={() => speakEnglish(q.say!)}><Icon name="sound" />İngiliscə dinlə</Button>}
          {hint && !retry && <Hint card={hint} />}
          <QuestionView key={`${i}-${tries - (verdict !== null ? 1 : 0)}`} q={q} done={verdict !== null} reveal={!retry} tried={tries > 0 && verdict === null ? answers[i] : undefined}
            answer={(a) => { const ok = isCorrect(q, a); setVerdict(ok); setTries(tries + 1); if (tries === 0) setAnswers([...answers, a]); if (ok) { if (tries === 0) setScore(score + 1); else setSecond(second + 1); } }} />
        </Card>
      </motion.div>
      <div aria-live="polite">
        {verdict !== null && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className={`flex flex-wrap items-center gap-4 rounded-card p-4 sm:p-5 ${verdict ? "bg-fresh/15" : "bg-sunny/25"}`}>
            <MyOfi size={84} mood={verdict ? "wow" : "kind"} />
            <div className="min-w-0 flex-1 basis-52">
              <strong className="font-display text-xl font-semibold">{verdict ? (tries === 2 ? "Alındı! Düşünüb tapdın." : PRAISE[i % PRAISE.length]) : retry ? "Hələ alınmadı. Bax, sənə ipucu!" : "Az qaldı! Birlikdə baxaq."}</strong>
              {!verdict && !retry && <p>Düzgün cavab: <b><Pictures text={answerText(q)} /></b></p>}
              {!retry && <p>{q.e}</p>}
              {retry && hint && <div className="mt-2"><Hint card={hint} /></div>}
            </div>
            <Button ref={go} size="lg" className="scroll-mb-28" onClick={next}>{retry ? "Bir də cəhd et" : last ? "Nəticəyə bax" : "Davam et"}</Button>
          </motion.div>
        )}
      </div>
    </>
  );
}

function Result({ subject, lesson, score, second, total, before, gain, again }: { subject: Subject; lesson: Lesson; score: number; second: number; total: number; before?: QuizResult; gain: Gain; again: () => void }) {
  const rating = ratingOf(score, total), now = { score, total };
  const base = `/sinif/${subject.id}/${lesson.id}`;
  const all = lessonsOf(subject);
  const next = all[all.findIndex((l) => l.id === lesson.id) + 1];
  const record = before && isBetter(now, before);
  const best = before && isBetter(before, now) ? before : now;
  const text = rating === 3 ? "Möhtəşəm! Hamısını ilk cavabdan tapdın."
    : rating === 2 ? "Çox yaxşı nəticədir!"
    : rating === 1 ? "Yaxşı başlanğıcdır!"
    : "Bu mövzu hələ təzədir. Dərsə bir də baxaq, mütləq alınacaq!";
  return (
    <Card className="grid justify-items-center gap-4 text-center sm:p-10">
      <MyOfi size={150} mood={record || rating >= 2 ? "wow" : "kind"} />
      <Rating value={rating} size={56} />
      <h2 className="page-title">{total} sualdan {score} düzgün cavab</h2>
      {record && <p className="rounded-full bg-fresh/15 px-5 py-2 font-extrabold text-fresh-deep">Yeni rekord! Əvvəl {before.score} / {before.total} idi.</p>}
      <div className="grid max-w-[30em] gap-1 text-lg text-soft">
        <p>{text}</p>
        {second > 0 && <p>Daha {second} sualı ikinci cəhddə tapdın. Afərin!</p>}
        {before && !record && <p>Ən yaxşı nəticən: <b>{best.score} / {best.total}</b>. Ulduzların səndə qalır!</p>}
        {best.score < best.total && <p>Yenidən məşq et: nəticən yaxşılaşsa, yeni ulduzlar qazanarsan.</p>}
      </div>
      <GainPanel gain={gain} />
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Button look="outline" onClick={again}>Yenidən məşq et</Button>
        {rating === 0 ? <ButtonLink to={base}>Dərsi yenidən oxu<Icon name="book" /></ButtonLink>
          : next ? <ButtonLink to={`/sinif/${subject.id}/${next.id}`}>Növbəti: {next.title}<Icon name="arrow" /></ButtonLink>
          : <ButtonLink to="/sinif">Başqa fənn seç<Icon name="arrow" /></ButtonLink>}
      </div>
    </Card>
  );
}
