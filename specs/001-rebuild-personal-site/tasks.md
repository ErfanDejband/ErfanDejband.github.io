---

description: "Task list for the personal-site rebuild"
---

# Tasks: Rebuild the personal site

**Input**: Design documents from `/specs/001-rebuild-personal-site/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Not requested in spec.md. Do not add a TDD suite. `scripts/check-content.mjs` is the build gate from plan.md, not a test-first task.

**Organization**: Phases follow user-story priority. P1 stories are US1, US2, and US5. P2 stories are US3, US4, and US6.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete sibling task)
- **[Story]**: User-story phase only (`US1`–`US6`)
- Setup, Foundational, and Polish tasks have no story label
- Every task includes a file path

## Path Conventions

Repository root, one Next.js app. No `src/` split and no backend.

- `app/` routes, layout, global CSS, sitemap, robots, icon
- `components/` terminal UI and `components/ui/` shadcn pieces
- `content/` profile module, project Markdown, bibliography
- `lib/` build-time parsers and metadata
- `public/` CV PDFs, portrait, share image, `.nojekyll`
- `scripts/check-content.mjs` build gate
- `.github/workflows/deploy.yml`

Do not `git add`, commit, or push. Do not read `~/Projects/NEIRO`. Use Node.js 26, not the Node v25 binary on the planning machine.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Put a static Next.js app in this repo and remove the Jekyll template

- [X] T001 [P] Copy `images/profile.png` to `public/profile.png` and add an empty `public/.nojekyll`
- [X] T002 [P] Rewrite `.gitignore` for Next.js, including `out/`, `.next/`, `node_modules/`, and `review/`
- [X] T003 [P] Replace `LICENSE` with the MIT license in Yury Davydov's name for 2026
- [X] T004 After T001, delete the Jekyll tree only: `_config.yml`, `_config.dev.yml`, `Gemfile`, `Gemfile.lock` if present, `_data/`, `_drafts/`, `_includes/`, `_layouts/`, `_pages/`, `_portfolio/`, `_posts/`, `_publications/`, `_sass/`, `_talks/`, `_teaching/`, `assets/`, `markdown_generator/`, `talkmap/`, `talkmap.py`, `talkmap.ipynb`, `CHANGELOG.md`, `CONTRIBUTING.md`, the old `package.json`, `files/`, and `images/`. Leave `.git/`, `.specify/`, `.grok/`, and `specs/` in place
- [X] T005 Scaffold Next.js 16.4.6 (App Router, TypeScript strict, Tailwind CSS 4, ESLint) in a temporary directory and copy it into the repo root. Do not run `create-next-app` in this repo. Expected files include `package.json`, `tsconfig.json`, `next.config.ts`, `next-env.d.ts`, `app/layout.tsx`, `app/page.tsx`, and `app/globals.css`
- [X] T006 Set `package.json` `engines.node` to `>=26 <27`, install `gray-matter`, `remark`, `remark-rehype`, `rehype-sanitize`, `rehype-stringify`, and `@retorquere/bibtex-parser`, and write `package-lock.json` (do not run git)
- [X] T007 Set `next.config.ts` to `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`, and no `basePath`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared shell, fonts, and the build gate. No user story starts before this checkpoint.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T008 [P] Write `lib/theme-script.ts` so an inline head script reads `localStorage` inside `try/catch`, accepts only `green`, `amber`, and `white`, and otherwise leaves the default
- [X] T009 [P] Write the default green tokens, a 70-character measure, and an inverted focus style in `app/globals.css`. Amber, cool white, scanlines, and the bezel come in US5
- [X] T010 [P] Write `lib/metadata.ts` with the production origin `https://vexing-shusher.github.io` and a helper for a canonical path
- [X] T011 [P] Add only the shadcn/ui `button`, `badge`, and `card` under `components/ui/`, and point their colors at the green tokens in `app/globals.css`
- [X] T012 Load VT323 (Latin headings) and IBM Plex Mono (`latin` and `cyrillic`, 16px or larger) with `next/font` in `app/layout.tsx`, set `data-theme="green"` on the document element, and inject the script from `lib/theme-script.ts` before paint
- [X] T013 Add `scripts/check-content.mjs` and wire `npm run check` plus a `prebuild` of that script in `package.json`. Fail on the forbidden strings and the phone-number pattern from `data-model.md` when they appear under `content/`, `app/`, or `components/`. Skip bibliography and contrast assertions until those files exist

