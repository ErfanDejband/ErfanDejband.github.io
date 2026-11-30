# Research: Rebuild the personal site

Phase 0 resolves the technical choices the specification left open and checks the choices already fixed in the owner's briefs. No item is left as NEEDS CLARIFICATION.

## 1. Application stack

**Decision**: Next.js 16.4.6, the current stable release (9 November 2026), with the App Router, TypeScript in strict mode, and React 19 as that release requires. Tailwind CSS 4, because that is what the Next.js 16 scaffold uses. shadcn/ui is limited to `button`, `badge`, and `card`, then restyled onto the terminal tokens.

**Rationale**: The owner's brief requires this stack and a static export. 16.4.6 is the newest stable `next` release; 16.5.0 was still canary on 29 November 2026. Three shadcn components cover CV actions, status badges, and project cards. Navigation, the theme switch, the bezel, and the boot overlay are one-off terminal controls, so adding shadcn tabs or a dropdown would fight the design.

**Alternatives considered**: Staying on Jekyll was rejected because the brief replaces that template. Next.js 16.5 canaries were rejected because the brief asks for the latest stable release. Pulling a larger shadcn set was rejected because unused components would bring a look the theme then has to undo. MDX was rejected in favor of Markdown plus remark/rehype, which is what the brief specifies.

## 2. Static hosting on this repository

**Decision**: `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`, no `basePath`, no middleware, no Route Handlers, no server actions, no runtime environment variables. Add `public/.nojekyll`. The export directory is `out/`.

**Rationale**: The repository `vexing-shusher/vexing-shusher.github.io` is a user site, served at https://vexing-shusher.github.io from the domain root. A project-site `basePath` would prefix every URL with the repository name and break the existing address. `trailingSlash: true` writes `projects/<slug>/index.html`, so GitHub Pages can open a project URL without a rewrite. `.nojekyll` stops Pages from trying to build the old Jekyll site. Unoptimized images are required because the image optimizer needs a server.

**Alternatives considered**: `output: 'standalone'` was rejected because Pages will host files, not a Node server. Serving the site as a project site under `/vexing-shusher.github.io` was rejected because the public address must stay at the domain root.

## 3. Node.js line

**Decision**: Node.js 26 LTS in `package.json` `engines` (`>=26 <27`) and in `actions/setup-node` (`node-version: '26'`), with the npm cache. The acceptable patch line at planning time is 26.13.x (26.13.1, 11 November 2026).

**Rationale**: Node.js 26 became Active LTS on 28 October 2026. Node.js 24 is Maintenance LTS. The brief asks for Node LTS. The planning machine reports Node v25.6.1; Node 25 left support on 1 June 2026, so CI must not inherit it.

**Alternatives considered**: `node-version: 'lts/*'` was rejected because it can move majors without a lockfile change. Node 24 was rejected because it is no longer the Active LTS line. Node 27 was rejected because it is still Alpha.

## 4. Fonts

**Decision**: VT323, SIL Open Font License, for Latin headings only, at display sizes. IBM Plex Mono, SIL Open Font License, for body copy and the entire publication list, at 16px or larger, with the `latin` and `cyrillic` subsets. Load both with `next/font` so the build downloads them and the published pages do not call a font host.

**Rationale**: VT323 has no Cyrillic, which the brief already flags. IBM Plex Mono does: its 2.4 release notes document Cyrillic coverage, including Russian, and later fixes to those glyphs. Publications therefore use the body face, not the pixel face. Both licenses satisfy the open-font rule.

**Alternatives considered**: JetBrains Mono also has Cyrillic and an open license. It was rejected because IBM Plex Mono is the brief's first choice and already meets the Cyrillic requirement. Using VT323 for publication titles was rejected because those titles include Cyrillic.

## 5. Color tokens

**Decision**: Three themes as CSS variables on `[data-theme]`. Default is `green` when no choice is stored. Body text must clear WCAG AA 4.5:1. Starting tokens, with contrast computed against the theme background during planning:

| Theme | Background | Body text | Ratio | Dim text | Ratio | Accent | Ratio |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Green | `#0a0f0a` | `#33ff66` | 14.40 | `#1fa84a` | 6.23 | `#ffbf47` | 11.79 |
| Amber | `#140e06` | `#ffbf47` | 11.68 | `#c9852a` | 6.27 | `#33ff66` | re-check in `scripts/check-content.mjs` against `#140e06` |
| Cool white | `#121418` | `#e8e6df` | 14.76 | `#8b93a0` | 5.95 | `#33ff66` | re-check in the same script against `#121418` |

The check script computes the two accent pairs that were not measured against their own background and fails the build if any body, dim, or accent pair is under 4.5:1. Scanlines, vignette, and heading glow are decorative and must not be the only way text clears contrast. Body text does not get a text-shadow.

**Rationale**: `#33ff66` on `#0a0f0a` is the brief's phosphor pair and already passes AA by a wide margin, so it does not need to be dulled. Dim text is the likely failure, so its floor is a measured green (`#1fa84a`, 6.23) rather than an arbitrary darker green.

**Alternatives considered**: Pure `#00ff00` on `#000000` was rejected because the brief asks for a near-black green cast and a tuned phosphor, and pure green is harsher than this pair. Shipping tokens without a contrast check was rejected because AA is a release requirement in every theme.

## 6. Theme persistence and the boot sequence

**Decision**: A tiny inline script in `<head>` sets `data-theme` from `localStorage` before paint. Every read and write is inside `try/catch`. A thrown storage error leaves the default green theme. The boot sequence is an overlay on the profile only. The profile text is in the server-rendered HTML. The overlay runs once per session (`sessionStorage`), skips on `prefers-reduced-motion: reduce`, and skips on any key or pointer. Reduced motion also disables scanline flicker and cursor blink in CSS.

