import { useId } from "react";

const STAR = "M50 9c3 0 5 2 6.500 5l9 18 20 3c7 1 9.500 8 4.500 13L75.500 62l3.500 20c1 7-5 11-11 8L50 80.500 32 90c-6 3-12-1-11-8l3.500-20L10 48c-5-5-2.500-12 4.500-13l20-3 9-18C45 11 47 9 50 9Z";

/** Open purple book with a shooting star */
export function LogoIcon({ size = 48, light = false }: { size?: number; light?: boolean }) {
  const id = useId();
  const page = light ? "#ffffff" : `url(#${id}p)`;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}p`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9b5cf6" /><stop offset="1" stopColor="#6d28d9" /></linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stopColor="#ffd54f" /><stop offset="1" stopColor="#f9a81a" /></linearGradient>
      </defs>
      {/* cover */}
      <path d="M8 58c0-4 3-6 7-6l45 14 45-14c4 0 7 2 7 6v38c0 4-3 6-7 6-18-1-31 2-39 10-4 3-8 3-12 0-8-8-21-11-39-10-4 0-7-2-7-6Z" fill={light ? "#d9c8fb" : "#43148f"} />
      {/* pages */}
      <path d="M60 104c-9-9-23-13-40-12-3 0-5-2-5-5V52c0-3 2-5 5-5 18-1 32 4 40 16Z" fill={page} />
      <path d="M60 104c9-9 23-13 40-12 3 0 5-2 5-5V52c0-3-2-5-5-5-18-1-32 4-40 16Z" fill={page} />
      <path d="M60 64v39" stroke={light ? "#b79af0" : "#4c1d95"} strokeWidth="3" strokeLinecap="round" />
      <path d="M23 82c13-.500 24 2 33 9M97 82c-13-.500-24 2-33 9" fill="none" stroke={light ? "#c9b3f5" : "#5b21b6"} strokeWidth="4" strokeLinecap="round" />
      {/* shooting star */}
      <path d="M50 50c0-17 8-28 24-32l5 9c-13 3-21 10-29 23Z" fill="#fbbf24" />
      <g transform="translate(66 -3) scale(.42)"><path d={STAR} fill={`url(#${id}s)`} stroke="#ee9a12" strokeWidth="4" strokeLinejoin="round" /></g>
      <path d="m32 16 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill={light ? "#fff" : "#6d4bd8"} />
    </svg>
  );
}

/** Wordmark with the shooting star; `dark` is the version for purple grounds */
export function Logo({ height = 56, dark = false, icon = true }: { height?: number; dark?: boolean; icon?: boolean }) {
  const id = useId();
  return (
    <span className="inline-flex items-center gap-1.5" role="img" aria-label="Ofa Learns">
      {icon && <LogoIcon size={height * 0.95} light={dark} />}
      <svg height={height} viewBox="0 0 332 104" data-wordmark aria-hidden="true">
        <defs><linearGradient id={id} x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stopColor="#ffd54f" /><stop offset="1" stopColor="#f9a81a" /></linearGradient></defs>
        <text x="2" y="93" fontFamily="var(--font-display)" fontWeight="600" fontSize="66" letterSpacing="-1" strokeWidth="2.500" strokeLinejoin="round" paintOrder="stroke">
          <tspan fill={dark ? "#fff" : "#43148f"} stroke={dark ? "#fff" : "#43148f"}>Ofa</tspan>
          <tspan dx="11" fill={dark ? "#fff" : "#1673e6"} stroke={dark ? "#fff" : "#1673e6"}>Learns</tspan>
        </text>
        <path d="M70 37C96 15 136 6 178 13l1 11C140 18 104 22 72 39c-2 1-3-1-2-2Z" fill="#fbbf24" />
        <g transform="translate(164 -4) rotate(8 24 24) scale(.52)"><path d={STAR} fill={`url(#${id})`} stroke="#ee9a12" strokeWidth="3.500" strokeLinejoin="round" /></g>
      </svg>
    </span>
  );
}