**Checkpoint**: `npm run lint` and `npm run build` succeed for a placeholder home page. User stories can start.

---

## Phase 3: User Story 1 - Judge the candidate in thirty seconds (Priority: P1) 🎯 MVP

**Goal**: The profile alone shows who he is, the approved readout, experience, education, both CVs, and four featured links.

**Independent Test**: Open `/` and, without another page, read the name, headline, intro, readout, three jobs, and two degrees, and download each CV. Confirm the four featured links. No project page is required.

### Implementation for User Story 1

- [X] T014 [P] [US1] Author `content/profile.ts` for `data-model.md` `Profile.name`, `Profile.headline`, `Profile.intro`, `Profile.location`, `Profile.focus`, `Profile.tools`, `Profile.status`, `Profile.experience`, `Profile.education`, and `Profile.portrait`, including `Experience entry.organization`, `Experience entry.title`, `Experience entry.start`, `Experience entry.end`, `Experience entry.context`, `Education entry.degree`, `Education entry.field`, `Education entry.institution`, and `Education entry.years`
- [X] T015 [P] [US1] Copy the two owner PDFs into `public/cv/` per `data-model.md` `CV.Label`, `CV.Public path`, and `CV.Source copied at implementation`
- [X] T016 [P] [US1] Build `components/project-card.tsx` and use it from `app/page.tsx` for exactly the four featured slugs in `contracts/pages.md`
- [X] T017 [US1] Replace `app/page.tsx` with the profile: identity, readout, timeline, education, both CV controls, optional `public/profile.png`, and the featured cards from T016

**Checkpoint**: User Story 1 is demonstrable on `/` with JavaScript disabled. The page may still use the plain foundational shell.

---

## Phase 4: User Story 2 - Read the proof he ships systems (Priority: P1)

**Goal**: Five project pages, each Problem → What I built → Result, with only the approved claims. The index lists all five. The profile features four.

**Independent Test**: Open `/projects/` and one project. Confirm the three sections, the ClickHouse in-review badge, the pull-request link, and that the page does not say the work is merged. The experimentation write-up is on the index only.

### Implementation for User Story 2

- [X] T018 [P] [US2] Write `content/projects/llm-serving.md` with `data-model.md` `Project.title`, `Project.slug`, `Project.summary`, `Project.tags`, `Project.period`, `Project.links`, `Project.order`, and `Project.status`, and the three required headings
- [X] T019 [P] [US2] Write `content/projects/recommender.md` with those same `data-model.md` Project fields. Omit `Project.period`
- [X] T020 [P] [US2] Write `content/projects/realtime-vision.md` with those same `data-model.md` Project fields, including `Project.period`
- [X] T021 [P] [US2] Write `content/projects/clickhouse-ai-cache.md` with those same `data-model.md` Project fields. `Project.status` is `in-review` and `Project.links` is only the pull request. Do not use the word "merged"
- [X] T022 [P] [US2] Write `content/projects/ab-testing.md` with those same `data-model.md` Project fields. Omit `Project.period`, `Project.links`, and any employer
- [X] T023 [US2] Parse those files in `lib/projects.ts` with `gray-matter`, remark, remark-rehype, rehype-sanitize, and rehype-stringify. Reject a missing heading, a slug outside the five, a duplicate `Project.order`, or `in-review` on any slug but `clickhouse-ai-cache`. Export the featured allow-list `llm-serving`, `recommender`, `realtime-vision`, `clickhouse-ai-cache`
- [X] T024 [US2] Render the ordered index at `app/projects/page.tsx` from `lib/projects.ts`
- [X] T025 [US2] Render `app/projects/[slug]/page.tsx` with `generateStaticParams` and the three sections
- [X] T026 [US2] Change the featured cards in `app/page.tsx` so their titles and summaries come from `lib/projects.ts` and still link only to the four allow-listed slugs

