# Contract: metadata and findability

Each HTML page advertises itself to browsers, link previews, and crawlers. Values are absolute on `https://vexing-shusher.github.io`.

## Per page

| Page | `title` ends with | Description covers |
| --- | --- | --- |
| Profile | `Yury Davydov` | AI engineer, production LLM systems, recommendations, real-time vision, open to roles |
| Projects index | `Projects` | Engineering write-ups, not a blog |
| Project | that project's title | The project's `summary` |
| Publications | `Publications` | 17 peer-reviewed papers, 158 citations, h-index 6 |
| Contact | `Contact` | Email and public profiles, no form |
| 404 | `Signal lost` | The page is missing and the profile is the way back |

Every indexable page sets a canonical URL on the production host, including the trailing slash for HTML routes. The 404 page is not listed in the sitemap.

## Share image

One PNG, 1200×630, committed at `public/og.png`, drawn in the green phosphor terminal style. It does not use a game logo, a game character, or the forbidden words. Every indexable page references it with an absolute URL.

## Person description

The profile document includes one Person description that machines can read, with:

- name: Yury Davydov
- job title: AI Engineer
- url: `https://vexing-shusher.github.io/`
- sameAs: the LinkedIn, GitHub, Google Scholar, and ORCID URLs from the contact contract

No telephone field. No address street. Location text on the page may say Bangkok; the person description does not need a postal address.

## Sitemap and crawler policy

The build emits `sitemap.xml` listing only the indexable routes in [pages.md](./pages.md), and `robots.txt` that allows those routes and points at the sitemap. If the App Router metadata files do not appear under `out/` in a static export, the implementation writes the same two files into `public/` instead. The quickstart fails if either file is missing from `out/`.

## Favicon

`app/icon.svg` is an original phosphor glyph (a letter Y or a terminal cursor). It is not a screenshot of a game interface.

## Theme in the first HTML

The document element carries `data-theme` before first paint. The default in the markup is `green`. The head script may replace it with `amber` or `white` only when storage returns one of those values.
