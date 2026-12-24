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

// The folded paper is one twelfth of a hexagon. A point is its distance from the centre and its place between the two folds, from 0 to 1.
const place = ([r, t]: readonly [number, number]) => { const a = ((t * 30 - 90) * Math.PI) / 180; return `${(r * Math.cos(a)).toFixed(2)},${(r * Math.sin(a)).toFixed(2)}`; };
const shape = (...points: [number, number][]) => points.map(place).join(" ");
const PAPER = shape([0, 0], [46, 0], [39.8, 1]);
const CUTS = [
  shape([47, 0], [43, 0.4], [38, 0]), shape([38, 1], [33, 0.35], [30, 1]), shape([31, 0], [26, 0.6], [22, 0]),
  shape([24, 1], [20, 0.35], [17, 1]), shape([17, 0], [13, 0.65], [10, 0]), shape([0, 0], [8, 0], [5, 1]),
];
const SPOT: [number, number][] = [[49, 0.22], [35, 1.13], [26, -0.17], [20.5, 1.22], [13.5, -0.32], [5, 1.9]];

/** Cut the folded paper, then open it and see the snowflake */
export function SnowCutter() {
  const [cuts, setCuts] = useState<number[]>([]);
  const [open, setOpen] = useState(false);
  const snip = (i: number) => { setOpen(false); setCuts((x) => (x.includes(i) ? x.filter((k) => k !== i) : [...x, i])); };
  const folded = <><polygon points={PAPER} fill="#fff" stroke="#fff" strokeWidth=".3" />{cuts.map((i) => <polygon key={i} points={CUTS[i]} fill="#2b4fa8" stroke="#2b4fa8" strokeWidth=".6" />)}</>;
  return (
    <div role="group" aria-label="Qar dənəciyi kəsirik" className="grid justify-items-center gap-4 rounded-3xl bg-panel p-3 sm:p-4">
      <svg role="img" aria-label={open ? "Açılmış qar dənəciyi" : `Qatlanmış kağız, ${cuts.length} kəsik`} viewBox={open ? "-50 -50 100 100" : "-14 -51 50 53"} className="w-full max-w-[300px] rounded-2xl" style={{ background: "#2b4fa8" }}>
        {open ? [0, 60, 120, 180, 240, 300].map((d) => <g key={d} transform={`rotate(${d})`}>{folded}<g transform="scale(-1 1)">{folded}</g></g>) : <>
          {folded}
          {CUTS.map((c, i) => <g key={i} onClick={() => snip(i)} className="cursor-pointer">
            <polygon points={c} fill="transparent" stroke="#f97316" strokeWidth=".6" strokeDasharray="1.500 1" />
            <text x={place(SPOT[i]).split(",")[0]} y={place(SPOT[i]).split(",")[1]} dy="1.200" textAnchor="middle" fontSize="3.600" fontWeight="800" fill="#ffd27a">{i + 1}</text>
          </g>)}
        </>}
      </svg>
      <div className="flex flex-wrap justify-center gap-2">
        {CUTS.map((_, i) => <button key={i} type="button" aria-label={`${i + 1}-ci kəsik`} aria-pressed={cuts.includes(i)} onClick={() => snip(i)} className={`size-11 rounded-full border-3 font-display text-lg font-semibold ${cuts.includes(i) ? "border-violet bg-violet text-white" : "border-line bg-white text-royal"}`}>{i + 1}</button>)}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button onClick={() => setOpen(!open)}>{open ? "Yenə qatla" : "Kağızı aç!"}</Button>
        <Button look="outline" onClick={() => { setCuts([]); setOpen(false); }}>Yeni kağız</Button>
      </div>
    </div>
  );
}
