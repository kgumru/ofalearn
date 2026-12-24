import type { NewEvent, StudentService, StudentState } from "../../types/student.ts";
import { canBuy, canWear } from "./rules.ts";
import { EMPTY, parseState } from "./parseState.ts";

const KEY = "ofa-learn:student:v1";
const ALWAYS_READY = { ready: true, offline: false, waiting: 0 };

/** Keeps the student's data in this browser only. Nothing is sent anywhere. */
export function createLocalStudentService(): StudentService & { /** Deletes everything about the child from this device */ reset(): void } {
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  let state = parseState(read());
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((l) => l());
  const set = (next: StudentState) => {
    state = next;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage blocked: works until the page closes */ }
    emit();
  };
  window.addEventListener("storage", (e) => {
    if (e.key === KEY || e.key === null) { state = parseState(read()); emit(); }
  });
  return {
    get: () => state,
    subscribe: (l) => { listeners.add(l); return () => listeners.delete(l); },
    saveProfile: (profile) => set({ ...state, profile }),
    addEvent: (event: NewEvent) => set({ ...state, events: [...state.events, { ...event, at: Date.now() }] }),
    buy: (id) => {
      const item = canBuy(state, id);
      if (!item) return false;
      set({ ...state, owned: [...state.owned, id], look: { ...state.look, [item.kind]: id } });
      return true;
    },
    wear: (change) => { if (canWear(state, change)) set({ ...state, look: { ...state.look, ...change } }); },
    status: () => ALWAYS_READY,
    reset: () => set(EMPTY),
  };
}
