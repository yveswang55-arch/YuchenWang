# Portfolio v2 Experience Draft Editor

This is a static, local-only editor for one bilingual experience record. It does not save to the repository or publish the portfolio.

## Use the editor

1. Open `v2/editor/index.html` in a browser, or serve the repository with any static file server and visit `/v2/editor/`.
2. Complete the shared fields and both language columns.
3. Review the English and Chinese previews and resolve every validation message.
4. Copy or download the generated JSON.
5. Add the reviewed record to `v2/content/additions.json` through a pull request. The downloaded file itself is only one record; append it to the existing `items` array instead of replacing the whole additions file.

The additions file uses this top-level shape (its existing `contract` metadata is omitted here for brevity):

```json
{
  "schemaVersion": 1,
  "items": []
}
```

The validator also accepts an array of experience records, an `experience` or `experiences` array, or a single record so that AI-generated drafts can be checked before integration.

## Validate drafts

From the repository root:

```sh
node scripts/validate-v2-content.mjs
```

You can also validate another draft file without copying it into the site:

```sh
node scripts/validate-v2-content.mjs path/to/draft.json
```

Every exported record uses `type: "experience"`. The category selected in the editor is stored separately as `kind`, such as `internship` or `client-practicum`.

The validator has no package dependencies. It checks the fixed content type, allowed experience kinds, bilingual fields, date format and chronology, current-role rules, display order, duplicate IDs, unsupported fields, and highlight limits. In the shared `additions.json` collection it validates records whose `type` is `experience`; records governed by other content schemas are left untouched.

## Review-only paths

- The GitHub Issue Form collects the same fields but only creates an issue.
- The GitHub Actions workflow reads and validates content. It has read-only repository permissions and never commits or publishes changes.
