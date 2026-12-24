import { useId } from "react";

const SHAPE = "M50 9c3 0 5 2 6.500 5l9 18 20 3c7 1 9.500 8 4.500 13L75.500 62l3.500 20c1 7-5 11-11 8L50 80.500 32 90c-6 3-12-1-11-8l3.500-20L10 48c-5-5-2.500-12 4.500-13l20-3 9-18C45 11 47 9 50 9Z";

/** Brand star. `face` gives the smiling version, `off` the not-yet-earned one. */
export function Star({ size = 24, face = false, off = false, className }: { size?: number; face?: boolean; off?: boolean; className?: string }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0.2" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor={off ? "#ece4f7" : "#ffd54f"} />
          <stop offset="1" stopColor={off ? "#d8cbea" : "#f9a81a"} />
        </linearGradient>
      </defs>
      <path d={SHAPE} fill={`url(#${id})`} stroke={off ? "#cfc0e6" : "#ee9a12"} strokeWidth="3" strokeLinejoin="round" />
      {!off && <path d="M45 22 38.500 36M26 41l-7 1.500" stroke="#fff3c4" strokeWidth="5" strokeLinecap="round" />}
      {face && !off && (
        <g>
          <ellipse cx="39" cy="50" rx="4" ry="5.500" fill="#43148f" /><ellipse cx="61" cy="50" rx="4" ry="5.500" fill="#43148f" />
          <path d="M41 59q9 5 18 0-1 12-9 12t-9-12Z" fill="#7a1640" stroke="#43148f" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="30" cy="58" r="4.500" fill="#f97363" opacity=".55" /><circle cx="70" cy="58" r="4.500" fill="#f97363" opacity=".55" />
        </g>
      )}
    </svg>
  );
}
