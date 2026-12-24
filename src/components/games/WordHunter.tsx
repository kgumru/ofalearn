import { useState } from "react";
import castle from "@/assets/scenes/castle.jpg";
import { Button } from "@/components/ui/Button";
import { useLater } from "@/hooks/useLater";
import { newSeed, rng, scramble } from "@/utils/questions";

const WORDS: [string, string][] = [
  ["MƏKTƏB", "Orada dərs oxuyuruq"], ["QƏLƏM", "Onunla yazırıq"], ["KƏPƏNƏK", "Rəngli qanadlı həşərat"], ["BAYRAQ", "Üçrəngli dövlət rəmzi"],
  ["MEŞƏ", "Çoxlu ağac olan yer"], ["GÜZGÜ", "Ona baxanda özünü görürsən"], ["TƏYYARƏ", "Göydə uçan nəqliyyat"], ["PAYIZ", "Yarpaqların saraldığı fəsil"],
  ["KİTAB", "Onu vərəqləyib oxuyuruq"], ["ULDUZ", "Gecə səmada parlayır"], ["DOVŞAN", "Uzunqulaq, kök sevən heyvan"], ["BULUD", "Yağış ondan yağır"],
  ["ÇÖRƏK", "Undan bişirilir"], ["XƏRİTƏ", "Ölkələri və şəhərləri göstərir"], ["QATAR", "Relslərlə hərəkət edir"],
];
const ROUND = 5;

export function WordHunter({ finish }: { finish: (score: number) => void }) {
  const [words] = useState(() => { const r = rng(newSeed()); return r.shuffle(WORDS).slice(0, ROUND).map(([word, hint]) => ({ word, hint, letters: scramble(r, [...word]) })); });
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [slips, setSlips] = useState(0);
  const [mark, setMark] = useState<"ok" | "no" | null>(null);
  const later = useLater();
  const { word, hint, letters } = words[n];
  const tap = (i: number) => {
    const p = [...picked, i];
    setPicked(p);
    if (p.length < letters.length) return;
    if (p.map((x) => letters[x]).join("") === word) {
      setMark("ok");
      later(() => {
        if (n === ROUND - 1) { finish(Math.max(5, 20 - slips * 2)); return; }
        setN(n + 1); setPicked([]); setMark(null);
      }, 1000);
    } else {
      setMark("no"); setSlips(slips + 1);
      later(() => { setPicked([]); setMark(null); }, 1000);
    }
  };
  const built = n + (mark === "ok" ? 1 : 0);
  return (
    <div className="grid overflow-hidden rounded-card bg-white shadow-soft md:grid-cols-[0.8fr_1.2fr]">
      <div className="relative h-44 md:h-auto" role="img" aria-label={`Qəsrin ${built} mərtəbəsi hazırdır`}>
        <img src={castle} alt="" className="absolute inset-0 size-full object-cover grayscale" />
        <img src={castle} alt="" className="absolute inset-0 size-full object-cover transition-[clip-path] duration-700" style={{ clipPath: `inset(${100 - built * 20}% 0 0 0)` }} />
      </div>
      <div className="grid content-start gap-5 p-4 sm:p-7">
        <p className="font-extrabold text-soft">Söz {n + 1} / {ROUND}</p>
        <p className="font-display text-2xl font-medium" data-hint={word}>{hint}</p>
        <div className="flex flex-wrap gap-1.5" aria-live="polite">
          <span className="sr-only">{mark === "ok" ? "Düzdür!" : mark === "no" ? "Alınmadı, bir də cəhd et" : ""}</span>
          {letters.map((_, i) => <span key={i} className={`grid h-13 w-10 place-items-center rounded-xl border-3 font-display text-2xl font-semibold ${mark === "ok" ? "border-fresh bg-fresh/15 text-fresh-deep" : mark === "no" ? "border-bubble bg-bubble/10 text-bubble-deep" : "border-line bg-panel"}`}>{picked[i] === undefined ? "" : letters[picked[i]]}</span>)}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Hərflər">
          {letters.map((l, i) => <button key={i} type="button" disabled={picked.includes(i) || mark !== null} onClick={() => tap(i)} className="size-13 rounded-2xl bg-linear-to-b from-violet to-royal font-display text-2xl font-semibold text-white shadow-[0_4px_0_var(--color-royal-deep)] disabled:opacity-25">{l}</button>)}
        </div>
        <Button look="outline" className="justify-self-start" disabled={!picked.length || mark !== null} onClick={() => setPicked(picked.slice(0, -1))}>Son hərfi sil</Button>
      </div>
    </div>
  );
}
