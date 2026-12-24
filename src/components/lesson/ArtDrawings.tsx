import type { ReactNode } from "react";
import { CRAFT_DRAW } from "@/components/lesson/CraftDrawings";

// Drawings for the art lessons. Content writes them in braces like the ones in WordArt, for example {wheel}.
const INK = "#2e1065";
type Scene = [sky: string, sun: string, far: string, near: string, water: string];

const scene = ([sky, sun, far, near, water]: Scene) => (
  <><rect x="2" y="12" width="96" height="76" rx="8" fill={sky} /><circle cx="70" cy="32" r="10" fill={sun} /><path d="M2 62 26 34l20 24 14-14 38 26v2H2Z" fill={far} /><path d="M2 66q30-10 96 0v14a8 8 0 0 1-8 8H10a8 8 0 0 1-8-8Z" fill={near} /><path d="M12 80q9-5 18 0t18 0 18 0 18 0" fill="none" stroke={water} strokeWidth="4" strokeLinecap="round" /></>
);
const SCENES: Record<string, Scene> = {
  warm_scene: ["#ffd27a", "#ef4444", "#e8742c", "#b93a16", "#ffe08a"],
  cold_scene: ["#cfe6ff", "#f4f9ff", "#6d8fd6", "#2f4fa8", "#a9d2ff"],
  happy_scene: ["#8fd8ff", "#ffd21f", "#69c35a", "#3f9b3c", "#ffe75c"],
  storm_scene: ["#4b5168", "#6f7690", "#30344a", "#1d2030", "#7d86a3"],
};

const WHEEL = ["#facc15", "#22a34a", "#2563eb", "#7c3aed", "#dc2626", "#f97316"]; // opposite colours stand face to face
const wheel = WHEEL.map((c, i) => {
  const at = (k: number) => { const a = ((k * 60 - 120) * Math.PI) / 180; return `${(50 + 44 * Math.cos(a)).toFixed(1)} ${(50 + 44 * Math.sin(a)).toFixed(1)}`; };
  return <path key={c} d={`M50 50 ${at(i)}A44 44 0 0 1 ${at(i + 1)}Z`} fill={c} stroke="#fff" strokeWidth="2" />;
});

/** The same apple placed well or badly on the paper */
const paper = (x: number, y: number, s: number, id: string) => (
  <><clipPath id={id}><rect x="8" y="8" width="84" height="84" rx="4" /></clipPath><rect x="8" y="8" width="84" height="84" rx="4" fill="#fff" stroke="#8b74cf" strokeWidth="4" /><g clipPath={`url(#${id})`}><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0-12c-16-9-26 2-24 15 2 14 12 23 24 17 12 6 22-3 24-17 2-13-8-24-24-15Z" fill="#e11d48" /><path d="M0-12q0-9 5-13" stroke="#7c4a1e" strokeWidth="4" fill="none" /><ellipse cx="11" cy="-20" rx="8" ry="4" fill="#22a34a" /></g></g></>
);
const pine = (x: number, y: number, s: number, c: string) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-4" y="-10" width="8" height="12" fill="#8a5a33" /><path d="M0-62 20-8h-40Z" fill={c} /></g>;
const pencil = { stroke: INK, strokeWidth: 3, strokeLinecap: "round" as const, fill: "none" };

