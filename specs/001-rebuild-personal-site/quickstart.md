# Quickstart: validate the rebuilt site

This is the release check for the personal-site rebuild. It does not contain implementation code. Content shapes are in [data-model.md](./data-model.md) and [contracts/](./contracts/).

## Prerequisites

- Node.js 26 LTS (`node -v` prints `v26.`). The planning machine had Node v25.6.1, which is out of support. Do not use it for this build.
- npm 11, matching the Node 26 install.
- The two CV PDFs and `publications.bib` copied in as the data model describes.
- No step in this guide commits, pushes, or reads `~/Projects/NEIRO`.

## Setup

From the repository root:

```bash
npm ci
npm run check
npm run lint
npm run dev
```

Open the local profile URL the dev server prints. Confirm the name, the headline, the readout, three jobs, two degrees, four featured cards, and both CV links.

Stop the dev server before the production check.

## Production build

```bash
npm run build
npx serve out
```

`npm run build` runs `npm run check` first. The check fails if the bibliography is not 17 papers after dropping `vlasov2021modeling`, if a forbidden word appears, if the ClickHouse status is not in review, or if a theme color pair is under 4.5:1.

Expected files under `out/`:

- `index.html`
- `projects/index.html`
- `projects/llm-serving/index.html`
- `projects/recommender/index.html`
- `projects/realtime-vision/index.html`
- `projects/clickhouse-ai-cache/index.html`
- `projects/ab-testing/index.html`
- `publications/index.html`
- `contact/index.html`
- `404.html`
- `sitemap.xml`
- `robots.txt`
- `cv/Yury_Davydov_AI_Engineer.pdf`
- `cv/Yury_Davydov_Full_Stack.pdf`
- `og.png`
- `.nojekyll`

Serve that directory and click every tab, every featured card, both CVs, the ClickHouse pull-request link, one publication title, and each contact link. A publication title must open a Google Scholar search for that exact title. The ClickHouse page must show an in-review badge and must not say the work is merged.

## Viewport and input matrix

Repeat on the served build at 375px, 768px, and 1440px:

- The page itself does not scroll horizontally.
- Tabs are usable. At 375px they may scroll inside the tab strip.
- Keyboard tab order reaches the nav, the CV controls, the theme switch, and the main links. Focus is an inverted block.
- Green, Amber, and Cool white are all readable. Reload after a choice and confirm the choice stuck, with no flash of green when Amber or Cool white was stored.
- With `prefers-reduced-motion: reduce`, the profile shows no typing animation, flicker, or blinking cursor.
- Disable JavaScript and reload `/`, one project, `/publications/`, and `/contact/`. The words are still there.

## Findability

On the served profile, view source and confirm:

- a unique title and description
- a canonical URL on `https://vexing-shusher.github.io/`
- the share image URL
- a Person description with name, job title, url, and the four profiles, and without a telephone

Request `/sitemap.xml` and `/robots.txt` from the static server. Open a nonsense path and confirm `SIGNAL LOST` plus a link home.

## Lighthouse

Run a mobile Lighthouse pass against the served build, not against `npm run dev`. The bar is Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95, SEO = 100 on the profile. Repeat on one project page and on publications if the profile pass is close to the bar.

## Screenshots for the owner

Save these under `review/` (gitignored):

- Profile, project index, one project, publications, contact, and the 404 page, each at desktop and at 375px.
- The profile again in Amber and in Cool white.
- The publications page wide enough to show a Cyrillic title rendering in the body font.

## Owner publish steps

These are for Yury after he accepts the working tree. The implementer does not run them.

1. Preview with `npm run dev`.
2. In the GitHub repo settings, set Pages → Source to GitHub Actions.
3. Commit and push to `master`.
4. Watch the Deploy workflow and then open https://vexing-shusher.github.io.
