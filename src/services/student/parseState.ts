import { AVATARS, GAME_IDS, type StudentEvent, type StudentState } from "../../types/student.ts";
import { DEFAULT_LOOK, ITEMS, owns, PLACES } from "../../utils/rewards.ts";

export const EMPTY: StudentState = { profile: null, events: [], owned: [], look: DEFAULT_LOOK };

const count = (x: unknown, max: number): x is number => typeof x === "number" && Number.isInteger(x) && x >= 0 && x <= max;

export function isEvent(e: any): e is StudentEvent {
  if (!e || typeof e.ref !== "string" || typeof e.at !== "number") return false;
  if (e.kind === "quiz") return count(e.total, 50) && e.total > 0 && count(e.score, e.total);
  if (e.kind === "game") return GAME_IDS.includes(e.ref) && count(e.score, 20);
  return e.kind === "read" || e.kind === "practice" || e.kind === "talk";
}

/** Reads saved data defensively: anything damaged is dropped rather than breaking the page. */
export function parseState(raw: string | null): StudentState {
  try {
    const d = JSON.parse(raw ?? "null");
    if (!d || typeof d !== "object") return EMPTY;
    const p = d.profile;
    const owned = Array.isArray(d.owned) ? ITEMS.filter((i) => d.owned.includes(i.id)).map((i) => i.id) : [];
    const worn = (kind: "color" | "hat", fallback: string) => ITEMS.find((i) => i.kind === kind && i.id === d.look?.[kind] && owns(owned, i.id))?.id ?? fallback;
    return {
      profile: p && typeof p.name === "string" && p.name.trim() ? { name: p.name.slice(0, 20), avatar: AVATARS.includes(p.avatar) ? p.avatar : "qiz", grade: 3 } : null,
      events: Array.isArray(d.events) ? d.events.filter(isEvent) : [],
      owned,
      look: { color: worn("color", DEFAULT_LOOK.color), hat: worn("hat", DEFAULT_LOOK.hat), place: PLACES.find((x) => x.id === d.look?.place)?.id ?? DEFAULT_LOOK.place },
    };
  } catch {
    return EMPTY;
  }
}
