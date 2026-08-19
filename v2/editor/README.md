# Portfolio v2 Experience Draft Editor

This is a static, local-only editor for one bilingual experience record. It does not save to the repository or publish the portfolio. It does not read or upload local files. The editor has no application-package dependencies; its stylesheet requests the same public web fonts as Portfolio v2 when online and falls back to system fonts when offline.

## Use the editor

1. Open `v2/editor/index.html` in a browser, or serve the repository with any static file server and visit `/v2/editor/`.
2. Choose **English** or **中文** from the global language switch in the header. The entire editor interface, field labels, help, validation messages, workflow, and current-language preview follow that choice.
3. Complete the shared fields and the visible language fields, then switch languages and complete the other version. Switching the page language hides but never removes or resets the other language inputs.
4. Follow the completion summary above the language fields. Both language versions are required, while only the currently selected language preview is shown.
5. Review the validation messages and resolve every issue.
6. Choose one of the safe handoff options:
   - **Create GitHub review issue** opens GitHub with a pre-filled title, record summary, JSON draft, and human-review checklist. The user must review and submit the Issue manually. Opening or submitting an Issue does not update the website.
   - **Copy JSON** copies the valid draft for a reviewer.
   - **Download JSON** saves the valid draft locally.
7. After a person approves the content, add the reviewed record to `v2/content/additions.json` through a pull request. The downloaded file itself is only one record; append it to the existing `items` array instead of replacing the whole additions file.

The language switch mirrors Portfolio v2. It reads `?lang=en` or `?lang=zh`, persists the choice under `portfolio-language` in local storage, updates the URL without reloading, and exposes the active button through `aria-pressed`. The export schema remains bilingual regardless of which language is visible.

The GitHub review action targets `yveswang55-arch/YuchenWang`. It builds the URL in the browser with `URL` and `URLSearchParams`, and it is disabled until the draft passes validation. It never calls a GitHub API, reads credentials, creates an Issue automatically, commits code, or publishes the site.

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
