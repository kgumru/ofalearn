import type { ReactNode } from "react";

const TONE = { white: "bg-white shadow-soft", panel: "bg-panel", royal: "bg-linear-to-br from-violet to-royal-deep text-white" };

export const Card = ({ tone = "white", className = "", children }: { tone?: keyof typeof TONE; className?: string; children: ReactNode }) => (
  <div className={`rounded-card p-5 sm:p-6 ${TONE[tone]} ${className}`}>{children}</div>
);

const CHIP = { royal: "bg-royal/12 text-royal", sky: "bg-sky/15 text-sky-deep", sunny: "bg-sunny/30 text-[#7a4b00]", bubble: "bg-bubble/15 text-bubble-deep", fresh: "bg-fresh/15 text-fresh-deep" };
export type ChipTone = keyof typeof CHIP;
export const Chip = ({ tone = "royal", children }: { tone?: ChipTone; children: ReactNode }) => (
  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-extrabold ${CHIP[tone]}`}>{children}</span>
);

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const v = Math.round(Math.min(100, Math.max(0, value)));
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} className="h-3.5 overflow-hidden rounded-full bg-line">
      <div className="h-full rounded-full bg-linear-to-r from-royal to-sky transition-[width] duration-500" style={{ width: `${v}%` }} />
    </div>
  );
}
