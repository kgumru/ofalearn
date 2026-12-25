import type { ReactNode } from "react";

// Drawings for the logic tests. Names carry the contents: {sira_cr0_sb0_q} is a red circle, a blue square and a question mark.
type Art = { label: string; w: number; h: number; em: number; art: ReactNode };
const INK = "#2e1065";
const COLOR: Record<string, [string, string]> = { r: ["#ef4444", "qırmızı"], b: ["#3b82f6", "göy"], g: ["#22c55e", "yaşıl"], y: ["#facc15", "sarı"], p: ["#a855f7", "bənövşəyi"], o: ["#fb923c", "narıncı"] };
/** Shapes in a 30 × 30 box */
const SHAPE: Record<string, [string, string]> = {
  c: ["M15 3a12 12 0 1 0 .01 0Z", "dairə"], s: ["M4 4h22v22H4Z", "kvadrat"], t: ["M15 3 28 26H2Z", "üçbucaq"], d: ["M15 1 26 15 15 29 4 15Z", "romb"],
  u: ["M15 1.500 19 11l10 .8-7.600 6.600 2.300 9.900L15 23l-8.700 5.300 2.300-9.900L1 11.800 11 11Z", "ulduz"], h: ["M15 27C-4 14 5 1 15 9 25 1 34 14 15 27Z", "ürək"],
  a: ["M15 2 27 15h-7v13H10V15H3Z", "ox"], f: ["M7 2h8v18h9v8H7Z", "künc"],
};
const ITEM = /^([cstduhaf])([rbgypo])(\d)(k?)$/;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const T = ({ x, y, s = 18, c = INK, children }: { x: number; y: number; s?: number; c?: string; children: ReactNode }) => <text x={x} y={y} fontSize={s} fill={c} textAnchor="middle" fontFamily="inherit" fontWeight="600">{children}</text>;
const SIGN: Record<string, string> = { p: "+", m: "−", v: "·", e: "=", o: "→", vs: ">" };
const nameOf = (t: string) => { const m = ITEM.exec(t); return m ? `${m[4] ? "kiçik " : ""}${COLOR[m[2]][1]} ${SHAPE[m[1]][1]}` : t === "q" ? "sual işarəsi" : SIGN[t] ?? t; };

/** One thing in a row: shape, number, sign or question mark */
function thing(t: string, x: number, y: number, key: number | string): ReactNode {
  const m = ITEM.exec(t);
  if (m) return <g key={key} transform={`translate(${x} ${y})${m[4] ? " translate(7 7) scale(.53)" : ""} rotate(${Number(m[3]) * 45} 15 15)`}><path d={SHAPE[m[1]][0]} fill={COLOR[m[2]][0]} stroke={INK} strokeWidth="1.800" strokeLinejoin="round" /></g>;
  if (t === "q") return <g key={key}><rect x={x + 2} y={y + 2} width="26" height="26" rx="8" fill="#fff" stroke="#f97316" strokeWidth="2" strokeDasharray="4 3" /><T x={x + 15} y={y + 21} c="#f97316">?</T></g>;
  return <T key={key} x={x + 15} y={y + 21} s={t.length > 2 ? 15 : 19}>{SIGN[t] ?? t}</T>;
}
/** Rows of things; n starts a new row */
function rows(tokens: string[]): Art {
  const list = tokens.join("_").split("_n_").map((r) => r.split("_")), cols = Math.max(...list.map((r) => r.length));
  return { label: list.map((r) => r.map(nameOf).join(", ")).join("; "), w: cols * 33 + 2, h: list.length * 36, em: cols * 1.3, art: list.flatMap((r, j) => r.map((t, i) => thing(t, 2 + i * 33 + ((cols - r.length) * 33) / 2, 3 + j * 36, `${i}-${j}`))) };
}

