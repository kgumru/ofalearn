import { useState } from "react";
import { Star } from "@/components/brand/Star";
import { useLater } from "@/hooks/useLater";
import { newSeed, rng } from "@/utils/questions";

const DECKS: [string, string][][] = [
  [["6 · 7", "42"], ["8 · 7", "56"], ["9 · 6", "54"], ["8 · 8", "64"], ["7 · 7", "49"], ["9 · 8", "72"], ["6 · 6", "36"], ["9 · 9", "81"]],
  [["🍎", "apple"], ["👕", "shirt"], ["🐦", "bird"], ["📕", "book"], ["🏠", "house"], ["🌳", "tree"], ["⭐", "star"], ["🎩", "hat"]],
  [["yaxşı", "pis"], ["isti", "soyuq"], ["böyük", "kiçik"], ["gecə", "gündüz"], ["uzun", "qısa"], ["açıq", "bağlı"], ["köhnə", "təzə"], ["ağır", "yüngül"]],
];
const PAIRS = 6;

export function MemoryCards({ finish }: { finish: (score: number) => void }) {
  const [cards] = useState(() => {
    const r = rng(newSeed());
    return r.shuffle(r.shuffle(DECKS[r.int(0, DECKS.length - 1)]).slice(0, PAIRS).flatMap(([a, b], pair) => [{ pair, text: a }, { pair, text: b }]));
  });
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const later = useLater();
  const flip = (k: number) => {
    if (open.length === 2 || open.includes(k) || found.includes(cards[k].pair)) return;
    const now = [...open, k];
    setOpen(now);
    if (now.length < 2) return;
    const m = moves + 1;
    setMoves(m);
    if (cards[now[0]].pair === cards[now[1]].pair) {
      const f = [...found, cards[k].pair];
      setFound(f); setOpen([]);
      if (f.length === PAIRS) later(() => finish(Math.max(6, 20 - Math.max(0, m - 9))), 800);
    } else later(() => setOpen([]), 1200);
  };
  return (
    <div className="grid gap-4 rounded-card bg-panel p-4 sm:p-6">
      <div className="flex justify-between text-lg font-extrabold"><span>Gediş: {moves}</span><span>Tapıldı: {found.length} / {PAIRS}</span></div>
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-4">
        {cards.map((c, k) => {
          const got = found.includes(c.pair), up = got || open.includes(k);
          return (
            <button key={k} type="button" data-pair={c.pair} onClick={() => flip(k)} aria-label={up ? c.text : `Bağlı kart ${k + 1}`} className={`grid h-24 place-items-center rounded-3xl font-display font-semibold transition sm:h-30 ${c.text.length > 6 ? "text-lg sm:text-2xl" : "text-2xl sm:text-3xl"} ${got ? "border-4 border-fresh bg-fresh/15 text-fresh-deep" : up ? "border-4 border-royal bg-white" : "bg-linear-to-br from-violet to-royal shadow-[0_5px_0_var(--color-royal-deep)] hover:brightness-110"}`}>
              {up ? c.text : <Star size={40} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
