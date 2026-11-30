# Data model: Rebuild the personal site

Entities from the feature spec, plus the fields the build needs to enforce them. There is no database. All of this is repository content read at build time, except theme preference and the boot flag, which live in the browser.

## Profile

Single document, `content/profile.ts`. Not editable as Markdown.

| Field | Rule |
| --- | --- |
| name | Exactly `Yury Davydov` |
| headline | Exactly `AI Engineer: production LLM systems, recommendations, real-time vision` |
| intro | Two or three sentences. May state only: physics graduate and former researcher; 17 papers on spiking neural networks and computer vision; later real-time computer vision research and development; now ships LLM, recommendation, and image and video generation features to paying users of consumer AI apps; designs systems end to end; works with AI coding agents daily |
| location | `Bangkok, Thailand (remote-friendly)` |
| focus | `LLM serving & routing, recommendation systems, applied computer vision` |
| tools | `Python, C++, TypeScript, Go · PyTorch · vLLM · FastAPI · PostgreSQL · Docker/Kubernetes` |
| status | `open to roles` |
| experience | Exactly the three entries below, in that order |
| education | Exactly the two entries below, in that order |
| portrait | Optional. File `public/profile.png`. The page renders without it |

### Experience entry

| Field | Rule |
| --- | --- |
| organization | One of Studio Neiro, MotionX Studio, VIA Technologies |
| title | AI Engineer, AI Engineer, Intelligent Vision intern, in that order |
| start | `2025-06`, `2023-10`, `2023-02` |
| end | `present`, `2025-06`, `2023-06` |
| context | Consumer AI apps, iOS and web, remote; real-time computer vision research and development, Bangkok; Taipei |

Display dates as in the spec (`Jun 2025 – present`, and the two closed ranges). Do not add a computed duration.

### Education entry

| Field | Rule |
| --- | --- |
| degree | `M.S.` then `B.S.` |
| field | Mechanical Engineering & Automation; Physics with Honors |
| institution | National Taipei University of Technology; Moscow State University |
| years | `2021–2023`; `2016–2020` |

## Project

One file, `content/projects/<slug>.md`. Five files.

| Field | Required | Rule |
| --- | --- | --- |
| title | yes | Visitor-facing title from the spec |
| slug | yes | Must match the filename and one of the five slugs below |
| summary | yes | One sentence a card can show. No claim that is absent from the body |
| tags | yes | Short list. No forbidden words |
| period | no | Omit when the spec gives no dates. Never invent one |
| links | no | Only the ClickHouse project has a link, to `https://github.com/ClickHouse/ClickHouse/pull/124076` |
| order | yes | Integer. Index sorts ascending |
| status | yes | `shipped` or `in-review`. Only `clickhouse-ai-cache` is `in-review` |

Body: three headings, in order, `Problem`, `What I built`, `Result`. A few paragraphs total. Build fails if a heading is missing or reordered.

| Slug | Featured on profile | Period shown | Status | Employer shown |
| --- | --- | --- | --- | --- |
| llm-serving | yes | Studio Neiro, 2025–present | shipped | Studio Neiro |
| recommender | yes | none | shipped | Studio Neiro |
| realtime-vision | yes | MotionX Studio, 2023–2025 | shipped | MotionX Studio |
| clickhouse-ai-cache | yes | none | in-review | none |
| ab-testing | no | none | shipped | none |

Allowed claims are the acceptance scenarios in the spec for that project. The ClickHouse page must not contain the word "merged".

Relationship: a profile featured card references a project by slug. A project does not reference the profile.

## Publication

Source file: `content/publications.bib`. The parsed record used by the page:

| Field | Rule |
| --- | --- |
| key | Citation key. `vlasov2021modeling` is excluded before any other rule |
| type | `article` → badge `[JOURNAL]`; `inproceedings` → badge `[CONF]`. Any other type fails the build |
| title | Unmodified parsed title. No translation |
| titleLanguage | `ru` when the title contains Cyrillic, otherwise `en`. Russian titles show `(in Russian)` |
| authors | List of display names, see below |
| venue | `journal` or `booktitle` from the entry. Empty venue fails the build (this also catches a duplicate that lost its venue) |
| year | Four-digit year. Groups on the page sort descending |
| firstAuthor | true only for keys `davydov2022supervised` and `davydov2022monocular` |
| href | `https://scholar.google.com/scholar?q=` + URL-encoded title. No DOI field exists |

After exclusion the list length is 17. Highlight copy on the page, separate from the list, names Neural Networks (2023) and Sensors (2022, 2024). The summary line is the fixed string `17 peer-reviewed papers, 158 citations, h-index 6`.

### Author display

Split the BibTeX `author` field on ` and `.

- Latin names render as initials, a period, then the surname (`Y. Davydov`, `Y. A. Davydov` when a middle initial is present).
- Cyrillic names stay in Cyrillic and use the same initials-then-surname pattern.
- A person is Yury when the surname is `Davydov` or `Давыдов` and the given token is `Yury`, `Yury A`, `YA`, `Y`, `ЮА`, or an initial form of those. That display name is emphasized.
- One pattern for the whole site. Do not leave a raw `Surname, Given` string on the page.

### State

Publications do not have a workflow state. The only transition is source → parsed list, and it happens at build time. Replacing `content/publications.bib` is the update path.

## CV

Two files, no metadata beyond the label.

| Label | Public path | Source copied at implementation |
| --- | --- | --- |
| CV: AI Engineer | `/cv/Yury_Davydov_AI_Engineer.pdf` | `~/Documents/CVs/Yury_Davydov_AI_Engineer.pdf` |
| CV: Software Engineer (Full-Stack) | `/cv/Yury_Davydov_Full_Stack.pdf` | `~/Documents/CVs/claude outputs/Yury_Davydov_Full_Stack.pdf` |

Static files are not given a trailing slash. The links use the `.pdf` paths above.

## Contact channel

Fixed list on the contact page, in this order. No stored messages.

| Label | Value |
| --- | --- |
| Email | `davydov.workbox@gmail.com` (`mailto:`) |
| LinkedIn | `https://www.linkedin.com/in/yury-davydov` |
| GitHub | `https://github.com/vexing-shusher` |
| Google Scholar | `https://scholar.google.com/citations?user=T5ZI8X4AAAAJ&hl=en` |
| ORCID | `https://orcid.org/0000-0002-8596-4196` |

## Theme preference

| Field | Rule |
| --- | --- |
| id | `green`, `amber`, or `white` |
| storage key | `theme` in `localStorage` |
| default | `green` when missing, invalid, or when storage throws |

Transition: visitor selects a theme → script writes the key and sets `data-theme` → next visit's head script reads it before paint. No server round trip.

## Boot flag

| Field | Rule |
| --- | --- |
| storage key | `boot-seen` in `sessionStorage` |
| scope | Profile overlay only, once per session |
| skip | Any key, any tap, reduced motion, storage failure, or scripting disabled |

The flag does not gate rendering of the profile text.

## Copy rules that apply to every entity

A build check scans `content/`, `app/`, and `components/` and fails on:

- `Langfuse`, `Kurchatov`, `Georgia`, `United States`, `LuraTalk`, and the standalone word `US`
- a phone-number pattern
- the phrases `months of` and `years of experience`
- `merged` inside the ClickHouse project file

Missing facts stay as a visible `TODO` in the source. The check does not try to detect a weakness sentence; that stays a manual read in the quickstart.