/** Towers of cubes. Every row is a string of heights, the back row comes first */
function cubes(rowsOf: string[]): Art {
  const hs = rowsOf.map((r) => [...r].map(Number)), R = hs.length, C = hs[0].length, H = Math.max(...hs.flat()), x0 = R * 16 + 4, y0 = H * 18 + 4, out: ReactNode[] = [];
  hs.forEach((row, r) => row.forEach((h, c) => range(h).forEach((z) => {
    const x = x0 + (c - r) * 16, y = y0 + (c + r) * 8 - z * 18, tone = [["#fde68a", "#fbbf24", "#d97706"], ["#bfdbfe", "#60a5fa", "#2563eb"], ["#fbcfe8", "#f472b6", "#db2777"]][z % 3];
    out.push(<g key={`${r}${c}${z}`} stroke={INK} strokeWidth="1.200" strokeLinejoin="round"><path d={`M${x} ${y - 18}l16 8-16 8-16-8Z`} fill={tone[0]} /><path d={`M${x - 16} ${y - 10}l16 8v18l-16-8Z`} fill={tone[1]} /><path d={`M${x + 16} ${y - 10}l-16 8v18l16-8Z`} fill={tone[2]} /></g>);
  })));
  const w = (R + C) * 16 + 8, h = y0 + (R + C) * 8 + 6;
  return { label: "kublardan qüllələr", w, h, em: Math.max(3.4, w / 21), art: out };
}

const PAINT = ["#7c3aed", "#f97316", "#0ea5e9", "#16a34a"];
/** Small board with coloured squares; every row is a string of 0, colour numbers and q for a missing square */
function board(r: string[]): Art {
  const C = r[0].length;
  return { label: `xanalar: ${r.map((x) => [...x].map((c) => (c === "0" ? "ağ" : c === "q" ? "sual" : "rəngli")).join(" ")).join("; ")}`, w: C * 16 + 4, h: r.length * 16 + 4, em: C * 0.95, art: r.flatMap((row, y) => [...row].map((c, x) => <rect key={`${x}${y}`} x={2 + x * 16} y={2 + y * 16} width="16" height="16" fill={c === "0" ? "#fff" : c === "q" ? "#fed7aa" : PAINT[Number(c) - 1]} stroke={c === "q" ? "#f97316" : INK} strokeWidth="1.500" strokeDasharray={c === "q" ? "3 2" : undefined} />)) };
}
/** Square of numbers; q is the asked cell, 0 is empty */
function numbers(size: number, cells: string): Art {
  const bg = ["", "#fecaca", "#bfdbfe", "#fef08a", "#bbf7d0", "#e9d5ff", "#fed7aa"];
  return { label: `ədədlər cədvəli, ${size} sütun: ${[...cells].map((c) => (c === "q" ? "sual" : c === "0" ? "boş" : c)).join(" ")}`, w: size * 28 + 4, h: (cells.length / size) * 28 + 4, em: size * 1.35, art: [...cells].map((c, i) => { const x = 2 + (i % size) * 28, y = 2 + Math.floor(i / size) * 28; return <g key={i}><rect x={x} y={y} width="28" height="28" fill={bg[Number(c)] || "#fff"} stroke={INK} strokeWidth="1.800" />{c !== "0" && <T x={x + 14} y={y + 21} c={c === "q" ? "#ea580c" : INK}>{c === "q" ? "?" : c}</T>}</g>; }) };
}

