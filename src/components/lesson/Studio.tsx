import { useState } from "react";
import { Button } from "@/components/ui/Button";

const PAINTS = [["sarı", "#facc15"], ["qırmızı", "#dc2626"], ["göy", "#2563eb"], ["ağ", "#ffffff"], ["qara", "#1f1b2e"]] as const;
const MIXED: Record<string, [name: string, color: string]> = {
  "0+1": ["narıncı", "#f97316"], "0+2": ["yaşıl", "#22a34a"], "1+2": ["bənövşəyi", "#7c3aed"],
  "0+3": ["açıq sarı", "#fdeb9a"], "1+3": ["çəhrayı", "#f59bb0"], "2+3": ["mavi", "#8fb8f8"],
  "0+4": ["zeytuni", "#85761b"], "1+4": ["tünd qırmızı", "#7f1d1d"], "2+4": ["tünd göy", "#1e2a5a"], "3+4": ["boz", "#8e8b98"],
};

/** Two paints make a new one */
export function PaintMixer() {
  const [on, setOn] = useState<number[]>([0]);
  const tap = (i: number) => setOn((x) => (x.includes(i) ? x.filter((k) => k !== i) : [...x, i].slice(-2)));
  const mix = on.length === 2 ? MIXED[[...on].sort().join("+")] : on.length === 1 ? PAINTS[on[0]] : null;
  return (
    <div role="group" aria-label="Boya qarışdıran" className="grid min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-4 rounded-3xl bg-panel p-3 sm:p-4">
      <div className="flex w-full max-w-[420px] justify-between gap-1">
        {PAINTS.map(([name, color], i) => (
          <button key={name} type="button" aria-pressed={on.includes(i)} onClick={() => tap(i)} className={`grid min-w-0 flex-1 justify-items-center gap-1 rounded-2xl border-3 bg-white py-2 text-xs font-bold sm:text-sm ${on.includes(i) ? "border-royal" : "border-line"}`}>
            <span aria-hidden className="size-10 rounded-full border-2 border-line" style={{ background: color }} />{name}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="flex items-center gap-3 font-display text-2xl font-semibold text-royal">
        <span aria-hidden className="size-16 rounded-full border-3 border-line" style={{ background: mix?.[1] ?? "transparent" }} />{mix?.[0] ?? "İki boya seç"}
      </div>
    </div>
  );
}

const YARN = [["qırmızı", "#9f1239"], ["göy", "#1e3a8a"], ["sarı", "#f5b81f"], ["yaşıl", "#1f7a43"], ["ağ", "#fdf6e3"]] as const;
const SIZE = 8;

/** A small carpet: every knot is repeated on the other three sides */
export function CarpetBoard() {
  const [yarn, setYarn] = useState(0);
  const [knots, setKnots] = useState<Record<number, number>>({});
  const tie = (x: number, y: number) => {
    const mx = SIZE - 1 - x, my = SIZE - 1 - y;
    setKnots((k) => ({ ...k, ...Object.fromEntries([[x, y], [mx, y], [x, my], [mx, my]].map(([a, b]) => [b * SIZE + a, yarn])) }));
  };
  return (
    <div role="group" aria-label="Xalça lövhəsi" className="grid justify-items-center gap-4 rounded-3xl bg-panel p-3 sm:p-4">
      <div className="grid w-full max-w-[340px] grid-cols-8 overflow-hidden rounded-lg border-4 border-royal bg-white">
        {Array.from({ length: SIZE * SIZE }, (_, i) => (
          <button key={i} type="button" aria-label={`${Math.floor(i / SIZE) + 1}-ci sıra, ${(i % SIZE) + 1}-ci ilmə${knots[i] === undefined ? "" : `, ${YARN[knots[i]][0]}`}`} onClick={() => tie(i % SIZE, Math.floor(i / SIZE))}
            className="aspect-square touch-manipulation border border-line/60" style={{ background: knots[i] === undefined ? undefined : YARN[knots[i]][1] }} />
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {YARN.map(([name, color], i) => <button key={name} type="button" aria-label={`${name} ip`} aria-pressed={yarn === i} onClick={() => setYarn(i)} className={`size-11 rounded-full border-4 ${yarn === i ? "scale-110 border-violet" : "border-line"}`} style={{ background: color }} />)}
        <Button look="outline" onClick={() => setKnots({})}>Təmizlə</Button>
      </div>
    </div>
  );
}