**Checkpoint**: `/projects/` and each slug work without opening the profile. US1 still works, and its cards now use the Markdown summaries.

---

## Phase 5: User Story 5 - Use a distinctive original terminal (Priority: P1)

**Goal**: Framed terminal, three themes, remembered choice, skippable boot overlay, keyboard focus, and reduced motion. Original phosphor look, no game IP.

**Independent Test**: On the profile, switch Green, Amber, and Cool white, reload, and confirm the choice stuck without a flash. Tab the nav and the CV controls. Repeat at 375px and 1440px with no horizontal page scroll. Turn on reduced motion and confirm the boot overlay, flicker, and cursor blink are gone.

### Implementation for User Story 5

- [X] T027 [P] [US5] Extend `app/globals.css` with the Green, Amber, and Cool white tokens from `research.md`, scanlines, vignette, bezel, and a `prefers-reduced-motion` block that disables flicker, typing, and cursor blink
- [X] T028 [P] [US5] Build the desktop bezel and the mobile full-bleed screen in `components/terminal-frame.tsx`
- [X] T029 [P] [US5] Build the PROFILE, PROJECTS, PUBLICATIONS, and CONTACT tab list in `components/nav-tabs.tsx`, including the horizontally scrolling strip below 768px
- [X] T030 [P] [US5] Build `components/status-bar.tsx` with Bangkok, GMT+7, and `STATUS: OPEN TO ROLES`
- [X] T031 [P] [US5] Build `components/theme-switch.tsx` for `data-model.md` `Theme preference.id`, `Theme preference.storage key`, and `Theme preference.default`, writing `localStorage` inside `try/catch`
- [X] T032 [P] [US5] Build `components/boot-sequence.tsx` for `data-model.md` `Boot flag.storage key`, `Boot flag.scope`, and `Boot flag.skip`. The overlay must not be the only copy of the profile text
- [X] T033 [US5] Compose the frame, nav, status bar, theme switch, and boot overlay in `app/layout.tsx` so every page gets the chrome and only `/` gets the boot overlay
- [X] T034 [US5] Extend `scripts/check-content.mjs` so every body, dim, and accent pair in `app/globals.css` is at least 4.5:1, including the Amber and Cool white accent pairs `research.md` left for this script

**Checkpoint**: The profile can be tested for theme, motion, keyboard, and both widths without the publications or contact pages.

---

## Phase 6: User Story 3 - Check the research record (Priority: P2)

**Goal**: The publications page shows the fixed citation line, the highlighted venues, and 17 papers from the bibliography export.

**Independent Test**: Open `/publications/` and compare the list with `content/publications.bib` after dropping `vlasov2021modeling`. Confirm a Cyrillic title is unchanged, the two 2022 first-author papers are marked, and a title opens a Google Scholar search for that exact title.

### Implementation for User Story 3

- [X] T035 [P] [US3] Copy `~/Documents/CVs/claude outputs/publications.bib` to `content/publications.bib` without editing entries
- [X] T036 [US3] Parse `content/publications.bib` in `lib/publications.ts` with `@retorquere/bibtex-parser/js` (not the WASM entry). Implement `data-model.md` `Publication.key`, `Publication.type`, `Publication.title`, `Publication.titleLanguage`, `Publication.authors`, `Publication.venue`, `Publication.year`, `Publication.firstAuthor`, and `Publication.href`, including the author initials rule and the exclusion of `vlasov2021modeling`
- [X] T037 [P] [US3] Render year groups, journal and conference badges, the Russian note, and the first-author mark in `components/publication-list.tsx` using IBM Plex Mono rather than VT323
- [X] T038 [US3] Build `app/publications/page.tsx` with the summary line, the Neural Networks and Sensors highlights, Scholar and ORCID links, and `components/publication-list.tsx`
- [X] T039 [US3] Extend `scripts/check-content.mjs` so the parsed list length is 17, both first-author keys exist, and no publication title is empty