/** Balance; e stands between the two sides, h means that the left side is heavier */
function scales(p: string[]): Art {
  const heavy = p.includes("h"), i = p.indexOf(heavy ? "h" : "e"), [l, r] = [p.slice(0, i), p.slice(i + 1)], tilt = heavy ? 9 : 0, side = Math.max(l.length, r.length, 2) * 31 + 6, w = side * 2 + 14;
  const pan = (list: string[], x: number, dy: number) => <g key={x} transform={`translate(${x} ${dy})`}>{list.map((t, k) => thing(t, (side - list.length * 31) / 2 + k * 31, 12, k))}<path d={`M2 44H${side - 2}q-6 12-20 12H22Q8 56 2 44Z`} fill="#fbbf24" stroke={INK} strokeWidth="2" strokeLinejoin="round" /></g>;
  return { label: `tərəzi: solda ${l.map(nameOf).join(", ")}; sağda ${r.map(nameOf).join(", ")}; ${heavy ? "sol tərəf ağırdır" : "tarazlıqdadır"}`, w, h: 108, em: Math.min(w / 21, 10), art: <><path d={`M${side / 2} ${72 + tilt}L${w - side / 2} ${72 - tilt}M${w / 2} 72v28M${w / 2 - 24} 102h48`} stroke={INK} strokeWidth="4" strokeLinecap="round" />{[[side / 2, tilt], [w - side / 2, -tilt]].map(([x, d]) => <path key={x} d={`M${x} ${56 + d}v16`} stroke={INK} strokeWidth="3" />)}{pan(l, 0, tilt)}{pan(r, w - side, -tilt)}<circle cx={w / 2} cy="72" r="5" fill="#ef4444" stroke={INK} strokeWidth="2" /></> };
}

/** Two overlapping circles: only left, both, only right */
const venn = (p: string[]): Art => ({ label: `iki kəsişən dairə: solda ${nameOf(p[0])}, ortada ${nameOf(p[1])}, sağda ${nameOf(p[2])}`, w: 160, h: 100, em: 7, art: <><circle cx="56" cy="50" r="44" fill="#ef4444" opacity=".35" /><circle cx="104" cy="50" r="44" fill="#3b82f6" opacity=".35" /><circle cx="56" cy="50" r="44" fill="none" stroke="#b91c1c" strokeWidth="2.500" /><circle cx="104" cy="50" r="44" fill="none" stroke="#1d4ed8" strokeWidth="2.500" />{[34, 80, 126].map((x, i) => (p[i] && p[i] !== "0" ? thing(p[i], x - 15, 35, i) : null))}</> });

/** Map with columns A–E and rows 1–5; pairs of a place and a thing */
function map(p: string[]): Art {
  const put: ReactNode[] = [];
  for (let i = 0; i < p.length; i += 2) put.push(<g key={i} transform={`translate(${22 + "abcde".indexOf(p[i][0]) * 26} ${2 + (5 - Number(p[i][1])) * 26}) scale(.86)`}>{thing(p[i + 1], 0, 0, i)}</g>);
  return { label: `xəritə: ${p.map((t, i) => (i % 2 ? nameOf(t) : t.toUpperCase())).join(" ")}`, w: 156, h: 154, em: 7, art: <><rect x="22" y="2" width="130" height="130" fill="#dcfce7" />{range(25).map((i) => ((i % 5) + Math.floor(i / 5)) % 2 ? <rect key={i} x={22 + (i % 5) * 26} y={2 + Math.floor(i / 5) * 26} width="26" height="26" fill="#bbf7d0" /> : null)}<rect x="22" y="2" width="130" height="130" fill="none" stroke={INK} strokeWidth="2" />{range(5).map((i) => <g key={i}><T x={35 + i * 26} y={148} s={14}>{"ABCDE"[i]}</T><T x={11} y={20 + (4 - i) * 26} s={14}>{i + 1}</T></g>)}{put}</> };
}

const COLS = [["🐱", "🐶", "🐰"], ["🍎", "🍌", "🍇"], ["⚽", "🎨", "🎹"], ["🚲", "🛴", "🛹"]], ROWS = ["Aysu", "Tural", "Lalə"];
/** Yes / no chart of three children and three things */
const chart = (set: number, marks: string): Art => ({ label: `cədvəl: ${ROWS.map((n, r) => `${n}: ${COLS[set].map((c, i) => `${c} ${{ y: "hə", n: "yox" }[marks[r * 3 + i]] ?? "bilinmir"}`).join(", ")}`).join("; ")}`, w: 176, h: 132, em: 8, art: <>{COLS[set].map((c, i) => <T key={c} x={82 + i * 36} y={24} s={20}>{c}</T>)}{ROWS.map((n, r) => <g key={n}><T x={32} y={57 + r * 32} s={16}>{n}</T>{[0, 1, 2].map((i) => { const m = marks[r * 3 + i]; return <g key={i}><rect x={65 + i * 36} y={34 + r * 32} width="35" height="31" rx="6" fill={m === "y" ? "#bbf7d0" : m === "n" ? "#fecaca" : "#fff"} stroke={INK} strokeWidth="1.500" /><T x={82 + i * 36} y={57 + r * 32} c={m === "y" ? "#15803d" : m === "n" ? "#b91c1c" : "#a78bca"}>{m === "y" ? "✓" : m === "n" ? "✕" : "·"}</T></g>; })}</g>)}</> });

