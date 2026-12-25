import { useEffect, useRef, useState } from "react";
import space from "@/assets/scenes/space.jpg";
import { Rocket } from "@/components/brand/Elements";
import { Star } from "@/components/brand/Star";
import { useLater } from "@/hooks/useLater";
import { newSeed, rng } from "@/utils/questions";

const SECONDS = 60, GOAL = 20;

function makeSum() {
  const r = rng(newSeed());
  const kind = r.int(0, 3), x = r.int(2, 9), y = r.int(2, 9), p = r.int(11, 80), s = r.int(2, 19);
  const [q, a] = kind === 0 ? [`${p} + ${s}`, p + s] : kind === 1 ? [`${p + s} − ${s}`, p] : kind === 2 ? [`${x} · ${y}`, x * y] : [`${x * y} : ${x}`, y];
  const wrong = r.shuffle([a - 2, a - 1, a + 1, a + 2, a + 3, a + 10].filter((v) => v >= 0)).slice(0, 3);
  return { q, a, options: r.shuffle([a, ...wrong]) };
}

export function MathRace({ finish }: { finish: (score: number) => void }) {
  const [sum, setSum] = useState(makeSum);
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(SECONDS);
  const [picked, setPicked] = useState<number | null>(null);
  const latest = useRef({ score: 0, over: false });
  const later = useLater();
  useEffect(() => {
    const end = Date.now() + SECONDS * 1000;
    const t = setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(s);
      if (s === 0 && !latest.current.over) { latest.current.over = true; clearInterval(t); finish(latest.current.score); }
    }, 250);
    return () => clearInterval(t);
  }, [finish]);
  const pick = (v: number) => {
    if (picked !== null || latest.current.over) return;
    const ok = v === sum.a;
    setPicked(v);
    if (ok) { latest.current.score++; setScore(latest.current.score); }
    later(() => {
      if (latest.current.over) return;
      if (latest.current.score >= GOAL) { latest.current.over = true; finish(GOAL); return; }
      setPicked(null); setSum(makeSum());
    }, ok ? 300 : 1100);
  };
  return (
    <div className="relative grid min-h-[480px] grid-cols-[72px_1fr] overflow-hidden rounded-card bg-[#1e1b5e] text-white sm:grid-cols-[130px_1fr]">
      <img src={space} alt="" className="absolute inset-0 size-full object-cover opacity-35" />
      <div className="relative" aria-hidden="true">
        <Star size={44} face className="absolute left-1/2 top-4 -translate-x-1/2" />
        <span className="absolute left-1/2 -translate-x-1/2 -rotate-[38deg] transition-[bottom] duration-300" style={{ bottom: `${4 + (score / GOAL) * 72}%` }}><Rocket size={68} /></span>
      </div>
      <div className="relative grid content-center gap-6 p-4 sm:p-8">
        <div className="flex flex-wrap justify-between gap-2 text-lg font-extrabold"><span role="timer">Vaxt: {left} san</span><span>Xal: {score} / {GOAL}</span></div>
        <p className="text-center font-display text-5xl font-semibold sm:text-6xl" data-sum={sum.q}>{sum.q}</p>
        <div className="grid grid-cols-2 gap-3">
          {sum.options.map((v) => {
            const look = picked === null ? "bg-white text-ink hover:bg-[#fde9b0]" : v === sum.a ? "bg-fresh-deep text-white ring-4 ring-white" : v === picked ? "bg-bubble-deep text-white" : "bg-white/50 text-ink";
            return <button key={v} type="button" onClick={() => pick(v)} className={`min-h-16 rounded-button font-display text-3xl font-semibold transition ${look}`}>{v}</button>;
          })}
        </div>
      </div>
    </div>
  );
}
