// Prepares what Supabase needs from the app's own code:
// the bundled rules for the Edge Function, and the lesson catalogue as SQL.
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import { SUBJECTS } from "../src/content/grade-3/index.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
await build({
  configFile: false, root, logLevel: "error", publicDir: false,
  build: { ssr: "src/server/index.ts", outDir: "supabase/functions/api", emptyOutDir: false, minify: false, target: "es2022", rolldownOptions: { output: { entryFileNames: "bundle.js" } } },
});

const s = (x) => `'${String(x).replaceAll("'", "''")}'`;
const subjects = [], topics = [], lessons = [];
SUBJECTS.forEach((subject, i) => {
  subjects.push(`(${s(subject.id)}, ${s(subject.name)}, ${i + 1})`);
  subject.topics.forEach((topic, j) => {
    const id = `${subject.id}-3-${j + 1}`;
    topics.push(`(${s(id)}, 3, ${s(subject.id)}, ${s(topic.title)}, ${j + 1})`);
    topic.lessons.forEach((l, k) => lessons.push(`(${s(l.id)}, ${s(id)}, ${s(l.title)}, ${k + 1})`));
  });
});
const insert = (table, cols, rows, update) => `insert into public.${table} (${cols}) values\n  ${rows.join(",\n  ")}\non conflict (id) do update set ${update.map((c) => `${c} = excluded.${c}`).join(", ")};\n`;
await writeFile(`${root}supabase/migrations/20261223000002_catalogue.sql`, `-- Made by scripts/build-backend.mjs from src/content. Safe to run again: it never changes "published".
${insert("grades", "id, name, open", ["(1, '1-ci sinif', false)", "(2, '2-ci sinif', false)", "(3, '3-cü sinif', true)", "(4, '4-cü sinif', false)"], ["name", "open"])}
${insert("subjects", "id, name, position", subjects, ["name", "position"])}
${insert("topics", "id, grade_id, subject_id, title, position", topics, ["title", "position"])}
${insert("lessons", "id, topic_id, title, position", lessons, ["topic_id", "title", "position"])}`);
console.log(`Backend ready: ${lessons.length} lessons in the catalogue.`);
