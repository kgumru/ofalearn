import type { ReactNode } from "react";

// Drawings for the technology lessons, used like the ones in ArtDrawings.tsx, for example {compass}.
const INK = "#2e1065", CLAY = "#9a5a34", RED = "#dc2626", SOFT = "#8b74cf";
const at = (deg: number, r: number, x = 50, y = 50) => { const a = (deg * Math.PI) / 180; return `${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`; };
const turns = (n: number, from = -90) => Array.from({ length: n }, (_, i) => from + (i * 360) / n);

const circle = (n: number) => <><circle cx="50" cy="50" r="42" fill="#efe8fd" stroke={INK} strokeWidth="4" /><path d={turns(n).map((d) => `M50 50 ${at(d, 42)}`).join("")} stroke="#f97316" strokeWidth="4" /></>;

const fork = (x: number) => <path d={`M${x - 5} 24v14q0 6 5 6t5-6V24M${x} 24v54`} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />;
const knife = (x: number) => <path d={`M${x} 78V24q-7 10-5 28h5`} fill="#b9a5ec" stroke={INK} strokeWidth="3" strokeLinejoin="round" />;
const spoon = (x: number) => <><ellipse cx={x} cy="31" rx="5" ry="8" fill="#b9a5ec" stroke={INK} strokeWidth="3" /><path d={`M${x} 39v39`} stroke={INK} strokeWidth="3" strokeLinecap="round" /></>;
const cover = (good: boolean) => <><rect x="1" y="12" width="98" height="78" rx="8" fill="#ffe3c2" /><circle cx="48" cy="51" r="24" fill="#fff" stroke={SOFT} strokeWidth="3" /><circle cx="48" cy="51" r="15" fill="none" stroke={SOFT} strokeWidth="2" />{good ? <>{fork(14)}{knife(80)}{spoon(91)}</> : <>{knife(9)}{spoon(17)}{fork(86)}</>}</>;

/** Right half of a symmetric figure; the fold is the line x = 50 */
const HALF: Record<string, [name: string, path: string, color: string]> = {
  heart: ["ürək", "M50 32C58 10 88 16 84 42 80 62 60 74 50 86Z", "#dc2626"],
  tree: ["küknar", "M50 10 74 42H64L82 72H57V90H50Z", "#1f7a43"],
  butterfly: ["kəpənək", "M50 34Q70 4 90 16 96 36 76 50 90 62 78 80 62 88 50 64Z", "#7c3aed"],
  vase: ["güldan", "M50 12H66L61 32Q82 46 78 66 74 84 62 90H50Z", "#2563eb"],
};
const halves = Object.fromEntries(Object.entries(HALF).flatMap(([id, [name, d, color]]): [string, [string, ReactNode]][] => [
  [`half_${id}`, [`qatlanmış kağızda yarım ${name}`, <><rect x="50" y="4" width="46" height="92" fill="#fff" stroke={SOFT} strokeWidth="3" /><path d={d} fill={color} /><path d="M50 2v96" stroke="#f97316" strokeWidth="4" strokeDasharray="8 6" /></>]],
  [`full_${id}`, [name, <g fill={color}><path d={d} /><path d={d} transform="matrix(-1 0 0 1 100.500 0)" /></g>]],
]));

const wheels = [20, 35, 50, 65, 80].map((x) => <g key={x}><circle cx={x} cy="74" r="7" fill={CLAY} stroke="#5b3218" strokeWidth="2" /><circle cx={x} cy="74" r="2" fill="#5b3218" /></g>);
const track = <><rect x="8" y="63" width="84" height="22" rx="11" fill="#6d3f20" />{wheels}</>;
const leg = (d: number) => <g key={d}><path d={`M50 50 ${at(d, 40)}`} stroke={CLAY} strokeWidth="8" strokeLinecap="round" /><path d={`M${at(d, 18)} ${at(d, 40)}`} stroke="#fff" strokeWidth="3" strokeDasharray=".1 7" strokeLinecap="round" /></g>;

const cloth = (thread: ReactNode) => <><rect x="6" y="34" width="88" height="52" fill="#fb923c" /><g fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">{thread}</g></>;
const paw = (x: number, y: number, turn: number) => <ellipse cx={x} cy={y} rx="8" ry="16" fill="#8a4b22" transform={`rotate(${turn} ${x} ${y})`} />;
const bear = (paws: ReactNode) => <>{paws}<circle cx="38" cy="14" r="6" fill="#b86a35" /><circle cx="62" cy="14" r="6" fill="#b86a35" /><circle cx="50" cy="24" r="16" fill="#b86a35" /><ellipse cx="50" cy="58" rx="20" ry="24" fill="#b86a35" /><circle cx="44" cy="22" r="2" fill={INK} /><circle cx="56" cy="22" r="2" fill={INK} /><path d="M45 30q5 5 10 0" fill="none" stroke={INK} strokeWidth="2.500" strokeLinecap="round" /></>;
const dots = (y: number, color: string) => [0, 1, 2].flatMap((row) => Array.from({ length: 12 }, (_, i) => <circle key={`${row}-${i}`} cx={9 + i * 7.5} cy={y + row * 7} r="3" fill={color} />));
const HEART = "M50 86C16 60 6 42 12 28 20 14 38 16 50 26 62 16 80 14 88 28 94 42 84 60 50 86Z";
const strip = { fill: "none", stroke: "#7c3aed", strokeWidth: 6, strokeLinejoin: "round" as const };