**Checkpoint**: `/publications/` is complete even if contact and the share image are still missing.

---

## Phase 7: User Story 4 - Reach him without a form (Priority: P2)

**Goal**: Email and four public profiles, presented as a command menu. No form and no phone number.

**Independent Test**: Open `/contact/` and activate each channel. Search the built HTML for a phone number and confirm there is no form.

### Implementation for User Story 4

- [X] T040 [P] [US4] Build `app/contact/page.tsx` for `data-model.md` `Contact channel.Label` and `Contact channel.Value` in the listed order, as links only
- [X] T041 [P] [US4] Teach `scripts/check-content.mjs` to fail the build on a phone-number pattern anywhere under `content/`, `app/`, or `components/`

**Checkpoint**: Contact works from the nav without a server.

---

## Phase 8: User Story 6 - Stay at the same address and be findable (Priority: P2)

**Goal**: The published pages describe Yury, share one preview image, list themselves for crawlers, and send unknown addresses to SIGNAL LOST. The old academic sections stay gone.

**Independent Test**: On the production build, view source for a unique title, description, canonical URL, share image, and Person description without a telephone. Open `/sitemap.xml`, `/robots.txt`, and a nonsense path.

### Implementation for User Story 6

- [X] T042 [P] [US6] Build the `SIGNAL LOST` page and home link in `app/not-found.tsx` per `contracts/pages.md`
- [X] T043 [P] [US6] Emit the indexable routes from `contracts/metadata.md` in `app/sitemap.ts`. If the static export omits `out/sitemap.xml`, write the same document to `public/sitemap.xml` instead
- [X] T044 [P] [US6] Emit `app/robots.ts` pointing at that sitemap, with the same `public/robots.txt` fallback
- [X] T045 [P] [US6] Add a 1200×630 green-phosphor `public/og.png` with no game logo and none of the forbidden words
- [X] T046 [P] [US6] Add an original Y or cursor glyph at `app/icon.svg`
- [X] T047 [US6] Apply the per-page title, description, and canonical URL from `contracts/metadata.md` through `lib/metadata.ts` on `app/page.tsx`, `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`, `app/publications/page.tsx`, `app/contact/page.tsx`, and `app/not-found.tsx`. Add the Person description, without a telephone, on the profile
- [X] T048 [P] [US6] Replace `README.md` with how to run the site, how to edit one file in `content/projects/`, how to swap the two PDFs in `public/cv/`, and the one-time Pages source switch. Do not include deploy commands for the implementer to run
- [X] T049 [P] [US6] Add `.github/workflows/deploy.yml` for push to `master` and `workflow_dispatch`, using Node 26, `npm ci`, `npm run check`, `npm run build`, and the official Pages upload and deploy actions with the permissions and concurrency from `research.md`

**Checkpoint**: `out/` contains every route in `quickstart.md`, plus `sitemap.xml`, `robots.txt`, `og.png`, and `404.html`.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Release check across stories. Still no commit and no push.

