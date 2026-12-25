import type { ReactNode } from "react";
import { artLabel, drawArt } from "@/components/lesson/ArtDrawings";
import { mathArt } from "@/components/lesson/MathDrawings";
import { logicArt } from "@/components/lesson/LogicDrawings";

// Pictures for things that have no clear emoji (Windows shows flags as letters). Content writes them in braces, for example {chin}.
const PALE = "#ddd2f7", LINE = "#8b74cf", HOT = "#ff7a1a", INK = "#2e1065";

const DAYS: Record<string, string> = { mon: "B.e.", tue: "Ç.a.", wed: "Ç.", thu: "C.a.", fri: "C.", sat: "Ş.", sun: "B." };
const BODY = ["head", "tummy", "arms", "hands", "legs", "feet"];
const FACE = ["eyes", "hair", "eyebrows", "ears", "teeth", "chin"];
const LABELS: Record<string, string> = {
  mon: "bazar ertəsi", tue: "çərşənbə axşamı", wed: "çərşənbə", thu: "cümə axşamı", fri: "cümə", sat: "şənbə", sun: "bazar",
  head: "baş", tummy: "qarın", arms: "qollar", hands: "əllər", legs: "qıçlar", feet: "ayaqlar",
  eyes: "gözlər", hair: "saç", eyebrows: "qaşlar", ears: "qulaqlar", teeth: "dişlər", chin: "çənə",
  fat: "kök pişik", thin: "arıq pişik", big: "böyük top", small: "kiçik top", hot: "çox isti", warm: "ilıq", cold: "soyuq", open: "açıq qapı", close: "bağlı qapı", flag: "Azərbaycan bayrağı",
};

const day = (text: string) => (
  <><rect x="8" y="14" width="84" height="78" rx="14" fill="#fff" stroke={LINE} strokeWidth="5" /><path d="M8 38V28a14 14 0 0 1 14-14h56a14 14 0 0 1 14 14v10Z" fill={HOT} /><path d="M30 6v16M70 6v16" stroke={INK} strokeWidth="6" strokeLinecap="round" /><text x="50" y="76" textAnchor="middle" fontSize="32" fontWeight="800" fill={INK}>{text}</text></>
);

function body(on: string) {
  const f = (p: string) => (p === on ? HOT : PALE);
  return (
    <g strokeLinecap="round">
      <path d="M41 66 38 87M59 66l3 21" stroke={f("legs")} strokeWidth="10" /><path d="M36 38 21 55M64 38l15 17" stroke={f("arms")} strokeWidth="8" />
      <circle cx="18" cy="59" r="6" fill={f("hands")} /><circle cx="82" cy="59" r="6" fill={f("hands")} />
      <ellipse cx="34" cy="93" rx="10" ry="5.5" fill={f("feet")} /><ellipse cx="66" cy="93" rx="10" ry="5.5" fill={f("feet")} />
      <rect x="34" y="32" width="32" height="38" rx="12" fill={PALE} stroke="#fff" strokeWidth="2" />{on === "tummy" && <ellipse cx="50" cy="56" rx="13" ry="11" fill={HOT} />}
      <circle cx="50" cy="17" r="15" fill={f("head")} /><circle cx="45" cy="16" r="2" fill={INK} /><circle cx="55" cy="16" r="2" fill={INK} /><path d="M45 22q5 4 10 0" fill="none" stroke={INK} strokeWidth="2" />
    </g>
  );
}

function face(on: string) {
  const f = (p: string, rest: string) => (p === on ? HOT : rest);
  return (
    <g strokeLinecap="round">
      <path d="M14 54C8 14 32 4 50 4s42 10 36 50Z" fill={f("hair", "#b9a5ec")} />
      <circle cx="15" cy="54" r="9" fill={f("ears", PALE)} /><circle cx="85" cy="54" r="9" fill={f("ears", PALE)} />
      <path d="M18 44c0-16 14-22 32-22s32 6 32 22v12c0 24-16 40-32 40S18 80 18 56Z" fill="#efe8fd" />
      {on === "chin" && <path d="M33 86c8-6 26-6 34 0-5 7-11 10-17 10s-12-3-17-10Z" fill={HOT} />}
      <path d="M28 37q8-6 15 0M57 37q7-6 15 0" fill="none" stroke={f("eyebrows", LINE)} strokeWidth={on === "eyebrows" ? 6 : 3} />
      {[36, 64].map((x) => <g key={x}><circle cx={x} cy="49" r={on === "eyes" ? 8 : 5} fill={f("eyes", LINE)} /><circle cx={x} cy="49" r="3" fill={INK} /></g>)}
      <path d="M50 54v8" stroke={LINE} strokeWidth="3" />
      {on === "teeth" ? <><path d="M32 67h36c0 12-8 18-18 18s-18-6-18-18Z" fill={INK} /><path d="M35 67h30v8H35Z" fill="#fff" stroke={HOT} strokeWidth="3" /><path d="M42.500 67v8M50 67v8M57.500 67v8" stroke={HOT} strokeWidth="2" /></> : <path d="M39 71q11 8 22 0" fill="none" stroke={LINE} strokeWidth="3" />}
    </g>
  );
}

