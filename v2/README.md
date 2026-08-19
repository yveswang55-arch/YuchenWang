# Portfolio v2 framework

Portfolio v2 is an isolated preview of the next site architecture. The existing
portfolio at the repository root remains unchanged while the new structure,
localization, and content workflow are validated.

## Preview routes

- `/v2/` — the new portfolio information architecture
- `/v2/editor/` — a bilingual Experience draft editor
- `/v2/manage/` — a review-only workspace for updating existing bilingual content

## Architecture

```text
v2/
├── index.html              # semantic page shell
├── styles.css              # responsive visual system
├── app.js                  # application bootstrap
├── core/                   # localization, content adapters, and renderers
├── content/
│   ├── ui.json             # English and Chinese interface copy
│   ├── additions.json      # reviewed V2 content additions
│   └── experience.schema.json
├── editor/                 # add one bilingual Experience draft
└── manage/                 # edit an existing record as a review draft
```

The preview reads the current `data/profile.js` through a compatibility adapter,
so the original wording is not duplicated or rewritten during framework work.
New entries use stable IDs, structured dates, and localized content:

```json
{
  "id": "experience-example",
  "type": "experience",
  "kind": "client-practicum",
  "startDate": "2025-11",
  "endDate": null,
  "current": true,
  "order": 10,
  "locales": {
    "en": {
      "title": "<English title>",
      "organization": "<English organization>",
      "summary": "<English summary>",
      "highlights": ["<Evidence-based highlight>"]
    },
    "zh": {
      "title": "<中文角色>",
      "organization": "<中文机构>",
      "summary": "<中文概述>",
      "highlights": ["<有证据支持的成果>"]
    }
  }
}
```

English is the default locale. Legacy content and partially localized records
can fall back to reviewed English copy rather than publishing machine-generated
text. New Experience drafts are stricter: both English and Chinese fields must
be complete before they pass validation.

## Content workflow

1. For a new Experience, create a bilingual draft in `/v2/editor/` or the GitHub Experience issue form.
2. For an existing record, open `/v2/manage/`, select the visible record, and edit its reviewed fields without changing the stable ID or content type.
3. Validate the generated record or minimal review patch against the V2 content contract.
4. Add the reviewed change to `v2/content/additions.json` in a pull request.
5. Review both languages and the site preview before merging.

Both tools are intentionally review-only. They can copy or download a draft and
open a pre-filled GitHub review page, but they cannot write to the repository,
submit an Issue, merge a pull request, or publish the website.

The same contract is intended for future AI-assisted project ingestion: AI may
produce a draft, but a person approves the content before it is published.

When a legacy record must be replaced rather than displayed twice, a reviewed
addition may set `hidden: true` on the old stable ID. The runtime removes that
record after merging additions; source history remains intact.

For a nontechnical walkthrough of branches, pull requests, checks, merging,
and future Experience updates, see
[`docs/PORTFOLIO_GITHUB_GUIDE.zh-CN.md`](../docs/PORTFOLIO_GITHUB_GUIDE.zh-CN.md).

## Local preview

Serve the repository root with any static web server, then open `/v2/`. Opening
the HTML file directly is not supported because the V2 runtime loads JSON files.

A pull-request branch is not automatically a public GitHub Pages deployment.
After the reviewed PR is merged, V2 is available from the repository's normal
GitHub Pages site under `/v2/`, with the draft tools under `/v2/editor/` and
`/v2/manage/`, while the existing root homepage remains intact.