**Rationale**: This matches the brief and the spec: no flash of the wrong theme, no hidden content, no motion when the visitor asked for less motion, and no broken page when storage is blocked.

**Alternatives considered**: A client-only theme provider without the head script was rejected because the first paint would flash green. Hiding the profile until the boot sequence finishes was rejected because crawlers and no-script visitors must see the text.

## 7. Publications

**Decision**: Copy the owner's export to `content/publications.bib` and parse it at build time with `@retorquere/bibtex-parser/js` (`parse` from the pure TypeScript entry, not the WASM default). Drop the entry whose citation key is `vlasov2021modeling`. Map `@article` to a journal badge and `@inproceedings` to a conference badge. Mark first author only for `davydov2022supervised` and `davydov2022monocular`. Treat a title that contains Cyrillic as Russian: show the title unchanged and add the note "(in Russian)". Link each title to `https://scholar.google.com/scholar?q=` plus the URL-encoded title. The parser is imported only from server-side `lib/publications.ts`, never from a client component.

**Rationale**: The later brief says the `.bib` file remains the source, so a generated `publications.ts` that can drift is the worse option. The export has 18 simple entries and no DOIs. The pure-JS entry avoids a WASM startup and a Rust toolchain. The WASM package is appropriate for Zotero, not for an 18-entry build.

**Alternatives considered**: Checking in a converted TypeScript array was rejected because the next update would have to regenerate it and the brief wants one-file replacement. A hand-rolled regex parser was rejected because author fields and brace matching are where those parsers drop titles. Citation.js was rejected as a larger runtime than this page needs.

## 8. Project write-ups

**Decision**: One Markdown file per project in `content/projects/`, with the frontmatter fields the brief names: `title`, `slug`, `summary`, `tags`, `period`, `links`, `order`, `status`. Body sections are exactly `Problem`, `What I built`, and `Result`. Parse with `gray-matter` and render with remark → remark-rehype → rehype-sanitize → rehype-stringify. `generateStaticParams` emits the five slugs. Featured cards are not a frontmatter flag. They are the allow-list `llm-serving`, `recommender`, `realtime-vision`, `clickhouse-ai-cache`. `ab-testing` is on the index only.

**Rationale**: The spec fixes those four featured stories and forbids inventing an employer or dates for the experimentation write-up. An allow-list cannot drift when `order` is edited. Sanitizing the HTML keeps a future Markdown edit from injecting markup even though the files are ours.

**Alternatives considered**: A `featured: true` field was rejected because the spec's featured set is a product rule, not an authoring convenience. MDX components inside project files were rejected as more machinery than five short pages need.

## 9. Deployment

**Decision**: `.github/workflows/deploy.yml` runs on push to `master` and on `workflow_dispatch`. Permissions are `pages: write`, `id-token: write`, and `contents: read`. A concurrency group cancels stale Pages deploys. Steps: checkout, setup Node 26 with npm cache, `npm ci`, `npm run check`, `npm run build`, `actions/configure-pages`, upload artifact `out`, `actions/deploy-pages`. The README tells the owner to switch Settings → Pages → Source to GitHub Actions once, before the first push. Implementation does not push.

**Rationale**: This is the workflow the brief specifies, plus the content check so a forbidden string fails before upload. The current git branch `full-rewrite` points at the same commit as `master`; the owner publishes by updating `master`.

**Alternatives considered**: Deploying the `full-rewrite` branch was rejected because the live site and the brief both use `master`. A third-party Pages action was rejected in favor of the official upload and deploy actions.

## 10. What is deleted, and what is kept

**Decision**: After `images/profile.png` is copied to `public/profile.png`, delete the Jekyll tree named in the brief: `_config*.yml`, `Gemfile` and `Gemfile.lock` if present, `_data`, `_drafts`, `_includes`, `_layouts`, `_pages`, `_portfolio`, `_posts`, `_publications`, `_sass`, `_talks`, `_teaching`, `assets`, `markdown_generator`, `talkmap*`, `CHANGELOG.md`, `CONTRIBUTING.md`, the old `package.json`, `files/`, and `images/`. Rewrite `LICENSE` as MIT in Yury Davydov's name. Rewrite `.gitignore` for Next.js, including `out/`, `.next/`, `node_modules/`, and `review/`. Replace `README.md` with the run, edit, CV, and deploy instructions. Keep `.git`, `.specify/`, `.grok/`, and `specs/`.

**Rationale**: Git history still has the old site. Spec Kit has to survive the rebuild or the later commands cannot find the feature.

**Alternatives considered**: Leaving the Jekyll files beside the Next app was rejected because Pages would still see a Jekyll project unless `.nojekyll` is present, and the old pages would confuse the new build. Deleting Spec Kit with the old site was rejected because this plan lives there.

## 11. Automated checks and the release bar

**Decision**: `npm run check` runs `scripts/check-content.mjs` and is part of `npm run build` as a prebuild. The script fails if the parsed bibliography, after the one exclusion, is not 17 papers; if either first-author key is missing; if a forbidden word appears in `content/`, `app/`, or `components/`; if the ClickHouse status is anything other than in review; or if a theme pair is under 4.5:1. Lint must be clean. Lighthouse is run against `npx serve out`, mobile, and is recorded in the implementation report. Screenshots go to `review/`, which is gitignored.

**Rationale**: The spec's content rules are easy to break with a wording edit and easy to assert without a browser lab. Lighthouse still needs a built site and a human or a later implementation pass; this plan does not pretend a unit test replaces it.

**Alternatives considered**: Jest or Playwright as a default framework was rejected for the first build. The brief's bar is lint, build, a static server, Lighthouse, and the viewport matrix in [quickstart.md](./quickstart.md). A browser suite can come later if a regression escapes the content check.
