import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MyOfi } from "@/components/brand/MyOfi";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card, Chip } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { GainPanel } from "@/components/ui/Rewards";
import { findLesson, findOpenLesson } from "@/content/grade-3";
import { TALKS, type Talk, type TalkOption } from "@/services/ai/demoTutor";
import { finishActivity } from "@/services/student";
import type { Gain } from "@/utils/rewards";

export function TutorPage() {
  const [talk, setTalk] = useState<Talk | null>(null);
  return (
    <div className="grid gap-5">
      <Card tone="panel" className="flex flex-wrap items-center gap-4">
        <MyOfi size={talk ? 84 : 140} mood="kind" />
        <div className="flex-1 basis-64">
          <h1 className="page-title">Ofi ilə Tap!</h1>
          <p className="text-lg text-soft">Cavabı hazır vermirəm, onu birlikdə tapırıq!</p>
          <p className="mt-2 text-sm text-soft"><Chip tone="sunny">Nümunə rejimi</Chip> Bu söhbətlər əvvəlcədən hazırlanıb. Ofiyə sərbəst sual vermək tezliklə mümkün olacaq.</p>
        </div>
      </Card>
      {talk ? <Conversation key={talk.id} talk={talk} leave={() => setTalk(null)} /> : (
        <section>
          <h2 className="section-title mb-3">Hansı sualı araşdıraq?</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {TALKS.map((t) => (
              <button key={t.id} type="button" onClick={() => setTalk(t)} className="flex min-h-20 items-center gap-4 rounded-3xl border-2 border-line bg-white px-5 py-3 text-left transition hover:border-violet hover:bg-panel">
                <span className="text-royal"><Icon name="chat" size={30} /></span>
                <span className="flex-1"><span className="block font-display text-lg font-medium leading-snug">{t.title}</span><span className="text-sm text-soft">{findLesson(t.lesson)!.subject.name}</span></span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

type Line = { from: "ofi" | "me"; text: string };

/** Order options so that the right one is not always first */
const arrange = (options: TalkOption[], step: number) => {
  const cut = (step + 1) % options.length;
  return [...options.slice(cut), ...options.slice(0, cut)];
};

function Conversation({ talk, leave }: { talk: Talk; leave: () => void }) {
  const [lines, setLines] = useState<Line[]>([{ from: "ofi", text: talk.intro }, { from: "ofi", text: talk.steps[0].ask }]);
  const [step, setStep] = useState(0);
  const [tried, setTried] = useState<string[]>([]);
  const [hinted, setHinted] = useState(false);
  const [gain, setGain] = useState<Gain | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const finished = step === talk.steps.length;
  const current = talk.steps[step];
  const lesson = findLesson(talk.lesson)!;

  useEffect(() => { if (lines.length > 2) end.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [lines.length]);

  const say = (...more: Line[]) => setLines((l) => [...l, ...more]);
  const answer = (o: TalkOption) => {
    const reply: Line[] = [{ from: "me", text: o.text }, { from: "ofi", text: o.reply }];
    if (!o.right) { say(...reply); setTried([...tried, o.text]); return; }
    const next = talk.steps[step + 1];
    say(...reply, { from: "ofi", text: next ? next.ask : talk.end });
    if (!next) setGain(finishActivity({ kind: "talk", ref: talk.id }));
    setStep(step + 1); setTried([]); setHinted(false);
  };

  return (
    <Card className="grid gap-4">
      <h2 className="section-title">{talk.title}</h2>
      <div className="grid gap-3" role="log" aria-label="Ofi ilə söhbət">
        {lines.map((l, i) => (
          <motion.p key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`max-w-[85%] rounded-3xl px-5 py-3 text-lg ${l.from === "ofi" ? "justify-self-start rounded-bl-md bg-panel" : "justify-self-end rounded-br-md bg-royal text-white"}`}>
            <span className="sr-only">{l.from === "ofi" ? "Ofi: " : "Sən: "}</span>{l.text}
          </motion.p>
        ))}
      </div>
      {gain && <GainPanel gain={gain} />}
      {finished ? (
        <div className="flex flex-wrap gap-3 border-t-2 border-line pt-4">
          {findOpenLesson(talk.lesson) && <ButtonLink to={`/sinif/${lesson.subject.id}/${lesson.lesson.id}`}><Icon name="book" />"{lesson.lesson.title}" dərsini oxu</ButtonLink>}
          <Button look="outline" onClick={leave}>Başqa sual seç</Button>
        </div>
      ) : (
        <div className="grid gap-3 border-t-2 border-line pt-4">
          <div className="flex flex-wrap gap-3" role="group" aria-label="Cavab variantları">
            {arrange(current.options, step).filter((o) => !tried.includes(o.text)).map((o) => <Button key={o.text} look="outline" onClick={() => answer(o)}>{o.text}</Button>)}
          </div>
          <div className="flex flex-wrap justify-between gap-3">
            <Button look="sunny" disabled={hinted} onClick={() => { say({ from: "me", text: "İpucu ver" }, { from: "ofi", text: current.hint }); setHinted(true); }}><Icon name="bulb" />İpucu ver</Button>
            <Button look="outline" onClick={leave}>Sualı dəyiş</Button>
          </div>
        </div>
      )}
      <div ref={end} className="scroll-mb-28 lg:scroll-mb-6" />
    </Card>
  );
}
