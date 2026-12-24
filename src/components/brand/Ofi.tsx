import { useId } from "react";
import { OfiHat } from "./OfiHat";

export type OfiMood = "happy" | "wow" | "think" | "kind";

/** Ear, joint and body shade for each colour in the wardrobe */
const COLORS: Record<string, { ear: [string, string]; joint: [string, string]; shade: string }> = {
  mavi: { ear: ["#5cb8ff", "#2169de"], joint: ["#2f5fb8", "#122a63"], shade: "#c3c1ec" },
  benovseyi: { ear: ["#b794f6", "#6d28d9"], joint: ["#7c3aed", "#43148f"], shade: "#cdb8f2" },
  cehrayi: { ear: ["#f9a8d4", "#db2777"], joint: ["#ec4899", "#9d174d"], shade: "#f3bdd8" },
  yasil: { ear: ["#6ee7b7", "#059669"], joint: ["#10b981", "#065f46"], shade: "#b3e3d0" },
  qizili: { ear: ["#fde68a", "#f59e0b"], joint: ["#f59e0b", "#92400e"], shade: "#f3dc9f" },
};

/** Ofi, the robot guide: white body, dark visor, bright eyes, star on the chest. */
export function Ofi({ size = 180, mood = "happy", still = false, color = "mavi", hat = "yox", className = "" }: { size?: number; mood?: OfiMood; still?: boolean; color?: string; hat?: string; className?: string }) {
  const c = COLORS[color] ?? COLORS.mavi;
  const id = useId();
  const u = (n: string) => `url(#${id}${n})`;
  const cyan = "#4cc9f8";
  return (
    <svg width={size} height={size * 1.08} viewBox="0 0 240 260" className={`overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}w`} x1=".2" y1="0" x2=".7" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".55" stopColor="#f1effc" /><stop offset="1" stopColor={c.shade} /></linearGradient>
        <linearGradient id={`${id}n`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c.joint[0]} /><stop offset="1" stopColor={c.joint[1]} /></linearGradient>
        <linearGradient id={`${id}v`} x1=".1" y1="0" x2=".8" y2="1"><stop offset="0" stopColor="#22315f" /><stop offset=".35" stopColor="#0c1436" /><stop offset="1" stopColor="#070b22" /></linearGradient>
        <radialGradient id={`${id}e`}><stop offset="0" stopColor="#d5f3ff" /><stop offset=".45" stopColor={c.ear[0]} /><stop offset="1" stopColor={c.ear[1]} /></radialGradient>
        <radialGradient id={`${id}b`} cx=".35" cy=".3"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#c4f0fb" /><stop offset="1" stopColor="#79cdea" /></radialGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stopColor="#ffd54f" /><stop offset="1" stopColor="#f9a81a" /></linearGradient>
      </defs>
      <ellipse cx="120" cy="250" rx="58" ry="7" fill="#5b21b6" opacity=".14" />
      <g className={still ? undefined : "ofi-body"}>
        {/* antenna */}
        {hat === "yox" && <><path d="M133 40 145 21" stroke={u("n")} strokeWidth="7" strokeLinecap="round" /><circle cx="149" cy="15" r="13" fill={u("b")} stroke="#8fd6ee" strokeWidth="1.500" /></>}
        {/* far arm, resting */}
        <path d="M172 170c20 5 31 22 27 44" fill="none" stroke={u("w")} strokeWidth="25" strokeLinecap="round" />
        <path d="m191 204 16 3" stroke={u("n")} strokeWidth="9" strokeLinecap="round" />
        <circle cx="196" cy="224" r="14" fill={u("w")} stroke="#b9b6e6" strokeWidth="1.500" />
        {/* body */}
        <path d="M120 152c36 0 54 18 56 46 2 32-14 48-56 48s-58-16-56-48c2-28 20-46 56-46Z" fill={u("w")} stroke="#c5c3ec" strokeWidth="1.500" />
        <path d="M98 153c14 8 30 8 44 0v-9H98Z" fill={u("n")} />
        <circle cx="170" cy="172" r="15" fill={u("n")} />
        <g transform="translate(97 173) scale(.46)"><path d="M50 9c3 0 5 2 6.500 5l9 18 20 3c7 1 9.500 8 4.500 13L75.500 62l3.500 20c1 7-5 11-11 8L50 80.500 32 90c-6 3-12-1-11-8l3.500-20L10 48c-5-5-2.500-12 4.500-13l20-3 9-18C45 11 47 9 50 9Z" fill={u("s")} stroke="#ee9a12" strokeWidth="3" /></g>
        {/* near arm, thumb up */}
        <g className={still ? undefined : "ofi-arm"}>
          <path d="M70 176c-16 8-28 4-34-10" fill="none" stroke={u("w")} strokeWidth="24" strokeLinecap="round" />
          <circle cx="71" cy="173" r="15" fill={u("n")} />
          <path d="m28 163 16-5" stroke={u("n")} strokeWidth="9" strokeLinecap="round" />
          <path d="M22 138c0-8 5-11 12-11l1-16c1-8 13-8 13 1v16c7 2 9 8 7 16-2 9-8 13-17 13-11 0-16-7-16-19Z" fill={u("w")} stroke="#aeb0e2" strokeWidth="1.500" />
          <path d="M23 138h12M23.500 146h11" stroke="#b4b4e4" strokeWidth="2" strokeLinecap="round" />
        </g>
        {/* head */}
        <ellipse cx="38" cy="92" rx="10" ry="23" fill={u("e")} />
        <path d="M120 33c52 0 82 20 82 60 0 38-30 57-82 57s-84-19-84-57c0-40 32-60 84-60Z" fill={u("w")} stroke="#c5c3ec" strokeWidth="1.500" />
        <path d="M100 37c10-9 42-9 50 2-14-3-36-4-50-2Z" fill={u("n")} />
        <ellipse cx="193" cy="93" rx="17" ry="25" fill="#e8f4ff" stroke="#b7cdf4" strokeWidth="1.500" /><ellipse cx="195" cy="93" rx="13" ry="20" fill={u("e")} /><ellipse cx="196" cy="93" rx="6" ry="10" fill="none" stroke="#e5f6ff" strokeWidth="3" />
        <path d="M105 53c40 0 62 9 62 40 0 29-22 39-62 39-38 0-59-10-59-39 0-31 21-40 59-40Z" fill={u("v")} stroke="#cfcdf0" strokeWidth="3" />
        <path d="M62 71c7-8 20-10 36-11" fill="none" stroke="#7f92cc" strokeWidth="5" strokeLinecap="round" opacity=".55" />
        <OfiHat id={hat} />
        {/* face */}
        <g className={still || mood === "wow" ? undefined : "ofi-eyes"}>
          {[78, 132].map((x) =>
            mood === "wow" ? <g key={x} transform={`translate(${x - 14} 76) scale(.28)`}><path d="M50 9c3 0 5 2 6.500 5l9 18 20 3c7 1 9.500 8 4.500 13L75.500 62l3.500 20c1 7-5 11-11 8L50 80.500 32 90c-6 3-12-1-11-8l3.500-20L10 48c-5-5-2.500-12 4.500-13l20-3 9-18C45 11 47 9 50 9Z" fill="#ffd54f" /></g>
              : mood === "think" ? <g key={x}><circle cx={x} cy="90" r="10" fill={cyan} /><circle cx={x + 3} cy="86" r="4" fill="#0c1436" /></g>
              : mood === "kind" ? <g key={x}><circle cx={x} cy="90" r="9.500" fill={cyan} /><circle cx={x + 3} cy="87" r="3" fill="#eafaff" /></g>
              : <path key={x} d={`M${x - 11} 95q11-19 22 0`} fill="none" stroke={cyan} strokeWidth="8" strokeLinecap="round" />)}
        </g>
        {mood === "wow" ? <path d="M94 107h22q-1 14-11 14t-11-14Z" fill={cyan} /> : mood === "think" ? <path d="M97 113h15" stroke={cyan} strokeWidth="5" strokeLinecap="round" /> : <path d="M94 109q11 10 22 0" fill="none" stroke={cyan} strokeWidth="5.500" strokeLinecap="round" />}
      </g>
    </svg>
  );
}
