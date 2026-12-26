import { motion } from "framer-motion";
import { useState } from "react";
import { useParams } from "react-router";
import { MyOfi } from "@/components/brand/MyOfi";
import { AskAnswer } from "@/components/lesson/AskAnswer";
import { LessonTabs } from "@/components/lesson/LessonTabs";
import { Listen, Metallophone } from "@/components/lesson/Sound";
import { CarpetBoard, PaintMixer, SnowCutter } from "@/components/lesson/Studio";
import { Pictures } from "@/components/lesson/WordArt";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card, ProgressBar } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { GainPanel } from "@/components/ui/Rewards";
import { findOpenLesson } from "@/content/grade-3";
import { finishActivity } from "@/services/student";
import type { Lesson, Subject } from "@/types/content";
import type { Gain } from "@/utils/rewards";
import { canSpeak, speakEnglish } from "@/utils/speech";
import { NotFoundPage } from "./NotFoundPage";

export function LessonPage() {
  const { subject, lesson } = useParams();
  const found = findOpenLesson(lesson ?? "");
  if (!found || found.subject.id !== subject) return <NotFoundPage />;
  return <div className="mx-auto grid max-w-[760px] gap-5"><LessonTabs {...found} /><Reader key={found.lesson.id} {...found} /></div>;
}

function Reader({ subject, lesson }: { subject: Subject; lesson: Lesson }) {
  const [step, setStep] = useState(0);
  const [gain, setGain] = useState<Gain | null>(null);
  const total = lesson.cards.length;
  if (gain) return (
    <Card className="grid justify-items-center gap-4 text-center sm:p-10">
      <MyOfi size={150} mood="wow" />
      <h2 className="page-title">Dərsi oxudun!</h2>
      <p className="max-w-[30em] text-lg text-soft">İndi məşq edək! Səhv etmək olar: Ofi ipucu verəcək və bir də cəhd edəcəksən.</p>
      <GainPanel gain={gain} />
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Button look="outline" onClick={() => { setGain(null); setStep(0); }}>Yenidən oxu</Button>
        <ButtonLink to={`/sinif/${subject.id}/${lesson.id}/mesq`}>Məşqə başla<Icon name="arrow" /></ButtonLink>
      </div>
    </Card>
  );
  const card = lesson.cards[step];
  const last = step === total - 1;
  return (
    <>
      <div className="flex items-center gap-3"><div className="flex-1"><ProgressBar value={((step + 1) / total) * 100} label="Dərsin gedişi" /></div><span className="text-sm font-extrabold text-soft">{step + 1} / {total}</span></div>
      <motion.div key={step} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }} aria-live="polite">
        <Card className="grid gap-5 sm:p-9">
          <h2 className="section-title">{card.title}</h2>
          {card.visual && <p className="rounded-3xl bg-panel px-4 py-7 text-center font-display text-[clamp(1.5rem,1.1rem+2vw,2.4rem)] font-medium leading-snug text-royal"><span className={card.big ? "text-[2.2em]" : ""}><Pictures text={card.visual} /></span></p>}
          {card.pairs && <AskAnswer pairs={card.pairs} arrows={card.arrows} />}
          <p className="text-xl leading-relaxed">{card.text}</p>
          {card.tool === "mix" && <PaintMixer />}
          {card.tool === "carpet" && <CarpetBoard />}
          {card.tool === "snow" && <SnowCutter />}
          {card.bars && <Metallophone />}
          {card.tune && <Listen tune={card.tune} />}
          {card.say && canSpeak && <Button look="outline" className="justify-self-start" onClick={() => speakEnglish(card.say!)}><Icon name="sound" />İngiliscə dinlə</Button>}
        </Card>
      </motion.div>
      <div className="flex justify-between gap-3">
        {step > 0 ? <Button look="outline" size="lg" onClick={() => setStep(step - 1)}>Geri</Button> : <span />}
        <Button size="lg" onClick={() => { if (last) { setGain(finishActivity({ kind: "read", ref: lesson.id })); window.scrollTo(0, 0); } else setStep(step + 1); }}>{last ? "Oxudum!" : "Növbəti"}<Icon name={last ? "check" : "arrow"} /></Button>
      </div>
    </>
  );
}
