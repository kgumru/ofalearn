// Server rules for everything that creates children, stars or purchases.
// Runs in the Supabase Edge Function "api"; `npm run backend` bundles it there.
import { isHiddenOrUnknown } from "./catalogue.ts";
import { questionsFor } from "../content/grade-3/questions.ts";
import { TALKS } from "../services/ai/demoTutor.ts";
import { parseState } from "../services/student/parseState.ts";
import { AVATARS, GAME_IDS, type StudentEvent, type StudentState } from "../types/student.ts";
import { isCorrect, type Answer } from "../utils/questions.ts";
import { balanceOf, dayKey, ITEMS, levelOf, owns, PLACES, summarize } from "../utils/rewards.ts";

export type Row = { id: string; student_id: string; kind: string; ref: string; score: number | null; total: number | null; created_at: string };
export type Child = Pick<StudentState, "owned" | "look">;
export type Deps = {
  userOf(token: string): Promise<string | null>;
  roleOf(id: string): Promise<string | null>;
  child(id: string): Promise<Child | null>;
  updateChild(id: string, patch: Partial<Child>): Promise<void>;
  activities(id: string): Promise<StudentEvent[]>;
  /** Rows whose id is already stored are skipped */
  addActivities(rows: Row[]): Promise<void>;
  childrenOf(parentId: string): Promise<string[]>;
  createChild(c: { username: string; name: string; avatar: string; password: string; parentId: string }): Promise<string | "taken">;
  setPassword(id: string, password: string): Promise<void>;
  deleteUser(id: string): Promise<void>;
};

export const MAX_CHILDREN = 6;
const MAX_PER_DAY = 400;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

class Refused extends Error {
  code: string;
  status: number;
  constructor(code: string, status = 400) { super(code); this.code = code; this.status = status; }
}
const need = (ok: unknown, code: string, status?: number): void => { if (!ok) throw new Refused(code, status); };

const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

export async function handle(req: Request, deps: Deps): Promise<Response> {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    need(req.method === "POST", "method", 405);
    const token = req.headers.get("Authorization")?.replace(/^Bearer /, "");
    const user = token ? await deps.userOf(token) : null;
    need(user, "signed-out", 401);
    const text = await req.text();
    need(text.length < 500_000, "too-big", 413);
    let body: any;
    try { body = JSON.parse(text); } catch { throw new Refused("bad-request"); }
    need(body && typeof body === "object", "bad-request");
    const role = await deps.roleOf(user!);
    const action = role === "student" ? STUDENT[body.action] : role === "parent" || role === "admin" ? PARENT[body.action] : undefined;
    need(action, "not-allowed", 403);
    return reply(await action!(user!, body, deps));
  } catch (e) {
    if (e instanceof Refused) return reply({ error: e.code }, e.status);
    console.error(e instanceof Error ? e.message : "unknown error");
    return reply({ error: "server" }, 500);
  }
}

type Action = (user: string, body: any, deps: Deps) => Promise<unknown>;

/** What a signed-in child may do, always to their own account */
const STUDENT: Record<string, Action | undefined> = {
  async activity(user, b, deps) {
    need(typeof b.id === "string" && UUID.test(b.id) && typeof b.ref === "string", "bad-request");
    const row: Row = { id: b.id, student_id: user, kind: b.kind, ref: b.ref, score: null, total: null, created_at: new Date().toISOString() };
    if (b.kind === "read" || b.kind === "practice") need(!isHiddenOrUnknown(b.ref), "bad-request");
    else if (b.kind === "talk") need(TALKS.some((t) => t.id === b.ref), "bad-request");
    else if (b.kind === "game") {
      need(GAME_IDS.includes(b.ref) && Number.isInteger(b.score) && b.score >= 0 && b.score <= 20, "bad-request");
      row.score = b.score;
    } else if (b.kind === "quiz") {
      // The device sends the answers, not the score: the same test is rebuilt from its seed and marked here.
      need(!isHiddenOrUnknown(b.ref) && Number.isInteger(b.seed) && b.seed >= 0 && Array.isArray(b.answers), "bad-request");
      const questions = questionsFor(b.ref, "quiz", b.seed);
      need(b.answers.length === questions.length && b.answers.every(isAnswer), "bad-request");
      row.score = questions.filter((q, i) => isCorrect(q, b.answers[i])).length;
      row.total = questions.length;
    } else throw new Refused("bad-request");
    const events = await deps.activities(user), now = Date.now();
    need(events.filter((e) => dayKey(e.at) === dayKey(now)).length < MAX_PER_DAY, "too-many", 429);
    await deps.addActivities([row]);
    return { ok: true, score: row.score };
  },

  async buy(user, b, deps) {
    const item = ITEMS.find((i) => i.id === b.item), child = await deps.child(user);
    need(item && child, "bad-request");
    if (!owns(child!.owned, item!.id)) {
      need(balanceOf(summarize(await deps.activities(user)).stars, child!.owned) >= item!.price, "not-enough");
      child!.owned = [...child!.owned, item!.id];
    }
    const next = { owned: child!.owned, look: { ...child!.look, [item!.kind]: item!.id } };
    await deps.updateChild(user, next);
    return next;
  },

  async wear(user, b, deps) {
    const child = await deps.child(user);
    need(child && b.look && typeof b.look === "object", "bad-request");
    const look = { ...child!.look };
    for (const kind of ["color", "hat"] as const) if (b.look[kind] !== undefined) {
      need(ITEMS.some((i) => i.kind === kind && i.id === b.look[kind]) && owns(child!.owned, b.look[kind]), "bad-request");
      look[kind] = b.look[kind];
    }
    if (b.look.place !== undefined) {
      const place = PLACES.find((p) => p.id === b.look.place);
      need(place && place.level <= levelOf(summarize(await deps.activities(user)).stars).level, "bad-request");
      look.place = place!.id;
    }
    await deps.updateChild(user, { look });
    return { owned: child!.owned, look };
  },
};

