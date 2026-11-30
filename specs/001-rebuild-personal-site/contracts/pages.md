# Contract: public pages

The site exposes HTML pages and two PDF files. There is no JSON API. Addresses below are on https://vexing-shusher.github.io. With `trailingSlash: true`, each HTML page is also the directory form (`/projects/` rather than `/projects`). PDF and image URLs keep their extensions and do not gain a trailing slash.

## Routes

| Address | Page | Primary content |
| --- | --- | --- |
| `/` | Profile | Name, headline, intro, system readout, experience, education, two CV links, four featured project cards, optional portrait |
| `/projects/` | Project index | All five projects, ordered by `order` |
| `/projects/llm-serving/` | Project | Serving a 12B dialogue LLM on one GPU |
| `/projects/recommender/` | Project | Rebuilding a character recommender |
| `/projects/realtime-vision/` | Project | 200 Hz multi-camera tracking in C++ |
| `/projects/clickhouse-ai-cache/` | Project | ClickHouse AI-function result cache, badge in review, link to the pull request |
| `/projects/ab-testing/` | Project | Experimentation at product scale. Not linked from the profile featured set |
| `/publications/` | Publications | Summary line, highlighted venues, 17 papers grouped by year |
| `/contact/` | Contact | Five outbound channels, no form |
| any other path | 404 | Heading `SIGNAL LOST` and a link to `/` |

The built `out/` tree contains `index.html` for each route above, `404.html`, `sitemap.xml`, `robots.txt`, both PDFs, `og.png`, and `profile.png` if the portrait ships.

## Shared chrome

Every HTML page except the failure modes below includes:

- A top tab list with accessible names PROFILE, PROJECTS, PUBLICATIONS, CONTACT. The current page's tab is the active one. On viewports under 768px the tab list scrolls horizontally and the page does not.
- A bottom status line containing `Bangkok`, `GMT+7`, `STATUS: OPEN TO ROLES`, and the theme switch (Green, Amber, Cool white).
- A framed bezel at 1440px. At 375px the bezel does not reduce the text column below a readable line.
- Visible focus as an inverted selection on any focused link or button.
- Body text near 70 characters wide.

## Script-off behavior

With JavaScript disabled, `/`, `/projects/`, each project, `/publications/`, and `/contact/` still show their text. The boot overlay is absent. The theme stays green. CV links and outbound contact links still work.

## Boot overlay

Only `/`. It does not replace the profile DOM. It is skipped when `prefers-reduced-motion: reduce` matches, when `boot-seen` is already set for the session, or when storage access throws.

## Featured cards

The profile links to exactly these addresses, and to no other project:

- `/projects/llm-serving/`
- `/projects/recommender/`
- `/projects/realtime-vision/`
- `/projects/clickhouse-ai-cache/`

## CV links

| Control name | Address |
| --- | --- |
| CV: AI Engineer | `/cv/Yury_Davydov_AI_Engineer.pdf` |
| CV: Software Engineer (Full-Stack) | `/cv/Yury_Davydov_Full_Stack.pdf` |

Activating the control downloads or opens that file. The file bytes are the owner-supplied PDFs named in the data model.
