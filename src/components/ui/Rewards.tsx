import { motion } from "framer-motion";
import { Star } from "@/components/brand/Star";
import type { BadgeIcon, Gain } from "@/utils/rewards";
import { Icon } from "./Icon";

export const Rating = ({ value, size = 24 }: { value: number; size?: number }) => (
  <span className="inline-flex shrink-0" role="img" aria-label={`3 ulduzdan ${value}`}>{[1, 2, 3].map((i) => <Star key={i} size={size} off={i > value} />)}</span>
);

export const BadgeMedal = ({ icon, off = false, size = 76 }: { icon: BadgeIcon; off?: boolean; size?: number }) => (
  <span className={`grid shrink-0 place-items-center rounded-full border-4 ${off ? "border-line bg-panel text-[#a99bc9]" : "border-[#f59e0b] bg-linear-to-br from-[#ffe08a] to-sunny text-royal-deep"}`} style={{ width: size, height: size }} aria-hidden="true"><Icon name={icon} size={size * 0.5} /></span>
);

/** What a finished activity brought: stars, new level, new places and badges */
export function GainPanel({ gain }: { gain: Gain }) {
  return (
    <div className="grid justify-items-center gap-3" role="status">
      {gain.stars > 0 && <motion.p initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5 }} className="flex items-center gap-2 rounded-full bg-sunny/30 py-2 pl-4 pr-6 font-display text-2xl font-semibold"><Star size={40} face />+{gain.stars} ulduz</motion.p>}
      {gain.missions && <p className="font-bold text-fresh-deep">Bugünkü bütün tapşırıqları bitirdin! Hədiyyə ulduzlar da buradadır.</p>}
      {gain.level && <p className="rounded-full bg-royal px-5 py-2 font-extrabold text-white">Yeni səviyyə: {gain.level}</p>}
      {gain.places.map((p) => <p key={p} className="font-bold text-sky-deep">Yeni diyar açıldı: {p}</p>)}
      {gain.badges.length > 0 && <ul className="flex flex-wrap justify-center gap-5">{gain.badges.map((b) => <li key={b.id} className="grid justify-items-center gap-1 text-sm font-extrabold"><BadgeMedal icon={b.icon} /><span className="sr-only">Yeni nişan: </span>{b.name}</li>)}</ul>}
    </div>
  );
}
