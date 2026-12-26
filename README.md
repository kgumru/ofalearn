# Ofa Learns

Azerbaijani learning platform for primary school children. React, TypeScript, Vite, Tailwind CSS, Framer Motion.

**Live site:** https://kgumru.github.io/ofalearn/ (published by `.github/workflows/deploy.yml` after every push to `main`)

**Run:** double-click `start.cmd`, or `npm ci` then `npm run dev`, and open http://localhost:3000.

**Status:** Phases 1 to 3 of 5 are live: 364 grade 3 lessons, each with an explanation and one replayable Məşq, three games, stars, levels, badges, Ofi's wardrobe, places and progress. Not yet: other grades, real AI (Ofi's talks are prepared). `/dizayn` shows the design system.

**For children only.** The site has no parent area, reports or accounts, by the owner's decision. Everything stays in the browser (`localStorage`).

| Path | Contents |
|---|---|
| `public/brand` | Brand sheet, the source of truth for visuals |
| `src/styles/index.css` | Design tokens |
| `src/components/brand` | Logo, Ofi the robot, star, rocket, trophy, waves, scenes |
| `src/components/ui` | Buttons, cards, chips, progress bar, icons |
| `src/layouts`, `src/pages` | Page frames and pages |
| `src/content/grade-3` | Subjects, topics, lessons and `questions.ts` |
| `src/utils/rewards.ts` | Stars, levels, badges and prices, worked out from the list of finished activities |
| `src/services` | Student data in the browser, and the demo tutor; no AI yet |
| `src/server`, `supabase` | Server rules and database from Phase 4. Not used by the site and not connected |
| `src/utils` | Menu, progress and mission rules |
| `_archive` | Earlier versions, kept on the owner's computer only |

**Checks:** `npm test`, `npm run build` (includes type checking), then `npm run e2e` (uses installed Chrome or Edge).
