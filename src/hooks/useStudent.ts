import { useMemo, useSyncExternalStore } from "react";
import { studentService } from "@/services/student";
import { balanceOf, levelOf, summarize } from "@/utils/rewards";

/** Saved data plus everything worked out from it */
export function useStudent() {
  const state = useSyncExternalStore(studentService.subscribe, studentService.get);
  return useMemo(() => {
    const summary = summarize(state.events);
    return { ...state, summary, level: levelOf(summary.stars), balance: balanceOf(summary.stars, state.owned) };
  }, [state]);
}