- [X] T050 Run the production half of `specs/001-rebuild-personal-site/quickstart.md`: `npm run check`, `npm run lint`, `npm run build`, `npx serve out`, the route list, the viewport matrix, reduced motion, scripting disabled, and a mobile Lighthouse pass at the scores in that guide
- [X] T051 [P] Save the screenshot set from `quickstart.md` under `review/`
- [X] T052 Read `content/` and `app/` for a weakness sentence, an invented metric, or a leftover `TODO`, and fix any that are not an approved gap in `specs/001-rebuild-personal-site/spec.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup. Blocks every user story
- **User stories (Phase 3+)**: Depend on Foundational. They do not depend on each other except where a task names a sibling
- **Polish (Phase 9)**: Depends on the stories you intend to ship. The full quickstart needs all of them

### User Story Dependencies

- **US1 (P1)**: After Foundational. No other story. This is the MVP
- **US2 (P1)**: After Foundational. Independently testable on `/projects/`. T026 updates the US1 cards and should land after T017
- **US5 (P1)**: After Foundational. The independent test uses the profile, so finish T017 first. Component tasks T027–T032 do not need US2, US3, or US4
- **US3 (P2)**: After Foundational. No other story
- **US4 (P2)**: After Foundational. No other story
- **US6 (P2)**: T042–T046, T048, and T049 can start after Foundational. T047 edits pages from US1–US4 and waits for those pages

### Within Each User Story

- Content files before the parser that reads them
- Parser before the route that renders it
- A route before the US6 metadata pass that edits that route
- No test-first tasks

### Parallel Opportunities

- T001, T002, and T003 together
- T008, T009, T010, T011, and T013 together, then T012
- After Foundational: US1, US2's Markdown, US3's bib copy, US4, and the US6 asset tasks can proceed together
- T018–T022 together
- T027–T032 together, then T033
- T040 and T041 together
- T042–T046, T048, and T049 together

---

## Parallel Example: User Story 1

```bash
# After Phase 2, together:
Task: "T014 content/profile.ts"
Task: "T015 public/cv/ PDFs"
Task: "T016 components/project-card.tsx"

# Then:
Task: "T017 app/page.tsx"
```

## Parallel Example: User Story 2

```bash
# Together:
Task: "T018 content/projects/llm-serving.md"
Task: "T019 content/projects/recommender.md"
Task: "T020 content/projects/realtime-vision.md"
Task: "T021 content/projects/clickhouse-ai-cache.md"
Task: "T022 content/projects/ab-testing.md"

# Then T023 lib/projects.ts, then T024 and T025, then T026
```

## Parallel Example: User Story 5

```bash
# Together:
Task: "T027 app/globals.css"
Task: "T028 components/terminal-frame.tsx"
Task: "T029 components/nav-tabs.tsx"
Task: "T030 components/status-bar.tsx"
Task: "T031 components/theme-switch.tsx"
Task: "T032 components/boot-sequence.tsx"

# Then T033 app/layout.tsx and T034 scripts/check-content.mjs
```

## Parallel Example: User Story 3

```bash
# Together:
Task: "T035 content/publications.bib"
Task: "T037 components/publication-list.tsx"

# After T035:
Task: "T036 lib/publications.ts"
# Then T038 app/publications/page.tsx and T039 scripts/check-content.mjs
```

## Parallel Example: User Story 4

```bash
Task: "T040 app/contact/page.tsx"
Task: "T041 scripts/check-content.mjs phone pattern"
```

## Parallel Example: User Story 6

```bash
# Together, after Foundational:
Task: "T042 app/not-found.tsx"
Task: "T043 app/sitemap.ts"
Task: "T044 app/robots.ts"
Task: "T045 public/og.png"
Task: "T046 app/icon.svg"
Task: "T048 README.md"
Task: "T049 .github/workflows/deploy.yml"

# After the story pages exist:
Task: "T047 lib/metadata.ts and the page titles"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Finish Phase 1 and Phase 2
2. Finish Phase 3
3. Stop and run the US1 independent test on `npm run dev`
4. Do not deploy. The owner publishes later, from `master`, after switching Pages to GitHub Actions

### Incremental Delivery

1. Setup and Foundational
2. US1 profile and CVs (MVP)
3. US2 project evidence
4. US5 terminal, themes, and motion
5. US3 publications
6. US4 contact
7. US6 findability, 404, and the workflow file
8. Phase 9 quickstart, screenshots, and the final read for invented facts

### Parallel Team Strategy

1. Everyone finishes Phase 1 and Phase 2
2. Then one person takes US1, another US2's Markdown, another the US5 components
3. US3 and US4 can start as soon as Foundational is done
4. US6 metadata (T047) waits until the pages it edits exist

---

## Notes

- Do not commit, push, amend, rebase, or `git add`
- Do not open `~/Projects/NEIRO`
- Node.js 26 LTS is required. Node v25.6.1 on the planning machine is out of support
- [P] tasks touch different files and do not wait on a sibling
- Stop at any checkpoint and run that story's independent test
- The constitution file is still an unfilled template and adds no tasks