const cat = (w: number) => (
  <><path d={`M${50 + w - 4} 80q18 0 14-24`} fill="none" stroke={HOT} strokeWidth="6" strokeLinecap="round" /><ellipse cx="50" cy="67" rx={w} ry="26" fill={HOT} /><path d="M34 30V10l12 9h8l12-9v20Z" fill={HOT} /><circle cx="50" cy="29" r="17" fill={HOT} /><circle cx="44" cy="27" r="2.500" fill={INK} /><circle cx="56" cy="27" r="2.500" fill={INK} /><path d="M46 35q4 4 8 0" fill="none" stroke={INK} strokeWidth="2.500" strokeLinecap="round" /></>
);

/** One ball is orange, the other shows what it is compared with */
const balls = (big: boolean) => <><circle cx="38" cy="54" r="32" fill={big ? HOT : PALE} /><circle cx="84" cy="76" r="10" fill={big ? PALE : HOT} /></>;

const door = (open: boolean) => (
  <><rect x="22" y="8" width="56" height="84" rx="4" fill={open ? INK : HOT} stroke={LINE} strokeWidth="6" />{open ? <><path d="M25 11 58 24v74L25 89Z" fill={HOT} /><circle cx="51" cy="60" r="4" fill={INK} /></> : <circle cx="67" cy="52" r="4" fill={INK} />}<path d="M8 92h14M78 92h14" stroke={LINE} strokeWidth="6" strokeLinecap="round" /></>
);

function heat(level: number, color: string, face: ReactNode) {
  return <><rect x="14" y="6" width="22" height="66" rx="11" fill="#fff" stroke={LINE} strokeWidth="4" /><circle cx="25" cy="78" r="16" fill={color} stroke={LINE} strokeWidth="4" /><rect x="20" y={72 - level} width="10" height={level + 6} rx="5" fill={color} /><circle cx="70" cy="50" r="24" fill={color} opacity=".35" /><circle cx="62" cy="45" r="3" fill={INK} /><circle cx="78" cy="45" r="3" fill={INK} /><g fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round">{face}</g></>;
}

/** Flag of Azerbaijan: blue, red and green with a crescent and an eight-pointed star */
const STAR = Array.from({ length: 16 }, (_, i) => { const r = i % 2 ? 3 : 6, a = (i * Math.PI) / 8; return `${(61 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`; }).join(" ");
const flag = <><rect x="3" y="26" width="94" height="16" fill="#00b5e2" /><rect x="3" y="42" width="94" height="16" fill="#ef3340" /><rect x="3" y="58" width="94" height="16" fill="#509e2f" /><circle cx="48" cy="50" r="7.500" fill="#fff" /><circle cx="50.500" cy="50" r="6.200" fill="#ef3340" /><polygon points={STAR} fill="#fff" /></>;

function draw(name: string): ReactNode {
  if (DAYS[name]) return day(DAYS[name]);
  if (BODY.includes(name)) return body(name);
  if (FACE.includes(name)) return face(name);
  switch (name) {
    case "fat": return cat(38);
    case "thin": return cat(12);
    case "big": case "small": return balls(name === "big");
    case "hot": return heat(56, "#ef4444", <><path d="M62 60q8-7 16 0" /><path d="M92 28v10" stroke="#3b82f6" strokeWidth="6" /></>);
    case "warm": return heat(34, "#fbbf24", <path d="M61 56q9 9 18 0" />);
    case "cold": return heat(8, "#60a5fa", <path d="m60 60 4-4 4 4 4-4 4 4 4-4" />);
    case "flag": return flag;
    case "open": case "close": return door(name === "open");
    default: return drawArt(name);
  }
}

/** Keeps the two numbers of a product or a quotient on one line */
export const keepSums = (s: string) => s.replace(/(?<=[\d)▢?]) ([·:]) (?=[\d(a-z?▢])/g, "\u00a0$1\u00a0");

/** Text of a card or a task, with {names} replaced by drawings. A new line starts a new row. */
export function Pictures({ text }: { text: string }) {
  if (!/[{\n]/.test(text)) return <>{keepSums(text)}</>;
  return <>{text.split("\n").map((row, i, rows) => (
    <span key={i} className={rows.length > 1 ? `block ${isPicture(row) ? "text-[1.8em] leading-tight" : ""}` : undefined}>{row.split(/(\{\w+\})/).map((part, k) => {
      const name = /^\{(\w+)\}$/.exec(part)?.[1];
      const math = name ? mathArt(name) ?? logicArt(name) : undefined;
      if (math) return <svg key={k} role="img" aria-label={math.label} viewBox={`0 0 ${math.w} ${math.h}`} style={{ width: `${math.em}em` }} className="mx-1 inline-block h-auto max-w-[calc(100%-.5rem)] align-middle">{math.art}</svg>;
      return name ? <svg key={k} role="img" aria-label={LABELS[name] ?? artLabel(name)} viewBox="0 0 100 100" className="inline-block size-[1.7em] align-middle">{draw(name)}</svg> : keepSums(part);
    })}</span>
  ))}</>;
}

/** True when the text is only a picture, so it can be shown larger */
export const isPicture = (s: string) => /^\{\w+\}$/.test(s) || !/[\p{L}\d]/u.test(s);
