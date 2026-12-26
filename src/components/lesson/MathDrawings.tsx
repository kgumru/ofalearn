import type { ReactNode } from "react";

// Drawings for the mathematics lessons. Their names carry the numbers, for example {saat_7_20} or {kesr_3_8}.
type Art = { label: string; w: number; h: number; /** Width in letters */ em: number; art: ReactNode };
const INK = "#2e1065", ROYAL = "#5b21b6", VIOLET = "#7c3aed", PALE = "#ddd0fa", ORANGE = "#f97316", BLUE = "#3b82f6", GRID = "#d9cdf5";
const T = ({ x, y, s = 14, c = INK, a = "middle", children }: { x: number; y: number; s?: number; c?: string; a?: "start" | "middle" | "end"; children: ReactNode }) =>
  <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontFamily="inherit" fontWeight="600">{children}</text>;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const polar = (deg: number, r: number, x = 50, y = 50) => { const a = ((deg - 90) * Math.PI) / 180; return [+(x + r * Math.cos(a)).toFixed(1), +(y + r * Math.sin(a)).toFixed(1)] as const; };
const line = { stroke: INK, strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };

/** Hundreds, tens and ones as blocks */
function blocks(h: number, t: number, o: number): Art {
  const big = h * 34, w = Math.max(40, big + t * 9 + (o ? 24 : 0) + 6);
  return { label: `${h} yüzlük, ${t} onluq, ${o} təklik kub`, w, h: 40, em: w / 22, art: <>
    {range(h).map((i) => <g key={i}><rect x={3 + i * 34} y="5" width="30" height="30" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.500" /><path d={range(4).map((k) => `M${9 + i * 34 + k * 6} 5v30M${3 + i * 34} ${11 + k * 6}h30`).join("")} stroke="#1d4ed8" strokeWidth=".6" /></g>)}
    {range(t).map((i) => <g key={i}><rect x={4 + big + i * 9} y="5" width="6" height="30" fill="#fdba74" stroke="#c2410c" strokeWidth="1.200" /><path d={range(4).map((k) => `M${4 + big + i * 9} ${11 + k * 6}h6`).join("")} stroke="#c2410c" strokeWidth=".6" /></g>)}
    {range(o).map((i) => <rect key={i} x={6 + big + t * 9 + (i % 3) * 7} y={29 - Math.floor(i / 3) * 8} width="5.500" height="5.500" fill="#86efac" stroke="#15803d" strokeWidth="1.200" />)}
  </> };
}

const SIGN: Record<string, string> = { a: "+", s: "−", m: "×" };
/** Written sum: numbers under each other, the last one is the result when done is set */
function column(op: string, rows: string[], result?: string): Art {
  const n = Math.max(...rows.map((r) => r.length), result?.length ?? 0), w = 26 + n * 14, h = 8 + rows.length * 20 + (result ? 26 : 8);
  const digits = (s: string, y: number, c = INK) => [...s].map((d, i) => <T key={i} x={w - 10 - (s.length - 1 - i) * 14} y={y} s={18} c={c}>{d}</T>);
  return { label: `alt-alta: ${rows.join(` ${SIGN[op]} `)}${result ? ` = ${result}` : ""}`, w, h, em: w / 22, art: <>
    {rows.map((r, i) => <g key={i}>{digits(r, 20 + i * 20)}</g>)}
    <T x={9} y={10 + rows.length * 10 + 6} s={17} c={ORANGE}>{SIGN[op]}</T>
    <path d={`M18 ${6 + rows.length * 20}H${w - 2}`} stroke={INK} strokeWidth="2" />
    {result && digits(result, 24 + rows.length * 20, ROYAL)}
  </> };
}

/** Long division with every step written out */
function division(a: number, b: number): Art {
  const ds = [...String(a)], at = (i: number) => 14 + i * 13, out: ReactNode[] = [], put = (s: string, end: number, y: number, c = INK) => { [...s].forEach((d, k) => out.push(<T key={`${y}-${end}-${k}-${c}`} x={at(end - s.length + 1 + k)} y={y} s={16} c={c}>{d}</T>)); };
  let rest = 0, y = 18, q = "", first = true;
  put(String(a), ds.length - 1, y);
  ds.forEach((d, i) => {
    rest = rest * 10 + Number(d);
    const k = Math.floor(rest / b);
    if (k === 0) { if (q) q += "0"; return; }
    if (!first) { y += 18; put(String(rest), i, y); }
    first = false; q += k; y += 17; put(String(k * b), i, y, ROYAL);
    out.push(<path key={`l${i}`} d={`M${at(i - String(rest).length + 1) - 7} ${y + 4}H${at(i) + 7}`} stroke={INK} strokeWidth="1.500" />, <path key={`m${i}`} d={`M${at(i - String(rest).length + 1) - 12} ${y - 11}h5`} stroke={INK} strokeWidth="1.500" />);
    rest -= k * b;
  });
  y += 18; put(String(rest), ds.length - 1, y, ORANGE);
  const x = at(ds.length - 1) + 10, w = x + Math.max(q.length, 1) * 12 + 8;
  return { label: `sütun şəklində bölmə: ${a} böl ${b}, qismət ${q}, qalıq ${rest}`, w, h: y + 6, em: w / 19, art: <>{out}<path d={`M${x} 4v36M${x} 23H${w - 2}`} stroke={INK} strokeWidth="2" /><T x={x + 6} y={18} s={16} a="start">{b}</T><T x={x + 6} y={38} s={16} c={ROYAL} a="start">{q}</T></> };
}

/** Rows of dots; the rows after "split" have another colour */
function dots(rows: number, cols: number, split = rows): Art {
  return { label: `${rows} sırada ${cols} dairə`, w: cols * 12 + 4, h: rows * 12 + 4, em: (cols * 12 + 4) / 22, art: range(rows * cols).map((i) => <circle key={i} cx={8 + (i % cols) * 12} cy={8 + Math.floor(i / cols) * 12} r="4.600" fill={Math.floor(i / cols) < split ? BLUE : ORANGE} />) };
}

/** Triangle of a multiplication family. 0 is shown as a question mark */
const family = (a: string, b: string, c: string): Art => {
  const v = (x: string, px: number, py: number) => <T x={px} y={py} s={17} c={x === "0" ? ORANGE : INK}>{x === "0" ? "?" : x}</T>;
  return { label: "ədəd üçbucağı", w: 100, h: 88, em: 4, art: <><path d="M50 4 96 84H4Z" fill="#e0edff" stroke={BLUE} strokeWidth="3" strokeLinejoin="round" /><path d="M27 46H73M50 46V84" stroke={BLUE} strokeWidth="2" />{v(a, 50, 38)}{v(b, 34, 70)}{v(c, 66, 70)}</> };
};

/** Number line from a to b with a mark */
function numberLine(from: number, to: number, mark: number): Art {
  const x = (n: number) => 14 + ((n - from) / (to - from)) * 172;
  return { label: `${from} ilə ${to} arasında ədəd oxu`, w: 200, h: 50, em: 8.5, art: <><path d="M4 32H194M190 28l5 4-5 4" stroke={INK} strokeWidth="2" fill="none" />{range(11).map((i) => <path key={i} d={`M${14 + i * 17.2} ${i % 10 ? 28 : 25}V${i % 10 ? 36 : 39}`} stroke={INK} strokeWidth="1.500" />)}<T x={14} y={49} s={11}>{from}</T><T x={186} y={49} s={11}>{to}</T><circle cx={x(mark)} cy="32" r="4.500" fill={ORANGE} /><T x={x(mark)} y={20} s={13} c="#c2410c">{mark}</T></> };
}

const slice = (i: number, n: number, on: boolean) => { const a = polar((i * 360) / n, 45), b = polar(((i + 1) * 360) / n, 45); return <path key={i} d={`M50 50 ${a} A45 45 0 ${n < 2 ? 1 : 0} 1 ${b}Z`} fill={on ? ORANGE : "#fff"} stroke={INK} strokeWidth="2" strokeLinejoin="round" />; };
const pie = (k: number, n: number): Art => ({ label: `${n} bərabər hissəyə bölünmüş dairə, ${k} hissə rənglidir`, w: 100, h: 100, em: 4, art: range(n).map((i) => slice(i, n, i < k)) });
const bar = (k: number, n: number): Art => ({ label: `${n} bərabər hissəyə bölünmüş zolaq, ${k} hissə rənglidir`, w: 204, h: 30, em: 8, art: range(n).map((i) => <rect key={i} x={2 + (i * 200) / n} y="2" width={200 / n} height="26" fill={i < k ? VIOLET : "#fff"} stroke={INK} strokeWidth="2" />) });
/** A fraction written with its line */
const fraction = (k: string, n: string): Art => ({ label: `${k}/${n}`, w: 34, h: 58, em: 1.05, art: <><T x={17} y={23} s={25} c={ROYAL}>{k}</T><path d="M3 30h28" stroke={ROYAL} strokeWidth="3" /><T x={17} y={53} s={25} c={ROYAL}>{n}</T></> });
const group = (k: number, n: number): Art => ({ label: `${n} dairə, onlardan ${k} narıncıdır`, w: Math.min(n, 6) * 22 + 4, h: Math.ceil(n / 6) * 22 + 2, em: (Math.min(n, 6) * 22 + 4) / 22, art: range(n).map((i) => <circle key={i} cx={13 + (i % 6) * 22} cy={12 + Math.floor(i / 6) * 22} r="9" fill={i < k ? ORANGE : BLUE} />) });

function clock(h: number, m: number): Art {
  const hand = (deg: number, r: number, w: number, c: string) => { const [x, y] = polar(deg, r); return <path d={`M50 50 ${x} ${y}`} stroke={c} strokeWidth={w} strokeLinecap="round" />; };
  return { label: "əqrəbli saat", w: 100, h: 100, em: 5, art: <><circle cx="50" cy="50" r="46" fill="#fff" stroke={ROYAL} strokeWidth="4" />{range(60).map((i) => <path key={i} d={`M${polar(i * 6, i % 5 ? 41.500 : 39).join(" ")} ${polar(i * 6, 43).join(" ")}`} stroke={INK} strokeWidth={i % 5 ? 0.8 : 1.8} />)}{range(12).map((i) => { const [x, y] = polar((i + 1) * 30, 32); return <T key={i} x={x} y={y + 3.5} s={10}>{i + 1}</T>; })}{hand((h % 12) * 30 + m / 2, 20, 5, INK)}{hand(m * 6, 34, 3, ORANGE)}<circle cx="50" cy="50" r="3.500" fill={INK} /></> };
}

const DAYS = ["B.e.", "Ç.a.", "Ç.", "C.a.", "C.", "Ş.", "B."];
/** Axes with values on the left and weekdays under them */
function chart(kind: "line" | "bars", v: number[]): Art {
  const top = Math.max(...v), step = [1, 2, 5, 10, 20, 50, 100].find((s) => top / s <= 6) ?? 200, max = Math.ceil(top / step) * step, n = v.length;
  const x = (i: number) => 40 + i * (150 / n), y = (a: number) => 92 - (a / max) * 80, half = 75 / n;
  return { label: `${kind === "line" ? "xətti" : "sütunlu"} diaqram, ${n} gün`, w: 194, h: 110, em: 9.5, art: <>
    {range(max / step + 1).map((i) => <g key={i}><path d={`M28 ${y(i * step)}H190`} stroke={i ? GRID : INK} strokeWidth={i ? 1 : 2} /><T x={24} y={y(i * step) + 3.5} s={10} a="end">{i * step}</T></g>)}
    <path d="M28 6V92" stroke={INK} strokeWidth="2" />
    {v.map((_, i) => <T key={i} x={x(i) + (kind === "line" ? 0 : half - 7)} y={105} s={10}>{DAYS[i]}</T>)}
    {kind === "bars" ? v.map((a, i) => <rect key={i} x={x(i) - 5} y={y(a)} width={half * 1.3} height={92 - y(a)} fill={i % 2 ? ORANGE : VIOLET} rx="2" />)
      : <><path d={`M${v.map((a, i) => `${x(i)} ${y(a)}`).join("L")}`} stroke={VIOLET} strokeWidth="3" fill="none" strokeLinejoin="round" />{v.map((a, i) => <circle key={i} cx={x(i)} cy={y(a)} r="4" fill={ORANGE} />)}</>}
  </> };
}

/** Measuring jug of 1000 ml */
const jug = (ml: number): Art => ({ label: "1 litrlik ölçü qabı", w: 90, h: 110, em: 4.5, art: <><rect x="12" y={102 - ml * 0.09} width="44" height={ml * 0.09} fill="#7dd3fc" /><path d="M10 6h48M12 6v96h44V6" {...line} />{range(10).map((i) => <path key={i} d={`M${i % 5 === 4 ? 40 : 46} ${93 - i * 9}H55`} stroke={INK} strokeWidth="1.500" />)}<T x={61} y={16} s={11} a="start">1 l</T><T x={61} y={61} s={11} a="start">500</T></> });
const thermometer = (t: number): Art => ({ label: "termometr", w: 70, h: 120, em: 3.6, art: <><rect x="18" y="4" width="14" height="98" rx="7" fill="#fff" stroke={INK} strokeWidth="2.500" /><rect x="22" y={92 - t * 2} width="6" height={t * 2 + 8} fill="#ef4444" /><circle cx="25" cy="106" r="11" fill="#ef4444" stroke={INK} strokeWidth="2.500" />{range(9).map((i) => <g key={i}><path d={`M34 ${92 - i * 10}h${i % 2 ? 4 : 8}`} stroke={INK} strokeWidth="1.500" />{i % 2 === 0 && <T x={45} y={96 - i * 10} s={11} a="start">{i * 5}</T>}</g>)}</> });
/** Ruler with a pencil that is so many centimetres and millimetres long */
const ruler = (cm: number, mm: number): Art => ({ label: "karandaş və xətkeş", w: 204, h: 58, em: 10, art: <><rect x="4" y="26" width="196" height="28" rx="3" fill="#fde68a" stroke="#b45309" strokeWidth="1.500" />{range(91).map((i) => <path key={i} d={`M${12 + i * 2} 26v${i % 10 ? (i % 5 ? 5 : 8) : 11}`} stroke={INK} strokeWidth={i % 10 ? 0.5 : 1} />)}{range(10).map((i) => <T key={i} x={12 + i * 20} y={49} s={10}>{i}</T>)}<path d={`M12 8h${cm * 20 + mm * 2 - 14}l14 7-14 7H12Z`} fill={VIOLET} /><path d={`M${12 + cm * 20 + mm * 2 - 14} 8l14 7-14 7Z`} fill="#fcd9b6" /><path d={`M${12 + cm * 20 + mm * 2 - 5} 12.500l5 2.500-5 2.500Z`} fill={INK} /></> });

/** Rectangle with its side lengths */
const rect = (a: number, b: number, unit: string): Art => { const w = a * 11, h = b * 11; return { label: `tərəfləri ${a} ${unit} və ${b} ${unit} olan düzbucaqlı`, w: w + 48, h: h + 24, em: (w + 48) / 21, art: <><rect x="4" y="4" width={w} height={h} fill={PALE} stroke={ROYAL} strokeWidth="3" /><T x={4 + w / 2} y={h + 20} s={13}>{a} {unit}</T><T x={w + 9} y={h / 2 + 8} s={13} a="start">{b} {unit}</T></> }; };
/** Coloured squares on squared paper */
const squares = (a: number, b: number, missing = 0): Art => ({ label: "damalı vərəqdə fiqur", w: (a + 2) * 12, h: (b + 2) * 12, em: (a + 2) / 1.6, art: <>{range(a * b).map((i) => (Math.floor(i / a) === 0 && i % a >= a - missing ? null : <rect key={i} x={12 + (i % a) * 12} y={12 + Math.floor(i / a) * 12} width="12" height="12" fill="#fdba74" />))}<path d={[...range(a + 3).map((i) => `M${i * 12} 0V${(b + 2) * 12}`), ...range(b + 3).map((i) => `M0 ${i * 12}H${(a + 2) * 12}`)].join("")} stroke="#93b4e8" strokeWidth="1" /></> });

const COLORS = ["#ef4444", "#facc15", "#22c55e", "#3b82f6"];
/** Bag with red, yellow, green and blue balls */
const bag = (n: number[]): Art => { const all = n.flatMap((k, i) => range(k).map(() => COLORS[i])); return { label: `torba: ${n.map((k, i) => (k ? `${k} ${["qırmızı", "sarı", "yaşıl", "göy"][i]}` : "")).filter(Boolean).join(", ")} top`, w: 100, h: 100, em: 4.6, art: <><path d="M34 12h32l-5 12q32 14 32 44 0 28-43 28T7 68q0-30 32-44Z" fill="#efe8fd" stroke={ROYAL} strokeWidth="3" strokeLinejoin="round" /><path d="M37 24h26" stroke={ORANGE} strokeWidth="5" strokeLinecap="round" />{all.map((c, i) => <circle key={i} cx={26 + (i % 4) * 16} cy={82 - Math.floor(i / 4) * 17} r="7.500" fill={c} stroke={INK} strokeWidth="1.500" />)}</> }; };
/** Balance with boxes on both sides */
const scales = (left: string[], right: string[]): Art => { const box = (list: string[], cx: number) => list.map((t, i) => <g key={i}><rect x={cx - list.length * 14 + i * 28 + 1} y="22" width="26" height="24" rx="4" fill={/^\d/.test(t) ? "#bfdbfe" : "#fdba74"} stroke={INK} strokeWidth="2" /><T x={cx - list.length * 14 + i * 28 + 14} y={39} s={13}>{t}</T></g>); return { label: `tərəzi: ${left.join(" və ")} bərabərdir ${right.join(" və ")}`, w: 180, h: 92, em: 8, art: <>{box(left, 45)}{box(right, 135)}<path d="M8 48h74M98 48h74M45 48v14h90V48M90 62v22M70 86h40" {...line} /></> }; };

/** x + 3 = 5 on a balance. Step 1: the task, step 2: three cubes leave both sides, step 3: x and two cubes are left */
function balance(step: number): Art {
  const cube = (x: number, i: number, out: boolean) => { const y = 38 - i * 9; return <g key={`${x}-${i}`} opacity={out ? 0.75 : 1}><rect x={x} y={y} width="9" height="9" rx="1.5" fill={out ? "#fecaca" : "#93c5fd"} stroke={out ? "#dc2626" : "#1d4ed8"} strokeWidth="1.5" strokeDasharray={out ? "2.5 1.5" : undefined} />{out && <path d={`M${x + 1.5} ${y + 1.5}l6 6m0-6-6 6`} stroke="#dc2626" strokeWidth="1.5" />}</g>; };
  const three = (x: number) => step < 3 && range(3).map((i) => cube(x, i, step === 2));
  return { label: ["tərəzi: x və 3 kub 5 kuba bərabərdir", "tərəzinin hər iki gözündən 3 kub götürülür", "tərəzi: x 2 kuba bərabərdir"][step - 1], w: 140, h: 82, em: 4.4, art: <>
    <path d="M19 47q-6-14 5-20l-3-6h16l-3 6q11 6 5 20Z" fill="#fdba74" stroke={INK} strokeWidth="2" strokeLinejoin="round" /><T x={29} y={42} s={14}>x</T>
    {three(44)}{three(89)}{range(2).map((i) => cube(step < 3 ? 103 : 99, i, false))}
    <path d="M10 48h50M80 48h50M35 48v7h70v-7M70 55v13M54 70h32" {...line} strokeWidth={2.5} />
  </> };
}

/** Balance with a whole expression on the left and its value on the right */
const equation = (left: string, right: string): Art => ({ label: `tərəzi: ${left} bərabərdir ${right}`, w: 180, h: 92, em: 4.6, art: <><rect x="10" y="19" width="70" height="27" rx="5" fill="#fdba74" stroke={INK} strokeWidth="2" /><T x={45} y={38} s={17}>{left}</T><rect x="115" y="19" width="40" height="27" rx="5" fill="#bfdbfe" stroke={INK} strokeWidth="2" /><T x={135} y={38} s={17}>{right}</T><path d="M8 48h74M98 48h74M45 48v14h90V48M90 62v22M70 86h40" {...line} /></> });
const RULES = [["x + 4", "6"], ["x − 5", "2"], ["10 − x", "3"]];

const shape = (label: string, d: string, extra?: ReactNode): Art => ({ label, w: 100, h: 80, em: 3.6, art: <><path d={d} fill={PALE} stroke={ROYAL} strokeWidth="3" strokeLinejoin="round" />{extra}</> });
const solid = (label: string, art: ReactNode): Art => ({ label, w: 100, h: 100, em: 3.8, art: <g stroke={INK} strokeWidth="2.500" strokeLinejoin="round" fill="#a7f3d0">{art}</g> });
const hidden = (d: string) => <path d={d} fill="none" strokeDasharray="4 4" strokeWidth="1.800" />;
const ELL = "M0 0h14v14h14v14H0Z";
const move = (label: string, second: ReactNode, axis: boolean): Art => ({ label, w: 110, h: 60, em: 5.4, art: <><path d={ELL} transform="translate(12 16)" fill={VIOLET} />{second}{axis && <path d="M55 4v52" stroke={ORANGE} strokeWidth="2.500" strokeDasharray="5 4" />}</> });
const lines = (label: string, d: string, extra?: ReactNode): Art => ({ label, w: 100, h: 70, em: 4.2, art: <><path d={d} stroke={BLUE} strokeWidth="4" strokeLinecap="round" fill="none" />{extra}</> });

const FIXED: Record<string, Art> = {
  duz_paralel: lines("paralel düz xətlər", "M8 22H92M8 48H92"),
  duz_kesisen: lines("kəsişən düz xətlər", "M10 14 90 56M14 60 82 8", <circle cx="50.500" cy="33.500" r="4.500" fill={ORANGE} />),
  duz_perpen: lines("perpendikulyar düz xətlər", "M8 38H92M48 6V66", <path d="M48 28h10v10" stroke={ORANGE} strokeWidth="2.500" fill="none" />),
  uc_beraber: shape("bərabərtərəfli üçbucaq", "M50 6 90 75H10Z", <path d="m26 38 8 5M74 38l-8 5M50 71v8" stroke={ORANGE} strokeWidth="3" />),
  uc_yanli: shape("bərabəryanlı üçbucaq", "M50 4 74 76H26Z", <path d="m34 38 8 3M66 38l-8 3" stroke={ORANGE} strokeWidth="3" />),
  uc_muxtelif: shape("müxtəliftərəfli üçbucaq", "M66 14 94 72H6Z"),
  uc_duz: shape("düzbucaqlı üçbucaq", "M20 8V72H88Z", <path d="M20 60h12v12" stroke={ORANGE} strokeWidth="2.500" fill="none" />),
  uc_iti: shape("itibucaqlı üçbucaq", "M46 6 86 72H14Z"),
  uc_kor: shape("korbucaqlı üçbucaq", "M8 20 44 70H94Z", <path d="M37 60q9-7 19 10" stroke={ORANGE} strokeWidth="2.500" fill="none" />),
  f_kvadrat: shape("kvadrat", "M20 10h60v60H20Z"), f_duzbucaqli: shape("düzbucaqlı", "M6 20h88v42H6Z"), f_romb: shape("romb", "M50 4 80 40 50 76 20 40Z"),
  f_paralel: shape("paraleloqram", "M28 16h66L72 64H6Z"), f_trapesiya: shape("trapesiya", "M32 14h36l26 52H6Z"), f_ucbucaq: shape("üçbucaq", "M50 6 90 74H10Z"),
  f_besbucaqli: shape("beşbucaqlı", "M50 4 88 32 73 76H27L12 32Z"), f_daire: shape("dairə", "M50 5a35 35 0 1 0 .1 0Z"),
  kub: solid("kub", <><path d="M14 34h52v52H14Z" /><path d="m14 34 20-20h52L66 34Z" fill="#d1fae5" /><path d="m66 34 20-20v52L66 86Z" fill="#6ee7b7" /></>),
  kuboid: solid("kuboid", <><path d="M6 46h66v34H6Z" /><path d="m6 46 20-18h66L72 46Z" fill="#d1fae5" /><path d="m72 46 20-18v34L72 80Z" fill="#6ee7b7" /></>),
  silindr: solid("silindr", <><path d="M24 22v56a26 10 0 0 0 52 0V22Z" /><ellipse cx="50" cy="22" rx="26" ry="10" fill="#d1fae5" /></>),
  konus: solid("konus", <><path d="M50 8 22 80a28 10 0 0 0 56 0Z" />{hidden("M22 80a28 10 0 0 1 56 0")}</>),
  kure: solid("kürə", <><circle cx="50" cy="50" r="38" />{hidden("M12 50a38 12 0 0 1 76 0")}<path d="M12 50a38 12 0 0 0 76 0" fill="none" /></>),
  pir_uc: solid("üçbucaqlı piramida", <><path d="M50 8 14 74 58 92Z" /><path d="M50 8 58 92 88 66Z" fill="#6ee7b7" />{hidden("M14 74 88 66")}</>),
  pir_dord: solid("dördbucaqlı piramida", <><path d="M52 8 8 74 62 90Z" /><path d="M52 8 62 90 94 64Z" fill="#6ee7b7" />{hidden("M8 74 42 54 94 64M42 54 52 8")}</>),
  pir_bes: solid("beşbucaqlı piramida", <><path d="M50 6 10 66 32 90 72 90Z" /><path d="M50 6 72 90 92 66Z" fill="#6ee7b7" /><path d="M50 6 32 90" fill="none" />{hidden("M10 66 50 54 92 66M50 54V6")}</>),
  pr_uc: solid("üçbucaqlı prizma", <><path d="M12 30 44 42V92L12 78Z" /><path d="M44 42 86 26V76L44 92Z" fill="#6ee7b7" /><path d="M12 30 86 26 44 42Z" fill="#d1fae5" />{hidden("M12 78 86 76")}</>),
  pr_bes: solid("beşbucaqlı prizma", <><path d="M14 24 32 36V92L14 78Z" /><path d="M32 36h36v56H32Z" /><path d="M68 36 86 24v54L68 92Z" fill="#6ee7b7" /><path d="M14 24 50 10 86 24 68 36H32Z" fill="#d1fae5" />{hidden("M14 78 50 66 86 78M50 66V10")}</>),
  guzgu: move("fiqur və onun güzgü əksi", <path d={ELL} transform="matrix(-1 0 0 1 98 16)" fill={VIOLET} />, true),
  yerdeyisme: move("fiqur və onun sürüşdürülmüş şəkli", <><path d={ELL} transform="translate(72 16)" fill={VIOLET} /><path d="M46 30h20m-5-4 5 4-5 4" stroke={ORANGE} strokeWidth="2.500" fill="none" /></>, false),
  ox_urek: shape("ürək, ortasından düz xətt keçir", "M50 24C40 2 10 8 14 34 18 54 40 62 50 74 60 62 82 54 86 34 90 8 60 2 50 24Z", <path d="M50 2v76" stroke={ORANGE} strokeWidth="3" strokeDasharray="6 4" />),
  ox_sehv: shape("düzbucaqlı, bir küncündən o birinə düz xətt keçir", "M6 18h88v44H6Z", <path d="M6 18 94 62" stroke={ORANGE} strokeWidth="3" strokeDasharray="6 4" />),
  ox_kvadrat: shape("4 simmetriya oxu olan kvadrat", "M16 6h68v68H16Z", <path d="M50 2v76M12 40h76M16 6l68 68M84 6 16 74" stroke={ORANGE} strokeWidth="2.500" strokeDasharray="6 4" />),
  simmetrik_deyil: shape("simmetriya oxu olmayan fiqur", "M14 60h34V30H36L58 8 80 30H68v44H14Z"),
};

/** Drawing for a name like saat_7_20, or nothing when it is not a mathematics drawing */
export function mathArt(name: string): Art | undefined {
  if (Object.hasOwn(FIXED, name)) return FIXED[name];
  const [kind, ...p] = name.split("_"), v = p.map(Number);
  switch (kind) {
    case "blok": return blocks(v[0], v[1], v[2]);
    // alt_a_245_127 shows the task, alth_a_245_127_372 also the result
    case "alt": return column(p[0], p.slice(1));
    case "alth": return column(p[0], p.slice(1, -1), p.at(-1));
    case "bolme": return division(v[0], v[1]);
    case "cerge": return dots(v[0], v[1], v[2]);
    case "aile": return family(p[0], p[1], p[2]);
    case "ox": return numberLine(v[0], v[1], v[2]);
    case "kesr": return pie(v[0], v[1]);
    case "zolaq": return bar(v[0], v[1]);
    case "k": return fraction(p[0], p[1]);
    case "qrup": return group(v[0], v[1]);
    case "saat": return clock(v[0], v[1]);
    case "xetti": return chart("line", v);
    case "sutun": return chart("bars", v);
    case "qab": return jug(v[0]);
    case "termo": return thermometer(v[0]);
    case "xetkes": return ruler(v[0], v[1]);
    case "olcu": return rect(v[0], v[1], p[2] ?? "sm");
    case "dama": return squares(v[0], v[1], v[2]);
    case "torba": return bag(v);
    case "tenlik": return balance(v[0]);
    case "qayda": return equation(RULES[v[0] - 1][0], RULES[v[0] - 1][1]);
    // terezi_x_3_e_10: x and 3 on the left, 10 on the right
    case "terezi": { const e = p.indexOf("e"); return scales(p.slice(0, e), p.slice(e + 1)); }
    default: return undefined;
  }
}
