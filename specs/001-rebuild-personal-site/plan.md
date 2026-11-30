# Implementation Plan: Rebuild the personal site

**Branch**: `001-rebuild-personal-site` (Spec Kit feature; git branch remains `full-rewrite`) | **Date**: 2026-11-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-rebuild-personal-site/spec.md`

## Summary

Replace the Jekyll academic template with a static personal site that a hiring manager can read in 30 seconds. The site keeps the public address https://vexing-shusher.github.io, presents an original phosphor-terminal interface in three themes, and publishes only approved profile, project, publication, and contact facts.

The build is a Next.js 16.4.6 App Router static export (TypeScript strict, Tailwind CSS 4, three restyled shadcn/ui components). Pages are generated at build time from a typed profile module, five Markdown project files, and the owner's BibTeX export. GitHub Actions publishes the `out/` directory to GitHub Pages when the owner pushes `master`. No server, form, or runtime environment variable is involved.

## Technical Context

**Language/Version**: TypeScript strict, on Node.js 26 LTS (Active LTS as of 2026-10-28; current patch line 26.13.x). The machine that produced this plan has Node v25.6.1, which is past end of support. CI and `package.json` `engines` pin Node 26.

**Primary Dependencies**: `next@16.4.6` (latest stable; not the 16.5 canaries), React 19 as required by that Next release, Tailwind CSS 4 as scaffolded with Next 16, shadcn/ui components `button`, `badge`, and `card` only, `gray-matter`, `remark` / `remark-rehype` / `rehype-sanitize` / `rehype-stringify`, `@retorquere/bibtex-parser` pure-JS entry (`/js`). Fonts through `next/font`: VT323 for Latin headings, IBM Plex Mono (latin + cyrillic) for body and the publication list.

**Storage**: Files in the repository. Visitor theme choice in `localStorage`. Boot-once flag in `sessionStorage`. No database.

**Testing**: `npm run lint`, `npm run check` (content rules, publication count, forbidden strings, theme contrast), `npm run build`, then `npx serve out`. Mobile Lighthouse on the built files is the release bar. No browser unit-test framework.

**Target Platform**: Static files on GitHub Pages for a user site (repository `vexing-shusher/vexing-shusher.github.io`, served at the domain root). Desktop and mobile browsers from 375px wide. Must remain readable with scripting disabled.

**Project Type**: Static personal website.

**Performance Goals**: Mobile Lighthouse Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95, SEO = 100. First view of the profile communicates name, role, and open-to-roles status within 30 seconds.

**Constraints**: Static export only (`output: 'export'`, `images.unoptimized`, `trailingSlash: true`). No middleware, Route Handlers, server actions, or runtime env vars. `public/.nojekyll` is required. WCAG AA body contrast in all three themes. Reduced motion disables flicker, typing, and cursor blink. No Fallout or Bethesda names, logos, characters, fonts, or sounds. No phone number. Forbidden words: Langfuse, Kurchatov, Georgia, United States, US, LuraTalk. Do not read `~/Projects/NEIRO`. Do not commit, push, or stage.

**Scale/Scope**: Six public routes plus a 404 page, five project write-ups, 17 publications from an 18-record BibTeX file, two CV PDFs, one optional portrait, one share image.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

`.specify/memory/constitution.md` is the unfilled Spec Kit template. Its headings are still placeholders (`[PRINCIPLE_1_NAME]`, `[PRINCIPLE_1_DESCRIPTION]`, and the same for the other slots). The feature spec records that no constitution has been ratified and that this placeholder does not constrain the work.

**Active gates**: none.

**Pre-research result**: PASS. There is no ratified principle to violate and no violation to justify.

**Post-design result**: PASS. Phase 1 adds a content model, page contracts, and a validation guide. It does not introduce a backend, a second application, or a new governance rule. Complexity Tracking stays empty.

## Project Structure

### Documentation (this feature)

```text
specs/001-rebuild-personal-site/
├── plan.md              # This file
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/           # Phase 1
│   ├── pages.md
│   ├── content.md
│   └── metadata.md
├── checklists/
│   └── requirements.md
└── tasks.md             # Phase 2 (/speckit-tasks) — not created here
```

### Source Code (repository root)

```text
app/
├── layout.tsx                 # frame, theme script, fonts, person metadata
├── page.tsx                   # profile
├── projects/page.tsx
├── projects/[slug]/page.tsx
├── publications/page.tsx
├── contact/page.tsx
├── not-found.tsx
├── sitemap.ts
├── robots.ts
├── icon.svg
└── globals.css                # theme tokens, scanlines, focus, reduced motion

components/
├── terminal-frame.tsx
├── nav-tabs.tsx
├── status-bar.tsx
├── theme-switch.tsx
├── boot-sequence.tsx
├── project-card.tsx
├── publication-list.tsx
└── ui/                        # shadcn button, badge, card only, restyled

content/
├── profile.ts
├── projects/*.md
└── publications.bib

lib/
├── projects.ts                # gray-matter + remark/rehype, build time only
├── publications.ts            # bib parse, build time only
├── metadata.ts
└── theme-script.ts            # tiny inline head script as a string

public/
├── .nojekyll
├── cv/Yury_Davydov_AI_Engineer.pdf
├── cv/Yury_Davydov_Full_Stack.pdf
├── profile.png
└── og.png                     # 1200×630, committed

scripts/check-content.mjs      # publication count, forbidden copy, contrast
.github/workflows/deploy.yml
```

**Structure Decision**: One Next.js app at the repository root, using the App Router `app/` directory rather than `src/`. Content stays outside `app/` so a project is one Markdown file and the publication list is one BibTeX file. Spec Kit files (`.specify/`, `.grok/`, `specs/`) stay. The Jekyll tree is removed only after `images/profile.png` has been copied to `public/profile.png`.

Do not run `create-next-app` in this repo. The directory is not empty, and a scaffold here would collide with the current site and with Spec Kit. Scaffold in a temporary directory, or write the equivalent files by hand, then copy the scaffold in.

## Complexity Tracking

No constitution violations. Nothing to justify.

## Implementation notes that planning must not lose

- Git branch is `full-rewrite`, currently the same commit as `master`. The workflow deploys on push to `master` and on manual dispatch. Implementation does not commit.
- This is a user GitHub Pages site. `basePath` stays empty. Do not prefix links with the repository name.
- The later task brief wins on publications: copy `~/Documents/CVs/claude outputs/publications.bib` to `content/publications.bib` and drop `vlasov2021modeling`.
- CV sources: `~/Documents/CVs/Yury_Davydov_AI_Engineer.pdf` and `~/Documents/CVs/claude outputs/Yury_Davydov_Full_Stack.pdf`.
- Owner steps after review, written in the README and not performed by the implementer: switch Settings → Pages → Source to GitHub Actions, commit, push `master`, watch the Actions run.
