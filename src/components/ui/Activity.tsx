import { Star } from "@/components/brand/Star";
import type { StudentEvent } from "@/types/student";
import { historyOf, lastWeek } from "@/utils/progress";
import { Icon } from "./Icon";

export const WeekStars = ({ events }: { events: StudentEvent[] }) => (
  <ol className="grid grid-cols-7 text-center">
    {lastWeek(events, Date.now()).map((d) => <li key={d.label} className="grid justify-items-center gap-1"><Star size={34} off={!d.count} /><span className={`text-sm ${d.today ? "font-extrabold text-royal" : "text-soft"}`}>{d.label}</span><span className="text-xs text-soft">{d.count || ""}<span className="sr-only"> fəaliyyət</span></span></li>)}
  </ol>
);

export const HistoryList = ({ events, count }: { events: StudentEvent[]; count: number }) => (
  <ul className="grid gap-1">
    {historyOf(events, count).map((h, i) => <li key={i} className="flex items-center gap-3 rounded-2xl py-2"><span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-panel text-royal"><Icon name={h.icon} /></span><span className="min-w-0 flex-1"><span className="block font-bold">{h.title}</span><span className="text-sm text-soft">{h.note}</span></span><time className="text-right text-sm text-soft">{h.when}</time></li>)}
  </ul>
);