const DOTS: Record<number, number[]> = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const dice = (n: number): Art => ({ label: `zər, ${n} xal`, w: 60, h: 60, em: 2.6, art: <><rect x="4" y="4" width="52" height="52" rx="12" fill="#fff" stroke={INK} strokeWidth="3" />{DOTS[n].map((i) => <circle key={i} cx={16 + (i % 3) * 14} cy={16 + Math.floor(i / 3) * 14} r="4.800" fill="#ef4444" />)}</> });
/** Sheet of paper folded once or twice, with holes */
const folded = (folds: number, holes: number): Art => ({ label: `${folds} dəfə qatlanmış kağızda ${holes} deşik`, w: 130, h: 90, em: 6, art: <><path d="M20 8h90v74H20Z" fill="#fff" stroke="#a78bca" strokeWidth="2" strokeDasharray="5 4" /><path d={folds === 1 ? "M65 8h45v74H65Z" : "M65 45h45v37H65Z"} fill="#fde68a" stroke={INK} strokeWidth="2.500" />{range(holes).map((i) => <circle key={i} cx={76 + (i % 3) * 13} cy={58 + Math.floor(i / 3) * 13} r="4.500" fill={INK} />)}</> });
/** Triangle cut by lines from the top, to count the triangles in it */
const fan = (n: number): Art => ({ label: `${n} hissəyə bölünmüş üçbucaq`, w: 120, h: 90, em: 5.6, art: <>{range(n).map((i) => <path key={i} d={`M60 5 ${6 + (i * 108) / n} 84H${6 + ((i + 1) * 108) / n}Z`} fill={Object.values(COLOR)[i][0]} fillOpacity=".7" stroke={INK} strokeWidth="2.500" strokeLinejoin="round" />)}</> });
/** Number pyramid: each stone is the sum of the two under it */
function pyramid(p: string[]): Art {
  const n = p.length === 3 ? 2 : 3;
  let at = 0;
  return { label: `ədəd piramidası, yuxarıdan aşağı: ${p.map(nameOf).join(", ")}`, w: n * 44 + 4, h: n * 32 + 4, em: n * 2.1, art: range(n).flatMap((r) => range(r + 1).map((i) => { const t = p[at++], x = 2 + (n - 1 - r) * 22 + i * 44, y = 2 + r * 32; return <g key={`${r}${i}`}><rect x={x} y={y} width="44" height="32" rx="5" fill={["#fbcfe8", "#fde68a", "#bfdbfe"][r]} stroke={INK} strokeWidth="2" /><T x={x + 22} y={y + 22} c={t === "q" ? "#ea580c" : INK}>{t === "q" ? "?" : t === "0" ? "" : t}</T></g>; })) };
}

/** Drawing for a name like sira_cr0_q, or nothing when it is not a logic drawing */
export function logicArt(name: string): Art | undefined {
  const [kind, ...p] = name.split("_");
  switch (kind) {
    case "sira": return rows(p);
    case "kublar": return cubes(p);
    case "tor": return board(p);
    case "kv": return numbers(Number(p[0]), p[1]);
    case "ceki": return scales(p);
    case "venn": return venn(p);
    case "xerite": return map(p);
    case "ipucu": return chart(Number(p[0]), p[1]);
    case "zer": return dice(Number(p[0]));
    case "delik": return folded(Number(p[0]), Number(p[1]));
    case "yelpik": return fan(Number(p[0]));
    case "daslar": return pyramid(p);
    default: return undefined;
  }
}
