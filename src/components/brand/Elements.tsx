import { useId } from "react";
import castle from "@/assets/scenes/castle.jpg";
import island from "@/assets/scenes/island.jpg";
import signpost from "@/assets/scenes/signpost.jpg";
import space from "@/assets/scenes/space.jpg";

export function Rocket({ size = 96 }: { size?: number }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#c9cdf6" /></linearGradient>
        <linearGradient id={`${id}p`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8b5cf6" /><stop offset="1" stopColor="#4c1d95" /></linearGradient>
      </defs>
      <g transform="rotate(38 60 60)">
        <path d="M46 90c-4 14 6 18 14 30 8-12 18-16 14-30Z" fill="#f97316" /><path d="M52 90c-1 9 4 12 8 19 4-7 9-10 8-19Z" fill="#fde047" />
        <path d="M42 56C26 64 22 78 24 94l20-10ZM78 56c16 8 20 22 18 38L76 84Z" fill={`url(#${id}p)`} />
        <path d="M60 4c20 18 26 50 18 86H42C34 54 40 22 60 4Z" fill={`url(#${id}b)`} /><path d="M60 4c9 8 15 18 18 30H42C45 22 51 12 60 4Z" fill={`url(#${id}p)`} />
        <circle cx="60" cy="54" r="12" fill="#312e81" /><circle cx="60" cy="54" r="8" fill="#38bdf8" /><circle cx="57" cy="51" r="3" fill="#e0f7ff" />
        <path d="M60 74v24" stroke="#fbbf24" strokeWidth="7" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function Trophy({ size = 96 }: { size?: number }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd95a" /><stop offset="1" stopColor="#f59e0b" /></linearGradient></defs>
      <path d="M32 26H16c-2 24 8 34 24 36M88 26h16c2 24-8 34-24 36" fill="none" stroke="#f5a614" strokeWidth="8" strokeLinecap="round" />
      <path d="M28 14h64c1 36-8 60-32 60S27 50 28 14Z" fill={`url(#${id})`} stroke="#e08e0b" strokeWidth="2" /><ellipse cx="60" cy="15" rx="32" ry="6" fill="#d97706" />
      <path d="M54 72h12l3 18H51Z" fill="#f5a614" /><path d="M38 90h44l5 18H33Z" fill="#7c2d12" /><rect x="50" y="95" width="20" height="7" rx="2" fill="#fbbf24" />
      <path d="m60 28 5 10 11 1.500-8 8 2 11-10-5-10 5 2-11-8-8 11-1.500Z" fill="#fff3c4" />
    </svg>
  );
}

export const SCENES = { castle, island, signpost, space };
export type SceneName = keyof typeof SCENES;

/** Yellow and purple waves from the bottom of the brand sheet */
export const Waves = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className={`block h-14 w-full sm:h-20 ${className}`} aria-hidden="true">
    <path d="M0 26C160-6 300 10 470 40s330 24 520-4 320-26 450-12v66H0Z" fill="#fbbf24" />
    <path d="M0 44c150-26 280-24 440 4s300 34 500 6 330-34 500-22v58H0Z" fill="#5b21b6" />
  </svg>
);
