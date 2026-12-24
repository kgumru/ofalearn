import type { Look, StudentState } from "../../types/student.ts";
import { balanceOf, ITEMS, levelOf, owns, PLACES, summarize } from "../../utils/rewards.ts";

/** The item, if the child can buy it now */
export function canBuy(s: StudentState, id: string) {
  const item = ITEMS.find((i) => i.id === id);
  return item && !owns(s.owned, id) && balanceOf(summarize(s.events).stars, s.owned) >= item.price ? item : null;
}

export function canWear(s: StudentState, change: Partial<Look>) {
  const level = levelOf(summarize(s.events).stars).level;
  return [change.color, change.hat].every((id) => id === undefined || owns(s.owned, id))
    && (change.place === undefined || PLACES.some((p) => p.id === change.place && p.level <= level));
}
