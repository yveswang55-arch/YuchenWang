#!/usr/bin/env node

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.dirname(scriptDirectory);

globalThis.window = { location: { href: "https://example.com/YuchenWang/v2/" } };
await import(path.join(repositoryRoot, "data/profile.js"));

const [
  { mergeAdditions },
  { adaptLegacyPortfolio },
  { selectLocalizedValue },
  { safeHref },
  { resolveProjectFilter }
] = await Promise.all([
  import(path.join(repositoryRoot, "v2/core/content.js")),
  import(path.join(repositoryRoot, "v2/core/legacy-adapter.js")),
  import(path.join(repositoryRoot, "v2/core/i18n.js")),
  import(path.join(repositoryRoot, "v2/core/dom.js")),
  import(path.join(repositoryRoot, "v2/core/render.js"))
]);

assert.equal(safeHref("../assets/resume.pdf"), "../assets/resume.pdf", "Relative assets should remain valid");
assert.equal(safeHref("mailto:yuchen@example.com"), "mailto:yuchen@example.com", "Mail links should remain valid");
assert.equal(safeHref("javascript:alert(1)"), null, "JavaScript links must be rejected");
assert.equal(safeHref("java\nscript:alert(1)"), null, "Control characters must not bypass the protocol allowlist");
assert.equal(safeHref("data:text/html,unsafe"), null, "Data links must be rejected");
assert.equal(safeHref("//example.net/path"), null, "Protocol-relative links must be rejected");

const additions = JSON.parse(
  await readFile(path.join(repositoryRoot, "v2/content/additions.json"), "utf8")
);
const legacy = adaptLegacyPortfolio(window.PORTFOLIO_DATA);
const { model, warnings } = mergeAdditions(legacy, additions);

assert.deepEqual(warnings, [], "V2 additions should merge without warnings");

const baselineExperienceIds = [
  "legacy-experience-data-analytics-customer-experience-department-1",
  "legacy-experience-industry-research-analytics-intern-securities-sales-department-2",
  "legacy-experience-intern-finance-department-3"
];
baselineExperienceIds.forEach((id) => {
  assert.ok(model.experience.some((item) => item.id === id), `${id} should remain available`);
});

assert.ok(
  !model.background.some((item) => item.id === "legacy-leadership-delta-cx-practicum-team-lead-2"),
  "The duplicate Delta leadership record should be hidden"
);

const baselineProjectIds = Array.from({ length: 10 }, (_, index) => `C${String(index + 1).padStart(2, "0")}`);
baselineProjectIds.forEach((id) => {
  assert.ok(model.projects.some((item) => item.id === id), `${id} should remain available`);
});
["C01", "C02", "C03"].forEach((id) => {
  assert.equal(
    model.projects.find((project) => project.id === id)?.featured,
    true,
    `${id} should remain in the curated featured set`
  );
});

const archiveProjects = model.projects.filter((project) => !project.featured);
const sampleCategory = archiveProjects.find((project) => project.category)?.category;
assert.ok(sampleCategory, "The project archive should expose at least one filter category");
const categoryView = resolveProjectFilter(archiveProjects, sampleCategory);
assert.equal(categoryView.activeFilter, sampleCategory, "A known project filter should remain active");
assert.ok(
  categoryView.visibleItems.every((project) => project.category === sampleCategory),
  "A project filter should return only matching archive records"
);
const resetView = resolveProjectFilter(archiveProjects, "not-a-real-category");
assert.equal(resetView.activeFilter, "all", "An unknown project filter should reset safely");
assert.equal(resetView.visibleItems.length, archiveProjects.length, "Resetting should show the full archive");

const delta = model.experience.find((item) =>
  item.locales?.en?.organization?.includes("Delta")
);
assert.ok(delta, "Delta Experience should be present");
assert.equal(delta.kind, "client-practicum", "Delta must be classified as a client practicum");
assert.equal(delta.current, true, "Current Delta practicum should be marked current");

const visibleRecords = [
  model.hero,
  ...model.proof,
  ...model.experience,
  ...model.projects,
  ...model.capabilities,
  ...model.background,
  ...model.contact.items
];

const visibleIds = visibleRecords.map((record) => record.id);
assert.equal(new Set(visibleIds).size, visibleIds.length, "Visible content IDs should remain unique");

visibleRecords.forEach((record) => {
  const selected = selectLocalizedValue(record.locales, "zh");
  assert.equal(selected.usedFallback, false, `${record.id} should have complete Chinese content`);
});

const contactNote = selectLocalizedValue(model.contact.note, "zh");
assert.equal(contactNote.usedFallback, false, "Contact note should have complete Chinese content");

console.log(
  `Portfolio v2 model is coherent: ${visibleRecords.length} visible records, `
  + `${model.experience.length} Experience entries, and ${model.projects.length} projects; `
  + "future records can be added without changing fixed count assertions."
);