const isAnswer = (a: unknown): a is Answer => (typeof a === "number" && Number.isFinite(a) && a >= 0) || (Array.isArray(a) && a.length < 30 && a.every((w) => typeof w === "string"));
const isPassword = (p: unknown): p is string => typeof p === "string" && p.length >= 6 && p.length <= 72;
const ownChild = async (user: string, id: unknown, deps: Deps) => need(typeof id === "string" && (await deps.childrenOf(user)).includes(id), "not-allowed", 403);

/** What a parent may do, only to children linked to them */
const PARENT: Record<string, Action | undefined> = {
  async createChild(user, b, deps) {
    need(b.consent === true, "consent");
    const username = typeof b.username === "string" ? b.username.trim().toLowerCase() : "", name = typeof b.name === "string" ? b.name.trim() : "";
    need(/^[a-z0-9_]{3,20}$/.test(username), "username");
    need(name.length >= 1 && name.length <= 20 && AVATARS.includes(b.avatar), "name");
    need(isPassword(b.password), "password");
    need((await deps.childrenOf(user)).length < MAX_CHILDREN, "too-many-children");
    const id = await deps.createChild({ username, name, avatar: b.avatar, password: b.password, parentId: user });
    need(id !== "taken", "taken", 409);
    return { id };
  },
  async setPassword(user, b, deps) {
    await ownChild(user, b.child, deps);
    need(isPassword(b.password), "password");
    await deps.setPassword(b.child, b.password);
    return { ok: true };
  },
  async deleteChild(user, b, deps) {
    await ownChild(user, b.child, deps);
    await deps.deleteUser(b.child);
    return { ok: true };
  },
  /** Copies progress made on a device before the child had an account. Only into an empty account. */
  async importProgress(user, b, deps) {
    await ownChild(user, b.child, deps);
    need((await deps.activities(b.child)).length === 0, "not-empty", 409);
    const s = parseState(JSON.stringify({ events: b.events, owned: b.owned, look: b.look })), now = Date.now();
    const events = s.events.filter((e) => e.at > now - 366 * 864e5 && e.at <= now + 6e4).slice(-3000);
    need(events.length > 0, "nothing");
    await deps.addActivities(events.map((e) => ({ id: crypto.randomUUID(), student_id: b.child, kind: e.kind, ref: e.ref.slice(0, 40), score: "score" in e ? e.score : null, total: "total" in e ? e.total : null, created_at: new Date(e.at).toISOString() })));
    const { stars } = summarize(events), level = levelOf(stars).level;
    if (balanceOf(stars, s.owned) >= 0) await deps.updateChild(b.child, { owned: s.owned, look: PLACES.some((p) => p.id === s.look.place && p.level <= level) ? s.look : { ...s.look, place: PLACES[0].id } });
    return { count: events.length };
  },
  /** Removes the parent and all their children */
  async deleteAccount(user, b, deps) {
    need(b.sure === true, "bad-request");
    for (const child of await deps.childrenOf(user)) await deps.deleteUser(child);
    await deps.deleteUser(user);
    return { ok: true };
  },
};
