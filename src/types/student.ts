export const AVATARS = ["qiz", "ofi", "ulduz", "raket", "kubok", "qesr"] as const;
export type AvatarId = (typeof AVATARS)[number];

export type Profile = { name: string; avatar: AvatarId; grade: 3 };

export const GAME_IDS = ["riyaziyyat", "soz", "yaddas"] as const;
export type GameId = (typeof GAME_IDS)[number];

/**
 * Everything the child finishes is one event; stars, levels and badges are worked out from the list.
 * read: explanation read. quiz: Məşq finished; score counts first answers only.
 * practice: exercises finished, saved before exercises and test became one Məşq. Never written now, still counted.
 * talk: conversation with Ofi finished. game: round finished, score 0 to 20.
 */
export type NewEvent =
  | { kind: "read" | "practice" | "talk"; ref: string }
  | { kind: "quiz"; ref: string; score: number; total: number }
  | { kind: "game"; ref: GameId; score: number };
export type StudentEvent = NewEvent & { at: number };

/** How Ofi is dressed, and which place decorates the dashboard */
export type Look = { color: string; hat: string; place: string };
export type StudentState = { profile: Profile | null; events: StudentEvent[]; owned: string[]; look: Look };

/** The first answers of a Məşq: the server rebuilds the questions from the seed and marks them itself */
export type Proof = { seed: number; answers: (number | string[])[] };

/** ready: data has arrived. offline: the last attempt to reach the server failed. waiting: steps not sent yet. */
export type SyncStatus = { ready: boolean; offline: boolean; waiting: number };

/** One version keeps data on the device, the other in the child's account; pages only know this interface. */
export interface StudentService {
  get(): StudentState;
  subscribe(listener: () => void): () => void;
  saveProfile(profile: Profile): void;
  addEvent(event: NewEvent, proof?: Proof): void;
  /** Buys an item if there are enough stars and puts it on. Returns whether it worked. */
  buy(itemId: string): boolean;
  /** Puts on something already owned or unlocked */
  wear(change: Partial<Look>): void;
  status(): SyncStatus;
}
