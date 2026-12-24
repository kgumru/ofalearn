import type { SupabaseClient } from "@supabase/supabase-js";
import { fetchActivities, STUDENT_EMAIL_DOMAIN } from "../services/backend/shared.ts";
import { parseState } from "../services/student/parseState.ts";
import type { Deps } from "./api.ts";

const check = <T>(r: { data: T; error: { message: string } | null }): T => { if (r.error) throw new Error(r.error.message); return r.data; };

const done = (r: { error: { message: string } | null }) => { if (r.error) throw new Error(r.error.message); };

/** Database access with the secret key. This code only ever runs on the server. */
export function supabaseDeps(admin: SupabaseClient): Deps {
  return {
    userOf: async (token) => {
      const { data, error } = await admin.auth.getUser(token);
      if (error && !(error.status && error.status >= 400 && error.status < 500)) throw new Error(error.message); // our fault, not a bad token
      return data.user?.id ?? null;
    },
    roleOf: async (id) => check(await admin.from("profiles").select("role").eq("id", id).maybeSingle())?.role ?? null,
    child: async (id) => {
      const row = check(await admin.from("students").select("owned, look").eq("id", id).maybeSingle());
      if (!row) return null;
      const { owned, look } = parseState(JSON.stringify(row));
      return { owned, look };
    },
    updateChild: async (id, patch) => { check(await admin.from("students").update(patch).eq("id", id)); },
    activities: (id) => fetchActivities(admin, id),
    addActivities: async (rows) => { check(await admin.from("activities").upsert(rows, { onConflict: "id", ignoreDuplicates: true })); },
    childrenOf: async (parent) => (check(await admin.from("parent_students").select("student_id").eq("parent_id", parent)) ?? []).map((r) => r.student_id as string),
    createChild: async (c) => {
      if (check(await admin.from("students").select("id").eq("username", c.username).maybeSingle())) return "taken";
      const made = await admin.auth.admin.createUser({ email: `${c.username}@${STUDENT_EMAIL_DOMAIN}`, password: c.password, email_confirm: true, app_metadata: { role: "student" } });
      if (made.error?.code === "email_exists") return "taken";
      if (made.error) throw new Error(made.error.message);
      const id = made.data.user.id;
      try {
        check(await admin.from("students").insert({ id, username: c.username, name: c.name, avatar: c.avatar }));
        check(await admin.from("parent_students").insert({ parent_id: c.parentId, student_id: id }));
      } catch (e) {
        await admin.auth.admin.deleteUser(id); // never leave half an account behind
        throw e;
      }
      return id;
    },
    setPassword: async (id, password) => { done(await admin.auth.admin.updateUserById(id, { password })); },
    deleteUser: async (id) => { done(await admin.auth.admin.deleteUser(id)); },
  };
}
