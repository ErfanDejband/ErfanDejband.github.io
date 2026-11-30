# Contract: content files

These are the inputs the build reads. They are not runtime APIs.

## Project Markdown

Path: `content/projects/<slug>.md`

Frontmatter keys, all present except where marked optional:

```yaml
title: string
slug: string          # equals the filename without .md
summary: string
tags: [string]
period: string        # optional; omit rather than leaving empty when unknown
links:                # optional list
  - label: string
    href: string      # absolute http(s) URL
order: number         # unique among projects
status: shipped | in-review
```

Body contract:

1. A heading `Problem`
2. A heading `What I built`
3. A heading `Result`

No heading before `Problem`. No fourth section. The build rejects a file that breaks this shape, a slug that is not one of the five in [data-model.md](../data-model.md), a duplicate `order`, or `status: in-review` on any slug other than `clickhouse-ai-cache`.

The only allowed `links` entry is on `clickhouse-ai-cache`, with `href` exactly `https://github.com/ClickHouse/ClickHouse/pull/124076`.

## Bibliography

Path: `content/publications.bib`

The file is the owner's Google Scholar export. The build's obligations:

- Parse with the pure-JS BibTeX parser. Do not hand-edit titles inside a second generated source that can drift. A checked-in `.bib` is the only publication source.
- Exclude citation key `vlasov2021modeling`.
- Emit 17 records.
- Refuse an entry with an empty venue or a missing year.
- Refuse a type other than `article` or `inproceedings`.
- Do not invent DOIs or article URLs. Title links use the Scholar search form in the data model.

Replacing this file and re-running the build is the supported way to update the list.

## Profile module

Path: `content/profile.ts`

Exports the profile, experience, and education structures in [data-model.md](../data-model.md). It does not read Markdown. Changing the headline, the tool line, or a date happens in this file, and the content check still enforces the fixed strings the spec requires.

## Copy scan

`scripts/check-content.mjs` reads `content/`, `app/`, and `components/` as text and applies the forbidden-string rules in the data model. It does not fetch the network.
