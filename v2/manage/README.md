# Portfolio v2 existing-content manager

`v2/manage/` is a browser-only workspace for drafting changes to records that already exist in
`v2/content/additions.json`. It complements, rather than replaces, `v2/editor/`:

- **Edit existing / 修改现有内容:** open `v2/manage/`.
- **Add a new Experience / 新增 Experience:** open `v2/editor/`.

## Safety model

- The source JSON is loaded with a read-only `fetch`; this page has no write endpoint.
- Drafts live only in the current page memory. Refreshing or closing the page clears them.
- Stable `id` and `type` values are displayed but never exposed as editable controls.
- Copy and download export one complete updated record so unchanged fields are retained exactly.
- The GitHub action only opens a pre-filled **new Issue** page. It cannot submit the Issue, commit
  code, merge a pull request, deploy, or publish the website.
- The Issue body contains a minimal review patch (stable `id`/`type` plus changed fields), rather
  than repeating an entire large project record. If the encoded URL is still too long, the GitHub
  action is disabled and the user is directed to download the full update.
- Editable links accept only `https`, `http`, `mailto`, `tel`, or safe relative paths.
- Dynamic content is constructed with DOM methods and `textContent`; source content is never
  inserted through an HTML-string injection API.

## Editing model

The library currently loads all 34 records and supports type filtering and full-text search.
Records with `hidden: true` are placed in a separate, collapsed migration group so they are not
mistaken for public website content.

For each selected record:

1. Shared fields other than `id`, `type`, and `locales` are editable with controls matched to their
   source value type.
2. The page-header language switch changes the whole workspace between English and Chinese. Only
   the current language's record name, labels, help, status, and localized fields are shown; the
   other language's draft remains intact. `?lang=` takes priority, followed by the shared
   `portfolio-language` preference and then the browser language.
3. Top-level English and Chinese strings are edited as text inputs or text areas.
4. Top-level arrays of strings use one-item-per-line text areas.
5. Nested structures such as `detailSections` stay in a clearly labelled advanced JSON object.
6. The original and full draft JSON remain visible side by side, with a field-level change count.
7. Basic checks cover bilingual presence, blank content, dates, display order, current Experience
   dates, safe links, and advanced JSON syntax. Language-shape differences are shown as review
   notes rather than silently changed.

Switching records retains valid in-session drafts for the current page session. The reset action
restores the selected record from the untouched source copy.

## Local preview

Because the source is loaded with `fetch`, serve the repository over HTTP and open
`/v2/manage/`. Opening `index.html` directly as a `file:` URL is intentionally unsupported.

The interface uses native buttons, form fields, details/summary controls, visible focus styles,
high-contrast paper surfaces, responsive layouts, and keyboard shortcuts (`/` for search, `Esc` to clear search, and
Command/Ctrl+Enter for GitHub review when the draft is valid).
