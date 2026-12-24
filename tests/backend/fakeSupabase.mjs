// A small stand-in for Supabase, for tests only: the real migrations and access rules on a real
// Postgres engine (PGlite), the real Edge Function code, and just enough of the sign-in and data API.
import { PGlite } from "@electric-sql/pglite";
import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import http from "node:http";
import { handle, supabaseDeps } from "../../src/server/index.ts";

export const PUBLIC_KEY = "sb_publishable_test", SECRET_KEY = "sb_secret_test";

export async function startFakeSupabase(port = 0) {
  const db = new PGlite();
  // What Supabase itself provides, including its generous default grants, so the migration must take them away.
  await db.exec(`
    create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
    create schema auth; grant usage on schema auth to anon, authenticated, service_role;
    create table auth.users (id uuid primary key, email text unique, password text, confirmed boolean, raw_app_meta_data jsonb default '{}', raw_user_meta_data jsonb default '{}');
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.uid', true), '')::uuid $$;
    grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).sort()) await db.exec(await readFile(new URL(f, dir), "utf8"));

  /** Runs one statement as a signed-in user, a visitor, or the server */
  const as = (who, sql, params = []) => db.transaction(async (tx) => {
    await tx.query("select set_config('request.uid', $1, true)", [who?.uid ?? ""]);
    await tx.exec(`set local role ${who === "server" ? "service_role" : who?.uid ? "authenticated" : "anon"}`);
    return (await tx.query(sql, params)).rows;
  });

  const b64 = (x) => Buffer.from(JSON.stringify(x)).toString("base64url");
  const tokenFor = (id) => `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: id, role: "authenticated", exp: Math.floor(Date.now() / 1000) + 3600 })}.x`;
  const uidOf = (token) => { try { return JSON.parse(Buffer.from(token.split(".")[1], "base64url")).sub ?? null; } catch { return null; } };
  const userJson = (u) => ({ id: u.id, aud: "authenticated", role: "authenticated", email: u.email, app_metadata: u.raw_app_meta_data ?? {}, user_metadata: {}, created_at: new Date().toISOString() });
  const session = (u) => ({ access_token: tokenFor(u.id), token_type: "bearer", expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: u.id, user: userJson(u) });
  const userBy = async (col, v) => (await db.query(`select * from auth.users where ${col} = $1`, [v])).rows[0];
  const state = { confirmEmail: false, offline: false };

  async function auth(path, method, query, body, bearer) {
    if (path === "signup") {
      if (await userBy("email", body.email)) return [422, { code: "user_already_exists", msg: "User already registered" }];
      const id = randomUUID();
      await db.query("insert into auth.users (id, email, password, confirmed, raw_user_meta_data) values ($1,$2,$3,$4,$5)", [id, body.email, body.password, !state.confirmEmail, body.data ?? {}]);
      const u = await userBy("id", id);
      return [200, state.confirmEmail ? userJson(u) : session(u)];
    }
    if (path === "token") {
      const u = query.get("grant_type") === "refresh_token" ? await userBy("id", body.refresh_token) : await userBy("email", body.email);
      if (!u || (body.password !== undefined && u.password !== body.password)) return [400, { code: "invalid_credentials", msg: "Invalid login credentials" }];
      if (!u.confirmed) return [400, { code: "email_not_confirmed", msg: "Email not confirmed" }];
      return [200, session(u)];
    }
    if (path === "logout") return [204];
    if (path === "recover") return [200, {}];
    if (path === "user") {
      const u = await userBy("id", uidOf(bearer));
      if (!u) return [403, { code: "user_not_found", msg: "User not found" }];
      if (method === "PUT") await db.query("update auth.users set password = $2 where id = $1", [u.id, body.password]);
      return [200, userJson(u)];
    }
    if (path.startsWith("admin/users")) {
      if (bearer !== SECRET_KEY) return [403, { code: "not_admin", msg: "User not allowed" }];
      const id = path.split("/")[2];
      if (method === "POST") {
        if (await userBy("email", body.email)) return [422, { code: "email_exists", msg: "Email exists" }];
        const made = randomUUID();
        await db.query("insert into auth.users (id, email, password, confirmed, raw_app_meta_data) values ($1,$2,$3,true,$4)", [made, body.email, body.password, body.app_metadata ?? {}]);
        return [200, userJson(await userBy("id", made))];
      }
      if (method === "PUT") await db.query("update auth.users set password = $2 where id = $1", [id, body.password]);
      const u = await userBy("id", id);
      if (method === "DELETE") await db.query("delete from auth.users where id = $1", [id]);
      return [200, u ? userJson(u) : {}];
    }
    return [404, {}];
  }

  // The part of the data API this app uses: select, eq filters, order, range, insert, upsert, update, rpc.
  const name = (x) => { if (!/^[a-z_]+$/.test(x)) throw new Error(`name ${x}`); return x; };
  async function rest(path, method, query, body, who, headers) {
    if (path.startsWith("rpc/")) return [200, (await as(who, `select public.${name(path.slice(4))}() as v`))[0].v];
    const params = [], where = [];
    for (const [k, v] of query) if (!["select", "order", "offset", "limit", "columns", "on_conflict"].includes(k)) { if (!v.startsWith("eq.")) throw new Error(`filter ${v}`); params.push(v.slice(3)); where.push(`${name(k)}::text = $${params.length}`); }
    const cond = where.length ? ` where ${where.join(" and ")}` : "", table = `public.${name(path)}`;
    const cols = (query.get("select") ?? "*").split(",").map((c) => (c === "*" ? c : name(c))).join(", ");
    const back = headers.prefer?.includes("return=representation") ? ` returning ${cols}` : "";
    if (method === "GET") {
      const order = query.get("order")?.split(",").map((o) => name(o.split(".")[0]) + (o.includes(".desc") ? " desc" : "")).join(", ");
      const rows = await as(who, `select ${cols} from ${table}${cond}${order ? ` order by ${order}` : ""} limit ${Math.min(1000, Number(query.get("limit") ?? 1000))} offset ${Number(query.get("offset") ?? 0)}`, params);
      return [200, headers.accept?.includes("pgrst.object") ? rows[0] ?? null : rows];
    }
    if (method === "POST") {
      const rows = Array.isArray(body) ? body : [body], keys = Object.keys(rows[0]).map(name), values = [];
      const tuples = rows.map((r) => `(${keys.map((k) => { values.push(r[k]); return `$${values.length}`; }).join(",")})`);
      const skip = headers.prefer?.includes("ignore-duplicates") ? ` on conflict (${name(query.get("on_conflict"))}) do nothing` : "";
      return [201, await as(who, `insert into ${table} (${keys.join(",")}) values ${tuples.join(",")}${skip}${back}`, values)];
    }
    if (method === "PATCH") {
      const set = Object.entries(body).map(([k, v]) => { params.push(v); return `${name(k)} = $${params.length}`; }).join(", ");
      return [back ? 200 : 204, await as(who, `update ${table} set ${set}${cond}${back}`, params)];
    }
    return [405, {}];
  }

  let base;
  const server = http.createServer(async (req, res) => {
    const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*, authorization, apikey, content-type, x-client-info, prefer, accept-profile, content-profile, x-supabase-api-version, x-retry-count", "Access-Control-Allow-Methods": "*, PUT, PATCH, DELETE", "Access-Control-Expose-Headers": "x-supabase-api-version", "x-supabase-api-version": "2024-01-01" };
    if (req.method === "OPTIONS") { res.writeHead(200, cors).end(); return; }
    try {
      let raw = ""; for await (const chunk of req) raw += chunk;
      if (state.offline) { req.socket.destroy(); return; }
      const url = new URL(req.url, base), bearer = req.headers.authorization?.replace("Bearer ", "");
      let status, out;
      if (url.pathname === "/functions/v1/api") {
        const r = await handle(new Request(url, { method: req.method, headers: { authorization: req.headers.authorization ?? "" }, body: raw }), deps);
        [status, out] = [r.status, await r.json()];
      } else {
        const body = raw ? JSON.parse(raw) : {}, key = req.headers.apikey;
        if (key !== PUBLIC_KEY && key !== SECRET_KEY) [status, out] = [401, { message: "Invalid API key" }];
        else if (url.pathname.startsWith("/auth/v1/")) [status, out] = await auth(url.pathname.slice(9), req.method, url.searchParams, body, bearer);
        else if (url.pathname.startsWith("/rest/v1/")) {
          const uid = bearer && uidOf(bearer);
          [status, out] = await rest(url.pathname.slice(9), req.method, url.searchParams, body, key === SECRET_KEY ? "server" : uid ? { uid } : null, req.headers);
        } else [status, out] = [404, {}];
      }
      res.writeHead(status, { ...cors, "Content-Type": "application/json" }).end(status === 204 ? undefined : JSON.stringify(out));
    } catch (e) {
      res.writeHead(e.code === "42501" ? 403 : 400, { ...cors, "Content-Type": "application/json" }).end(JSON.stringify({ code: e.code ?? "test", message: e.message }));
    }
  });
  await new Promise((r) => server.listen(port, "127.0.0.1", r));
  base = `http://127.0.0.1:${server.address().port}`;
  const deps = supabaseDeps(createClient(base, SECRET_KEY, { auth: { persistSession: false, autoRefreshToken: false } }));
  return { url: base, db, as, state, stop: async () => { server.closeAllConnections(); await new Promise((r) => server.close(r)); await db.close(); } };
}