const DRAW: Record<string, [label: string, art: ReactNode]> = {
  ...CRAFT_DRAW,
  wheel: ["rəng dairəsi", wheel],
  warm_scene: ["isti rəngli mənzərə", scene(SCENES.warm_scene)],
  cold_scene: ["soyuq rəngli mənzərə", scene(SCENES.cold_scene)],
  happy_scene: ["günəşli, şən mənzərə", scene(SCENES.happy_scene)],
  storm_scene: ["tünd, tutqun mənzərə", scene(SCENES.storm_scene)],
  place_good: ["alma vərəqin ortasındadır", paper(50, 54, 1.15, "pg")],
  place_small: ["çox kiçik alma yuxarıdadır", paper(34, 30, 0.35, "ps")],
  place_big: ["alma vərəqə sığmır", paper(50, 56, 2.6, "pb")],
  place_side: ["alma küncə sürüşüb", paper(82, 82, 1.1, "pc")],
  near_far: ["yaxındakı ağac böyük, uzaqdakılar kiçikdir", <><rect x="2" y="10" width="96" height="80" rx="8" fill="#d6ecff" /><path d="M2 50h96v32a8 8 0 0 1-8 8H10a8 8 0 0 1-8-8Z" fill="#a7d98a" /><path d="M34 90 56 50h4l22 40Z" fill="#e6dcc6" />{pine(82, 54, 0.22, "#86b79a")}{pine(70, 60, 0.38, "#5fa277")}{pine(22, 84, 1.05, "#1f7a43")}</>],
  line: ["xətlə çəkilmiş ev", <path d="M20 88V46L50 18l30 28v42ZM42 88V64h16v24M12 52 50 16l38 36" {...pencil} />],
  hatch: ["ştrixlər", <g {...pencil}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${16 + i * 10} 46 ${28 + i * 10} 14`} />)}{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={`x${i}`} d={`M${16 + i * 10} 88 ${28 + i * 10} 56M${16 + i * 10} 56l12 32`} />)}</g>],
  tone: ["açıqdan tündə ton", ["#e9e7ee", "#c3bfce", "#938da6", "#5d5673", "#282140"].map((c, i) => <rect key={c} x={5 + i * 18} y="26" width="18" height="48" fill={c} />)],
  carpet: ["xalça", <><rect x="14" y="8" width="72" height="84" fill="#9f1239" /><path d="M14 4v4M26 4v4M38 4v4M50 4v4M62 4v4M74 4v4M86 4v4M14 92v4M26 92v4M38 92v4M50 92v4M62 92v4M74 92v4M86 92v4" stroke="#f5e6c8" strokeWidth="3" /><rect x="20" y="14" width="60" height="72" fill="none" stroke="#f5c542" strokeWidth="4" strokeDasharray="6 4" /><path d="M50 22 70 50 50 78 30 50Z" fill="#1e3a8a" stroke="#f5e6c8" strokeWidth="3" /><path d="M50 36 60 50 50 64 40 50Z" fill="#f5c542" />{[[29, 23], [71, 23], [29, 77], [71, 77]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y - 6}l5 6-5 6-5-6Z`} fill="#f5e6c8" />)}</>],
  loom: ["hana", <><path d="M14 8v86M86 8v86M8 14h84M8 86h84" stroke="#8a5a33" strokeWidth="7" strokeLinecap="round" />{[24, 32, 40, 48, 56, 64, 72].map((x) => <path key={x} d={`M${x + 2} 18v64`} stroke="#d9c9a5" strokeWidth="2.500" />)}<rect x="22" y="58" width="56" height="25" fill="#9f1239" /><path d="M22 70l7-8 7 8 7-8 7 8 7-8 7 8 7-8 7 8" fill="none" stroke="#f5c542" strokeWidth="3" /></>],
  jug: ["mis səhəng", <><path d="M42 12h16l-3 16c18 8 24 22 20 38-2 12-10 20-14 24H39c-4-4-12-12-14-24-4-16 2-30 20-38Z" fill="#c8692b" /><path d="M58 18c22 0 26 22 14 34" fill="none" stroke="#a34f1c" strokeWidth="6" /><path d="M27 58h46M29 68h42" stroke="#f3b27a" strokeWidth="3" strokeDasharray="6 4" /></>],
  still: ["səhəng, nar və alma", <><rect x="2" y="68" width="96" height="22" rx="5" fill="#cdb7f0" /><g transform="translate(6 8) scale(.68)"><path d="M42 12h16l-3 16c18 8 24 22 20 38-2 12-10 20-14 24H39c-4-4-12-12-14-24-4-16 2-30 20-38Z" fill="#c8692b" /><path d="M58 18c22 0 26 22 14 34" fill="none" stroke="#a34f1c" strokeWidth="6" /></g><circle cx="66" cy="64" r="13" fill="#be123c" /><path d="m61 53 2-7 3 4 3-4 2 7Z" fill="#be123c" /><circle cx="85" cy="70" r="9" fill="#84cc16" /></>],
  tower: ["Qız qalası", <><path d="M26 90V26c0-14 40-14 40 0v64Z" fill="#d1a565" /><path d="M66 40h14v50H66Z" fill="#b98a4a" /><path d="M27 34h38M27 42h38M27 50h38M27 58h38M27 66h38M27 74h38" stroke="#a87b3e" strokeWidth="3" /><rect x="43" y="26" width="6" height="10" fill={INK} /><path d="M8 90h84" stroke="#8b74cf" strokeWidth="5" strokeLinecap="round" /></>],
  lantern: ["küçə fənəri", <><circle cx="50" cy="30" r="26" fill="#ffe27a" opacity=".55" /><path d="M36 20h28l-5 28H41Z" fill="#fff3bf" stroke={INK} strokeWidth="4" /><path d="M32 20 50 6l18 14Z" fill={INK} /><path d="M50 48v42M38 92h24M42 58q8 8 16 0" stroke={INK} strokeWidth="5" strokeLinecap="round" fill="none" /></>],
  statue: ["pyedestal üzərində heykəl", <><g fill="#a8a3b8"><circle cx="50" cy="16" r="9" /><path d="M38 28h24l5 34H33Z" /></g><path d="M62 32 76 22" stroke="#a8a3b8" strokeWidth="6" strokeLinecap="round" /><path d="M28 62h44v6H28ZM32 68h36v20H32ZM24 88h52v6H24Z" fill="#f97316" /></>],
  puppet: ["ipli kukla", <><path d="M22 8h56M30 8v44M70 8v44M50 8v14" stroke="#8a5a33" strokeWidth="3" /><circle cx="50" cy="30" r="10" fill="#fcd9b6" /><path d="M40 27q10-14 20 0" fill="#7c3aed" /><path d="M42 42h16l6 26H36Z" fill="#f97316" /><path d="M42 46 30 54M58 46l12 8M44 68v20M56 68v20" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" /></>],
  shapes: ["üçbucaq, kvadrat və dairələrdən yük maşını", <><rect x="8" y="32" width="50" height="36" fill="#7c3aed" /><rect x="60" y="44" width="30" height="24" fill="#f97316" /><path d="M60 44h14l-14-14Z" fill="#facc15" /><circle cx="26" cy="74" r="10" fill={INK} /><circle cx="74" cy="74" r="10" fill={INK} /></>],
  park: ["ağaclar, fəvvarə və cığır", <><rect x="2" y="14" width="96" height="74" rx="8" fill="#bfe8a4" /><path d="M42 88q2-20 8-26 6 6 8 26Z" fill="#ecd9a8" /><ellipse cx="50" cy="56" rx="17" ry="7" fill="#60a5fa" /><path d="M50 54V36M50 38q-9 0-10 12M50 38q9 0 10 12" fill="none" stroke="#3b82f6" strokeWidth="3" /><path d="M18 74v8M82 74v8" stroke="#8a5a33" strokeWidth="5" /><circle cx="18" cy="60" r="14" fill="#2f9e44" /><path d="M82 40 96 76H68Z" fill="#1f7a43" /></>],
};
/** Shapes in one dark colour, without any details */
const SHADOWS: Record<string, ReactNode> = {
  sil_cat: <><path d="M36 34 34 12l12 9q6-2 12 0l12-9-2 22q0 12-8 16 14 12 12 40H30q-2-28 12-40-6-4-6-16Z" /><path d="M70 88q20-2 16-22-2-10-10-8" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" /></>,
  sil_fish: <path d="M6 50q22-28 52-20l8-12 4 18q6 4 8 8l18-16q-6 22 0 44L78 56q-4 8-14 12l-4 12-12-9Q24 72 6 50Z" />,
  sil_rabbit: <><path d="M40 36Q26 8 34 4q10 2 14 28h4Q56 6 66 4q8 4-6 32 10 6 8 16-2 8-8 10 14 10 12 30H28q-2-20 12-30-6-2-8-10-2-10 8-16Z" /><circle cx="76" cy="84" r="8" /></>,
  sil_duck: <path d="M20 34 6 40q2 6 16 6 2 6-2 14-4 26 26 28h18q28-4 30-38-10 10-22 8-10-8-24-6-8-2-6-12 2-18-12-20-12 0-10 14Z" />,
  sil_elephant: <path d="M10 46Q12 20 36 22q8-8 20-4 32-2 36 28 0 6 4 16l-6-6v32H76V70q-12 4-22 0v18H40V66q-8 0-12-6-2 6-2 14 0 14-14 14-6-2-4-8 8 2 8-8Q8 60 10 46Z" />,
  sil_butterfly: <><path d="M48 46Q30 8 10 16 2 22 10 38q6 12 22 12-16 4-14 20 4 16 18 10 10-6 12-24ZM52 46Q70 8 90 16q8 6 0 22-6 12-22 12 16 4 14 20-4 16-18 10-10-6-12-24Z" /><path d="M50 34v46M50 36 40 20M50 36l10-16" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" /></>,
};

export const artLabel = (name: string) => DRAW[name]?.[0] ?? (SHADOWS[name] ? "siluet" : undefined);
export const drawArt = (name: string): ReactNode => (SHADOWS[name] ? <g fill={INK}>{SHADOWS[name]}</g> : DRAW[name]?.[1] ?? null);
