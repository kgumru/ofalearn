import type { ReactNode } from "react";
import type { SubjectId } from "@/types/content";

const glyph = (d: string) => <path d={d} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />;
const letters = (t: string, size: number) => <text x="16" y="16" dy=".36em" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="600" fontSize={size} fill="currentColor">{t}</text>;

const LOOK: Record<SubjectId, { bg: string; art: ReactNode }> = {
  azdili: { bg: "from-[#f472b6] to-bubble-deep text-white", art: letters("Əə", 17) },
  riyaziyyat: { bg: "from-violet to-royal-deep text-white", art: glyph("M9 5v8M5 9h8M19 9h8M20 20l6 6M26 20l-6 6M5 23h8M9 19.500h.01M9 26.500h.01") },
  ingilis: { bg: "from-[#60a5fa] to-sky-deep text-white", art: letters("Abc", 15) },
  heyat: { bg: "from-[#fcd34d] to-[#f59e0b] text-ink", art: glyph("M16 26C8 20.500 5 16.500 5 12a5.500 5.500 0 0 1 11-1.500A5.500 5.500 0 0 1 27 12c0 4.500-3 8.500-11 14ZM10.500 16H14l1.500-3 2 5.500 1.500-2.500h2.500") },
  tebiet: { bg: "from-[#34d399] to-fresh-deep text-white", art: glyph("M7 25C6 13 13 6 26 6c0 13-6 19-16 18M7 27c2-7 6-11 12-14") },
  informatika: { bg: "from-[#6366f1] to-[#312e81] text-white", art: glyph("M5 7h22v14H5ZM12 26h8M16 21v5M12.500 11 9.500 14l3 3M19.500 11l3 3-3 3") },
  mentiq: { bg: "from-bubble to-violet text-white", art: glyph("M6 11h6c-2-5 6-5 4 0h6v6c5-2 5 6 0 4v5H6Z") },
};

export const SubjectIcon = ({ id, size = 64 }: { id: SubjectId; size?: number }) => (
  <span className={`grid shrink-0 place-items-center rounded-[28%] bg-linear-to-br ${LOOK[id].bg}`} style={{ width: size, height: size }} aria-hidden="true">
    <svg width={size * 0.7} height={size * 0.7} viewBox="0 0 32 32">{LOOK[id].art}</svg>
  </span>
);
