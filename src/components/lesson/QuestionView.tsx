import { useState } from "react";
import { isPicture, Pictures } from "@/components/lesson/WordArt";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useLater } from "@/hooks/useLater";
import type { Answer, ChoiceQ, MatchQ, NumberQ, OrderQ, Question } from "@/utils/questions";

/** done: answered. reveal: show which answer was right. tried: the wrong first answer, on the second try. */
type Props<T> = { q: T; done: boolean; reveal: boolean; tried?: Answer; answer: (a: Answer) => void };

const BOX = "flex min-h-14 w-full items-center justify-center gap-2 rounded-button border-3 px-4 py-2 text-center text-lg font-bold transition";
const LOOK = { idle: "border-line bg-white hover:border-violet hover:bg-panel", on: "border-royal bg-panel", right: "border-fresh bg-fresh/15 text-fresh-deep", wrong: "border-bubble bg-bubble/10 text-bubble-deep", off: "border-line bg-white opacity-60" };
/** Pictures and single letters are easier to see when large */
const size = (s: string) => (isPicture(s) ? "text-4xl!" : s.length === 1 ? "text-2xl!" : "");

function Choice({ q, done, reveal, tried, answer }: Props<ChoiceQ>) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div className={`grid gap-3 ${q.o.every((o) => o.length <= 14 || isPicture(o)) ? "grid-cols-2" : ""}`}>
      {q.o.map((o, i) => {
        const look = !done ? (i === tried ? "off" : "idle") : i === q.a && (reveal || i === picked) ? "right" : i === picked ? "wrong" : "off";
        return <button key={o} type="button" disabled={done || i === tried} onClick={() => { setPicked(i); answer(i); }} className={`${BOX} ${size(o)} ${LOOK[look]}`}><span><Pictures text={o} /></span>{look === "right" && <Icon name="check" />}{look === "wrong" && <Icon name="close" />}</button>;
      })}
    </div>
  );
}

function NumberInput({ q, done, answer }: Props<NumberQ>) {
  const [v, setV] = useState("");
  const put = (d: string) => setV((x) => (x.length < 5 ? x + d : x));
  const key = "min-h-13 rounded-2xl border-2 border-line bg-white font-display text-xl font-medium hover:bg-panel active:bg-line";
  return (
    <form className="mx-auto grid w-full max-w-[300px] gap-3" onSubmit={(e) => { e.preventDefault(); if (v && !done) answer(Number(v)); }}>
      <input aria-label="Cavabını yaz" inputMode="none" autoComplete="off" value={v} disabled={done} onChange={(e) => setV(e.target.value.replace(/\D/g, "").slice(0, 5))}
        className={`min-h-16 w-full min-w-0 rounded-button border-3 text-center font-display text-3xl font-semibold ${done ? LOOK[Number(v) === q.a ? "right" : "wrong"] : "border-line bg-white"}`} />
      {!done && <>
        <div className="grid grid-cols-3 gap-2">
          {[..."123456789"].map((d) => <button key={d} type="button" className={key} onClick={() => put(d)}>{d}</button>)}
          <button type="button" className={key} aria-label="Hamısını sil" onClick={() => setV("")}>C</button>
          <button type="button" className={key} onClick={() => put("0")}>0</button>
          <button type="button" className={`${key} grid place-items-center`} aria-label="Son rəqəmi sil" onClick={() => setV((x) => x.slice(0, -1))}><span className="rotate-180"><Icon name="arrow" /></span></button>
        </div>
        <Button type="submit" size="lg" disabled={!v}>Yoxla</Button>
      </>}
    </form>
  );
}

function Order({ q, done, answer }: Props<OrderQ>) {
  const [picked, setPicked] = useState<number[]>([]);
  const chip = "min-h-12 rounded-2xl border-3 px-4 text-lg font-bold";
  return (
    <div className="grid gap-4">
      <div role="group" aria-label="Sənin sıran" className="flex min-h-20 flex-wrap items-center gap-2 rounded-3xl border-3 border-dashed border-line bg-panel p-3">
        {picked.length === 0 && <span className="px-2 text-soft">Sözlərə növbə ilə toxun</span>}
        {picked.map((i) => <button key={i} type="button" disabled={done} className={`${chip} border-royal bg-white`} onClick={() => setPicked((p) => p.filter((x) => x !== i))}>{q.s[i]}</button>)}
      </div>
      {!done && <>
        <div role="group" aria-label="Sözlər" className="flex min-h-12 flex-wrap gap-2">{q.s.map((w, i) => !picked.includes(i) && <button key={i} type="button" className={`${chip} ${LOOK.idle}`} onClick={() => setPicked((p) => [...p, i])}>{w}</button>)}</div>
        <Button size="lg" className="justify-self-center" disabled={picked.length !== q.w.length} onClick={() => answer(picked.map((i) => q.s[i]))}>Yoxla</Button>
      </>}
    </div>
  );
}

function Match({ q, done, answer }: Props<MatchQ>) {
  const [left, setLeft] = useState<number | null>(null);
  const [found, setFound] = useState<number[]>([]);
  const [slips, setSlips] = useState(0);
  const [miss, setMiss] = useState<string | null>(null);
  const later = useLater();
  const tryRight = (r: string) => {
    if (left === null) return;
    if (q.p[left][1] === r) {
      const f = [...found, left];
      setFound(f); setLeft(null);
      if (f.length === q.p.length) answer(slips);
    } else { setSlips((s) => s + 1); setMiss(r); later(() => setMiss(null), 600); }
  };
  return (
    <div className="grid gap-3">
      <p className="text-soft">Əvvəl soldan, sonra sağdan seç.</p>
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <div className="grid min-w-0 content-start gap-3">{q.p.map(([l], i) => <button key={l} type="button" aria-pressed={left === i} disabled={done || found.includes(i)} className={`${BOX} max-sm:px-1.5! [overflow-wrap:anywhere] ${size(l)} ${LOOK[found.includes(i) ? "right" : left === i ? "on" : "idle"]}`} onClick={() => setLeft(i)}><span><Pictures text={l} /></span></button>)}</div>
        <div className="grid min-w-0 content-start gap-3">{q.r.map((r) => { const got = found.some((i) => q.p[i][1] === r); return <button key={r} type="button" disabled={done || got} className={`${BOX} max-sm:px-1.5! [overflow-wrap:anywhere] ${size(r)} ${LOOK[got ? "right" : miss === r ? "wrong" : "idle"]}`} onClick={() => tryRight(r)}><span><Pictures text={r} /></span></button>; })}</div>
      </div>
    </div>
  );
}

export function QuestionView(p: Props<Question>) {
  switch (p.q.t) {
    case "choice": return <Choice {...p} q={p.q} />;
    case "number": return <NumberInput {...p} q={p.q} />;
    case "order": return <Order {...p} q={p.q} />;
    case "match": return <Match {...p} q={p.q} />;
  }
}
