// Who can see and change what: tried for real against Postgres with the real access rules.
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { questionsFor } from "../../src/content/grade-3/questions.ts";
import { STUDENT_EMAIL_DOMAIN } from "../../src/services/backend/shared.ts";
// @ts-expect-error plain JavaScript helper
import { PUBLIC_KEY, startFakeSupabase } from "./fakeSupabase.mjs";

let fake: any;
before(async () => { fake = await startFakeSupabase(); });
after(() => fake.stop());

const client = (): SupabaseClient => createClient(fake.url, PUBLIC_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
async function parent(email: string) {
  const c = client();
  const { data, error } = await c.auth.signUp({ email, password: "parol12345", options: { data: { role: "admin" } } });
  assert.equal(error, null);
  return { c, id: data.user!.id };
}
async function call(c: SupabaseClient, body: object) {
  const { data, error } = await c.functions.invoke("api", { body });
  return error ? { error: (await (error as any).context.json()).error as string } : data;
}
const kid = (username: string) => ({ action: "createChild", consent: true, username, name: "Aysel", avatar: "qiz", password: "gizli1" });
async function child(username: string) {
  const c = client();
  const { data, error } = await c.auth.signInWithPassword({ email: `${username}@${STUDENT_EMAIL_DOMAIN}`, password: "gizli1" });
  assert.equal(error, null);
  return { c, id: data.user!.id };
}
const activity = (x: object) => ({ action: "activity", id: crypto.randomUUID(), ...x });
const rows = async (c: SupabaseClient, table: string) => (await c.from(table).select("*")).data;

test("families are separate: no parent or child sees another family's data", async () => {
  const a = await parent("a@test.az"), b = await parent("b@test.az");
  assert.deepEqual(await rows(a.c, "profiles"), [{ ...(await rows(a.c, "profiles"))![0], id: a.id, role: "parent" }]); // asking to be admin at sign-up is ignored
  const made = await call(a.c, kid("aysel_1"));
  assert.ok(made.id);
  assert.ok((await call(b.c, kid("murad_1"))).id);
  const k1 = await child("aysel_1"), k2 = await child("murad_1");
  assert.deepEqual(await call(k1.c, activity({ kind: "read", ref: "az-3-isim" })), { ok: true, score: null });
  await call(k2.c, activity({ kind: "talk", ref: "isim" }));
  for (const [who, own] of [[a, k1.id], [k1, k1.id], [b, k2.id], [k2, k2.id]] as const) {
    assert.deepEqual((await rows(who.c, "students"))!.map((s) => s.id), [own]);
    assert.deepEqual((await rows(who.c, "activities"))!.map((s) => s.student_id), [own]);
  }
  assert.equal((await rows(k1.c, "parent_students"))!.length, 0);
  for (const t of ["profiles", "students", "parent_students", "activities"]) assert.equal(await rows(client(), t), null, `${t} must be closed to visitors`);
  // Another family's child cannot be touched through the server either.
  for (const action of ["setPassword", "deleteChild", "importProgress"]) assert.deepEqual(await call(b.c, { action, child: k1.id, password: "yeniparol", events: [] }), { error: "not-allowed" });
  await b.c.from("students").update({ name: "Oğurluq" }).eq("id", k1.id);
  assert.equal((await rows(a.c, "students"))![0].name, "Aysel");
});

test("nobody can write stars, roles, purchases or activity directly", async () => {
  const p = await parent("c@test.az"); await call(p.c, kid("nigar_1"));
  const k = await child("nigar_1");
  for (const who of [p, k]) {
    assert.ok((await who.c.from("activities").insert({ id: crypto.randomUUID(), student_id: k.id, kind: "quiz", ref: "az-3-isim", score: 5, total: 5 })).error);
    assert.ok((await who.c.from("students").update({ owned: ["tac"] }).eq("id", k.id)).error);
    assert.ok((await who.c.from("students").update({ username: "basqa" }).eq("id", k.id)).error);
    assert.ok((await who.c.from("profiles").update({ role: "admin" }).eq("id", who.id)).error);
    assert.ok((await who.c.from("parent_students").insert({ parent_id: who.id, student_id: k.id })).error);
    assert.ok((await who.c.rpc("admin_stats")).error);
    await who.c.from("lessons").update({ published: false }).eq("id", "az-3-isim");
  }
  assert.ok((await rows(p.c, "lessons"))!.every((l) => l.published));
  assert.equal((await p.c.from("students").update({ name: "Nigar" }).eq("id", k.id)).error, null); // a new name is fine
  assert.equal((await rows(k.c, "students"))![0].name, "Nigar");
});

test("the server marks tests itself, and sending twice counts once", async () => {
  const p = await parent("d@test.az"); await call(p.c, kid("leyla_1"));
  const k = await child("leyla_1");
  const seed = 12345, right = questionsFor("riy-3-bolme", seed).map((q) => (q.t === "order" ? q.w : q.t === "match" ? 0 : q.a));
  const quiz = activity({ kind: "quiz", ref: "riy-3-bolme", seed, answers: [...right.slice(0, 8), 99999], score: 9 });
  assert.deepEqual(await call(k.c, quiz), { ok: true, score: 8 });
  assert.deepEqual(await call(k.c, quiz), { ok: true, score: 8 });
  assert.equal((await rows(k.c, "activities"))!.length, 1);
  for (const bad of [{ kind: "practice", ref: "riy-3-bolme" }, { kind: "quiz", ref: "riy-3-bolme", seed, answers: [1] }, { kind: "read", ref: "yoxdur" }, { kind: "game", ref: "soz", score: 21 }, { kind: "hediyye", ref: "x" }, { kind: "read" }]) assert.deepEqual(await call(k.c, activity(bad)), { error: "bad-request" });
  // 10 stars from the test: a 10-star hat is fine, a second purchase is not.
  assert.equal((await call(k.c, { action: "buy", item: "bayram" })).look.hat, "bayram");
  assert.deepEqual(await call(k.c, { action: "buy", item: "benovseyi" }), { error: "not-enough" });
  assert.deepEqual(await call(k.c, { action: "wear", look: { hat: "tac" } }), { error: "bad-request" });
  assert.deepEqual(await call(k.c, { action: "wear", look: { place: "kosmos" } }), { error: "bad-request" });
  assert.equal((await call(k.c, { action: "wear", look: { hat: "yox" } })).look.hat, "yox");
  assert.deepEqual(await call(k.c, kid("usaq_1")), { error: "not-allowed" }); // children cannot create accounts
  assert.deepEqual(await call(client(), quiz), { error: "signed-out" });
});

test("creating a child checks consent, names and limits", async () => {
  const p = await parent("e@test.az");
  assert.deepEqual(await call(p.c, { ...kid("emin_1"), consent: false }), { error: "consent" });
  assert.deepEqual(await call(p.c, kid("Ə")), { error: "username" });
  assert.deepEqual(await call(p.c, { ...kid("emin_1"), password: "123" }), { error: "password" });
  assert.deepEqual(await call(p.c, { ...kid("emin_1"), name: " " }), { error: "name" });
  for (let i = 1; i <= 6; i++) assert.ok((await call(p.c, kid(`emin_${i}`))).id);
  assert.deepEqual(await call(p.c, kid("emin_1")), { error: "too-many-children" });
  assert.deepEqual(await call((await parent("f@test.az")).c, kid("EMIN_1")), { error: "taken" });
});

test("device progress moves into an empty account once; deleting removes everything", async () => {
  const p = await parent("g@test.az"); const { id } = await call(p.c, kid("tural_1"));
  const now = Date.now(), events = [{ kind: "read", ref: "az-3-isim", at: now - 9e7 }, { kind: "quiz", ref: "az-3-isim", score: 5, total: 5, at: now - 8e7 }, { kind: "quiz", ref: "x", score: 9, total: 5, at: now }, { kind: "read", ref: "az-3-isim", at: now + 9e9 }];
  assert.deepEqual(await call(p.c, { action: "importProgress", child: id, events, owned: ["bayram"], look: { hat: "bayram", place: "kosmos" } }), { count: 2 });
  assert.deepEqual(await call(p.c, { action: "importProgress", child: id, events }), { error: "not-empty" });
  const s = (await rows(p.c, "students"))![0];
  assert.deepEqual([s.owned, s.look.hat, s.look.place], [["bayram"], "bayram", "qesr"]);
  assert.deepEqual(await call(p.c, { action: "setPassword", child: id, password: "tezeparol" }), { ok: true });
  assert.ok((await client().auth.signInWithPassword({ email: `tural_1@${STUDENT_EMAIL_DOMAIN}`, password: "gizli1" })).error);
  assert.deepEqual(await call(p.c, { action: "deleteAccount", sure: true }), { ok: true });
  for (const [sql, key] of [["select 1 from auth.users where id = $1", id], ["select 1 from auth.users where id = $1", p.id], ["select 1 from public.activities where student_id = $1", id]]) assert.equal((await fake.db.query(sql, [key])).rows.length, 0);
});

test("an admin sees totals but no children, and can hide a lesson", async () => {
  const a = await parent("admin@test.az");
  await fake.db.query("update public.profiles set role = 'admin' where id = $1", [a.id]);
  const { data } = await a.c.rpc("admin_stats");
  assert.ok(data.students > 0 && data.parents > 0 && data.lessons["riy-3-bolme"].percent === 89);
  assert.ok(!JSON.stringify(data).includes("Nigar"));
  assert.deepEqual([await rows(a.c, "students"), await rows(a.c, "activities")], [[], []]);
  await a.c.from("lessons").update({ published: false }).eq("id", "men-3-artiq");
  assert.deepEqual((await rows(client(), "lessons"))!.filter((l) => !l.published).map((l) => l.id), ["men-3-artiq"]);
  assert.ok((await a.c.from("lessons").update({ title: "X" }).eq("id", "men-3-artiq")).error);
});
