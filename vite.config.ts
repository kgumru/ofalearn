import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";

const root = fileURLToPath(new URL(".", import.meta.url));

/** Everything named VITE_... ends up in the browser, so a server key there must stop the build. */
function refuseSecrets(mode: string) {
  for (const [name, value] of Object.entries(loadEnv(mode, root, "VITE_"))) {
    const role = value.split(".")[1]; // older Supabase keys are tokens that name their role
    if (value.startsWith("sb_secret_") || (role && Buffer.from(role, "base64url").toString().includes("service_role"))) throw new Error(`${name} contains a secret key. Use the publishable key.`);
  }
}

export default defineConfig(({ mode }) => {
  refuseSecrets(mode);
  return {
    base: process.env.SITE_BASE ?? "/", // GitHub Pages serves the site from /ofalearn/
    plugins: [react(), tailwindcss()],
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    server: { host: "127.0.0.1", port: 3000 },
    preview: { host: "127.0.0.1", port: 3000 },
  };
});
