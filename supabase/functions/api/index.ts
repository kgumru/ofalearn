// Entry point on Supabase. The rules are in src/server; `npm run backend` bundles them into bundle.js.
import { createClient } from "npm:@supabase/supabase-js@2";
import { handle, supabaseDeps } from "./bundle.js";

const keys = Deno.env.get("SUPABASE_SECRET_KEYS");
const secret = (keys && JSON.parse(keys).default) || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
const admin = createClient(Deno.env.get("SUPABASE_URL")!, secret, { auth: { persistSession: false, autoRefreshToken: false } });

Deno.serve((req) => handle(req, supabaseDeps(admin)));