export const CRAFT_DRAW: Record<string, [label: string, art: ReactNode]> = {
  compass: ["pərgar", <><path d="M50 6v10" stroke={INK} strokeWidth="7" strokeLinecap="round" /><path d="M48 22 28 84" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" /><path d="M52 22 72 74" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" /><path d="M28 84 26 94" stroke={INK} strokeWidth="3" strokeLinecap="round" /><path d="m68 72 8-3 4 20Z" fill="#facc15" /><path d="m77 82 4-1-1 8Z" fill={INK} /><circle cx="50" cy="22" r="9" fill="#facc15" stroke={INK} strokeWidth="3" /></>],
  radius: ["dairənin radiusu", <><circle cx="50" cy="50" r="42" fill="#cfe6ff" stroke={INK} strokeWidth="4" /><path d="M50 50 80 21" stroke="#f97316" strokeWidth="5" /><circle cx="50" cy="50" r="4" fill={INK} /><text x="54" y="34" fontSize="20" fontWeight="800" fill={INK}>R</text></>],
  parts2: ["iki yerə bölünmüş dairə", circle(2)], parts4: ["dörd yerə bölünmüş dairə", circle(4)], parts6: ["altı yerə bölünmüş dairə", circle(6)], parts8: ["səkkiz yerə bölünmüş dairə", circle(8)],
  cover_good: ["çəngəl solda, bıçaq və qaşıq sağda", cover(true)],
  cover_bad: ["bıçaq və qaşıq solda, çəngəl sağda", cover(false)],
  clay_ball: ["plastilin kürəcik", <circle cx="50" cy="52" r="30" fill="#f97316" />],
  clay_rope: ["plastilin bağ", <path d="M12 60q18-22 38-8t38-10" fill="none" stroke="#f97316" strokeWidth="13" strokeLinecap="round" />],
  clay_disc: ["yastı plastilin dairə", <><ellipse cx="50" cy="62" rx="40" ry="17" fill="#c2570c" /><ellipse cx="50" cy="55" rx="40" ry="17" fill="#f97316" /></>],
  oct_balls: ["bir böyük, dörd kiçik kürəcik", <g fill={CLAY}><circle cx="30" cy="50" r="24" /><circle cx="68" cy="34" r="10" /><circle cx="90" cy="34" r="10" /><circle cx="68" cy="66" r="10" /><circle cx="90" cy="66" r="10" /></g>],
  oct_star: ["səkkizguşəli ulduz kimi ayaqlar", turns(8).map(leg)],
  octopus: ["plastilin səkkizayaq", <g transform="translate(4 0) scale(.92)">{[-10, 14, 38, 66, 114, 142, 166, 190].map((d) => <path key={d} d={`M50 58Q${at(d, 26, 50, 60)} ${at(d + (d < 90 ? 12 : -12), 42, 50, 58)}`} fill="none" stroke={CLAY} strokeWidth="8" strokeLinecap="round" />)}<path d="M50 6c20 0 24 18 20 32-3 12-8 26-20 26S33 50 30 38C26 24 30 6 50 6Z" fill="#b06a3f" /><circle cx="42" cy="38" r="6" fill="#fff" /><circle cx="58" cy="38" r="6" fill="#fff" /><circle cx="43" cy="39" r="3" fill={INK} /><circle cx="57" cy="39" r="3" fill={INK} /><path d="M44 50q6 5 12 0" fill="none" stroke={INK} strokeWidth="2.500" strokeLinecap="round" /></g>],
  track: ["tankın tırtılı", track],
  tank: ["plastilin tank", <><path d="M58 38h38" stroke="#2f7d32" strokeWidth="6" strokeLinecap="round" /><path d="M30 48q0-20 18-20t18 20Z" fill="#43a047" /><path d="M12 62 22 46h54l14 16Z" fill="#2f7d32" />{track}</>],
  ring: ["üzük", <circle cx="50" cy="50" r="34" {...strip} />],
  drop: ["ilgək", <path d="M50 92C40 66 24 54 24 36a26 26 0 0 1 52 0c0 18-16 30-26 56Z" {...strip} />],
  strip_heart: ["ürək", <path d="M50 88C36 66 14 58 14 34c0-22 34-24 36 4 2-28 36-26 36-4 0 24-22 32-36 54Z" {...strip} />],
  strip_flower: ["kağız zolaqlardan çiçək", <><path d="M50 50q8 26-2 46M50 78q20-4 24-18-20 0-24 18Z" fill="none" stroke="#1f7a43" strokeWidth="4" />{turns(6).map((d) => <ellipse key={d} cx="50" cy="19" rx="9" ry="14" transform={`rotate(${d + 90} 50 38)`} fill="none" stroke={RED} strokeWidth="4" />)}<circle cx="50" cy="38" r="6" fill="#facc15" /></>],
  panda_cut: ["qara fonda panda", <><rect x="6" y="6" width="88" height="88" rx="4" fill="#17131f" /><path d="M28 36q0-20 22-20t22 20-22 20-22-20Z" fill="#fff" /><ellipse cx="50" cy="74" rx="20" ry="15" fill="#fff" /><circle cx="29" cy="19" r="8" stroke="#fff" strokeWidth="2" fill="#17131f" /><circle cx="71" cy="19" r="8" stroke="#fff" strokeWidth="2" fill="#17131f" /><ellipse cx="41" cy="35" rx="5" ry="7" transform="rotate(25 41 35)" fill="#17131f" /><ellipse cx="59" cy="35" rx="5" ry="7" transform="rotate(-25 59 35)" fill="#17131f" /><ellipse cx="50" cy="45" rx="4" ry="3" fill="#17131f" /></>],
  ...halves,
  dog: ["dairələrdən köpək", <g transform="translate(2 4) scale(.94)"><path d="M10 48h60a30 30 0 0 1-60 0Z" fill="#c8692b" /><path d="M12 50Q0 40 8 28" fill="none" stroke="#c8692b" strokeWidth="7" strokeLinecap="round" /><circle cx="70" cy="34" r="19" fill="#f0a35e" /><path d="M52 22a13 13 0 0 0 0 26ZM88 22a13 13 0 0 1 0 26Z" fill="#8a4b22" /><circle cx="64" cy="31" r="2.500" fill={INK} /><circle cx="76" cy="31" r="2.500" fill={INK} /><circle cx="70" cy="39" r="4" fill={INK} /><path d="M28 78v10M52 78v10" stroke="#8a4b22" strokeWidth="8" strokeLinecap="round" /></g>],
  dog_parts: ["böyük və kiçik dairələr, yarımdairələr", <g fill="#f0a35e"><circle cx="26" cy="28" r="20" /><circle cx="74" cy="28" r="12" /><path d="M6 64h40a20 20 0 0 1-40 0Z" fill="#c8692b" /><path d="M62 64h24a12 12 0 0 1-24 0Z" fill="#c8692b" /></g>],
  flag_dots: ["dairəciklərdən bayraq", <><rect x="3" y="15" width="94" height="70" fill="#fff" stroke={SOFT} strokeWidth="2" />{dots(21, "#00b5e2")}{dots(43, "#ef3340")}{dots(65, "#509e2f")}<rect x="35" y="40" width="33" height="20" rx="4" fill="#ef3340" /><circle cx="46" cy="50" r="8.500" fill="#fff" /><circle cx="49" cy="50" r="7" fill="#ef3340" /><polygon points={Array.from({ length: 16 }, (_, i) => at(i * 22.5, i % 2 ? 2.500 : 5.500, 61, 50)).join(" ")} fill="#fff" /></>],
  xari: ["xarıbülbül", <><path d="M50 60v34" stroke="#1f7a43" strokeWidth="5" /><g fill="#c084e8"><ellipse cx="50" cy="22" rx="10" ry="20" /><ellipse cx="24" cy="50" rx="10" ry="22" transform="rotate(62 24 50)" /><ellipse cx="76" cy="50" rx="10" ry="22" transform="rotate(-62 76 50)" /></g><path d="M50 40c14 0 18 14 14 26-3 9-8 14-14 14s-11-5-14-14c-4-12 0-26 14-26Z" fill="#581c5e" /><path d="M42 58q8-8 16 0-2 12-8 12t-8-12Z" fill="#facc15" /><path d="M50 30q9 2 8 11H42q-1-9 8-11Z" fill="#84b83a" /></>],
  pin_cut: ["künclərdən kəsilmiş kvadrat", <><rect x="10" y="10" width="80" height="80" fill="#a5e3ee" stroke={INK} strokeWidth="3" /><path d="M10 10 38 38M90 10 62 38M10 90 38 62M90 90 62 62" stroke={RED} strokeWidth="4" strokeDasharray="7 4" /><circle cx="50" cy="50" r="4" fill={INK} /></>],
  pinwheel: ["kağız fırlanğıc", <><path d="M50 40v56" stroke="#8a5a33" strokeWidth="5" strokeLinecap="round" />{[0, 90, 180, 270].map((d, i) => <path key={d} d="M50 40V6q22 4 22 22Z" fill={["#f97316", "#7c3aed", "#facc15", "#22a34a"][i]} transform={`rotate(${d} 50 40)`} />)}<circle cx="50" cy="40" r="4" fill={INK} /></>],
  module: ["üçbucaqlı modul", <><path d="M50 14 92 80H8Z" fill={RED} /><path d="M50 14v66" stroke="#fff" strokeWidth="3" /><path d="M50 80 30 46M50 80l20-34" stroke="#7f1d1d" strokeWidth="2.500" /></>],
  heart_frame: ["modullardan ürək çərçivə", <><path d={HEART} fill="none" stroke={RED} strokeWidth="12" strokeLinejoin="round" /><path d={HEART} fill="none" stroke="#fff" strokeWidth="9" strokeDasharray="6 7" /></>],
  mammoth: ["kağız mamont", <><path d="M40 26 84 38l8 18v32H76V74H58v14H42V60Z" fill="#8f8aa0" /><path d="M40 26 14 40l12 22 18 2 10-20Z" fill="#a9a4ba" /><path d="M14 40 6 80l8 6 12-24Z" fill="#8f8aa0" /><path d="M24 62q-2 18 12 18" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><path d="M24 62q-2 18 12 18" fill="none" stroke={INK} strokeWidth="1" /><circle cx="28" cy="46" r="3" fill={INK} /></>],
  stitch_edge: ["kənar tikişi", cloth([0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${12 + i * 14} 54 ${20 + i * 14} 30`} />))],
  stitch_loop: ["ilgək tikişi", cloth(<path d={`M8 34h84${[0, 1, 2, 3, 4, 5].map((i) => `M${14 + i * 14} 34v20`).join("")}`} />)],
  pompon: ["iplikdən topa", <><g stroke="#ea580c" strokeWidth="4" strokeLinecap="round">{turns(28).map((d, i) => <path key={d} d={`M50 50 ${at(d, i % 2 ? 42 : 36)}`} />)}</g><circle cx="50" cy="50" r="7" fill="#9a3412" /></>],
  bear_parts: ["ayının gövdəsi və dörd pəncəsi", bear(<>{paw(12, 44, 20)}{paw(88, 44, -20)}{paw(14, 80, 40)}{paw(86, 80, -40)}</>)],
  bear_toy: ["hərəkətli ayı balası", <>{bear(<>{paw(28, 44, 50)}{paw(72, 44, -50)}{paw(32, 80, 40)}{paw(68, 80, -40)}</>)}{[[37, 50], [63, 50], [40, 72], [60, 72]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2.500" fill="#facc15" />)}<path d="M50 82v16" stroke="#ec4899" strokeWidth="4" /></>],
  digger: ["ekskavator", <><path d="M44 48 64 16l24 22" fill="none" stroke="#f59e0b" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" /><path d="M78 38h18v10q-4 10-14 8Z" fill="#57534e" /><path d="M10 62V44h12V28h22v34Z" fill="#f59e0b" /><rect x="27" y="33" width="12" height="13" fill="#cfe6ff" /><rect x="6" y="66" width="50" height="18" rx="9" fill="#44403c" /><g fill="#a8a29e"><circle cx="16" cy="75" r="4" /><circle cx="31" cy="75" r="4" /><circle cx="46" cy="75" r="4" /></g></>],
  fridge: ["soyuducu", <><rect x="26" y="6" width="48" height="86" rx="6" fill="#e0ecff" stroke={INK} strokeWidth="4" /><path d="M26 36h48M35 18v10M35 46v16" stroke={INK} strokeWidth="4" strokeLinecap="round" /></>],
  washer: ["paltaryuyan maşın", <><rect x="16" y="8" width="68" height="84" rx="6" fill="#fff" stroke={INK} strokeWidth="4" /><path d="M16 26h68" stroke={INK} strokeWidth="3" /><circle cx="28" cy="17" r="3" fill="#f97316" /><circle cx="50" cy="58" r="23" fill="#93c5fd" stroke={INK} strokeWidth="4" /><path d="M30 60q10-9 20 0t20 0" fill="none" stroke="#fff" strokeWidth="5" /></>],
  vacuum: ["tozsoran", <><path d="M54 52Q50 14 32 14 20 14 18 78" fill="none" stroke={INK} strokeWidth="5" /><path d="M6 78h24v8H6Z" fill={INK} /><path d="M42 82V66q0-18 22-18t28 34Z" fill={RED} /><circle cx="54" cy="84" r="7" fill={INK} /><circle cx="82" cy="84" r="7" fill={INK} /></>],
};
