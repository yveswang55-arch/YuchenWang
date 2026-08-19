#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.dirname(scriptDirectory);
const defaultContentPath = path.join(repositoryRoot, "v2/content/additions.json");
const defaultSchemaPath = path.join(repositoryRoot, "v2/content/experience.schema.json");
const knownContentTypes = new Set([
  "hero",
  "proof",
  "experience",
  "project",
  "capability",
  "background",
  "contact"
]);

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  console.log(`Usage: node scripts/validate-v2-content.mjs [content-file] [schema-file]

Valid content shapes:
  [<experience record>, ...]
  { "items": [<experience record>, ...] }
  { "experience": [<experience record>, ...] }
  { "experiences": [<experience record>, ...] }
  <single experience record>

Defaults:
  content-file  v2/content/additions.json
  schema-file   v2/content/experience.schema.json`);
  process.exit(0);
}

const contentPath = process.argv[2]
  ? path.resolve(process.cwd(), process.argv[2])
  : defaultContentPath;
const schemaPath = process.argv[3]
  ? path.resolve(process.cwd(), process.argv[3])
  : defaultSchemaPath;

function displayPath(filePath) {
  const relative = path.relative(repositoryRoot, filePath);
  return relative && !relative.startsWith("..") ? relative : filePath;
}

async function readJson(filePath, label) {
  let source;
  try {
    source = await readFile(filePath, "utf8");
  } catch (error) {
    throw new Error(`${label} could not be read at ${displayPath(filePath)}: ${error.message}`);
  }

  try {
    return JSON.parse(source.replace(/^\uFEFF/, ""));
  } catch (error) {
    throw new Error(`${label} is not valid JSON at ${displayPath(filePath)}: ${error.message}`);
  }
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function extractRecords(document) {
  if (Array.isArray(document)) return { records: document, basePath: "$", mixedCollection: false };

  if (!isPlainObject(document)) {
    throw new Error(
      "Content must be an experience record, an array of records, or an object with an items/experience/experiences array."
    );
  }

  if (Array.isArray(document.items)) {
    return { records: document.items, basePath: "$.items", mixedCollection: true };
  }
  if (Array.isArray(document.experience)) {
    return { records: document.experience, basePath: "$.experience", mixedCollection: false };
  }
  if (Array.isArray(document.experiences)) {
    return { records: document.experiences, basePath: "$.experiences", mixedCollection: false };
  }
  if ("id" in document || "locales" in document) {
    return { records: [document], basePath: "$", mixedCollection: false };
  }

  throw new Error(
    "Content object must contain an items array (preferred), an experience/experiences array, or one experience record."
  );
}

function characterLength(value) {
  return [...value].length;
}

function validateDocument(document, schema) {
  const errors = [];
  const { records, basePath, mixedCollection } = extractRecords(document);
  const recordSchema = schema;
  const localeSchema = schema.$defs?.localizedContent;
  const yearMonthPattern = schema.$defs?.yearMonth?.pattern;
  const idPattern = schema.properties?.id?.pattern;
  const contentType = schema.properties?.type?.const;
  const allowedKinds = schema.properties?.kind?.enum;

  if (
    !localeSchema ||
    !yearMonthPattern ||
    !idPattern ||
    contentType !== "experience" ||
    !Array.isArray(allowedKinds)
  ) {
    throw new Error("Experience schema is missing the definitions required by this validator.");
  }

  const monthPattern = new RegExp(yearMonthPattern);
  const recordIdPattern = new RegExp(idPattern);
  const seenIds = new Map();

  function report(jsonPath, message) {
    errors.push({ path: jsonPath, message });
  }

  function requireProperties(value, required, jsonPath) {
    required.forEach((property) => {
      if (!Object.hasOwn(value, property)) report(`${jsonPath}.${property}`, "is required");
    });
  }

  function rejectUnknownProperties(value, allowed, jsonPath) {
    Object.keys(value).forEach((property) => {
      if (!allowed.has(property)) report(`${jsonPath}.${property}`, "is not an allowed property");
    });
  }

  function validateString(value, rules, jsonPath) {
    if (typeof value !== "string") {
      report(jsonPath, "must be a string");
      return;
    }

    const length = characterLength(value);
    if (rules.minLength !== undefined && length < rules.minLength) {
      report(jsonPath, `must contain at least ${rules.minLength} character`);
    }
    if (rules.maxLength !== undefined && length > rules.maxLength) {
      report(jsonPath, `must contain no more than ${rules.maxLength} characters`);
    }
    if (value !== value.trim()) report(jsonPath, "must not start or end with whitespace");
  }

  function validateLocalizedContent(value, jsonPath) {
    if (!isPlainObject(value)) {
      report(jsonPath, "must be an object");
      return;
    }

    const allowed = new Set(Object.keys(localeSchema.properties));
    requireProperties(value, localeSchema.required, jsonPath);
    rejectUnknownProperties(value, allowed, jsonPath);

    for (const field of ["title", "organization", "summary"]) {
      if (Object.hasOwn(value, field)) {
        validateString(value[field], localeSchema.properties[field], `${jsonPath}.${field}`);
      }
    }

    if (!Object.hasOwn(value, "highlights")) return;
    if (!Array.isArray(value.highlights)) {
      report(`${jsonPath}.highlights`, "must be an array");
      return;
    }

    const highlightRules = localeSchema.properties.highlights;
    if (value.highlights.length < highlightRules.minItems) {
      report(`${jsonPath}.highlights`, `must contain at least ${highlightRules.minItems} item`);
    }
    if (value.highlights.length > highlightRules.maxItems) {
      report(`${jsonPath}.highlights`, `must contain no more than ${highlightRules.maxItems} items`);
    }

    const normalizedHighlights = new Set();
    value.highlights.forEach((highlight, index) => {
      const highlightPath = `${jsonPath}.highlights[${index}]`;
      validateString(highlight, highlightRules.items, highlightPath);
      if (typeof highlight !== "string") return;
      const normalized = highlight.trim().toLocaleLowerCase();
      if (normalizedHighlights.has(normalized)) report(highlightPath, "duplicates another highlight");
      normalizedHighlights.add(normalized);
    });
  }

  if (mixedCollection) {
    records.forEach((record, index) => {
      const recordPath = `${basePath}[${index}]`;
      if (!isPlainObject(record)) {
        report(recordPath, "must be an object");
        return;
      }
      if (typeof record.type !== "string" || !knownContentTypes.has(record.type)) {
        report(
          `${recordPath}.type`,
          `must be one of: ${[...knownContentTypes].join(", ")}`
        );
      }
    });
  }

  const recordEntries = records
    .map((record, index) => ({ record, index }))
    .filter(({ record }) => !mixedCollection || record?.type === contentType);

  recordEntries.forEach(({ record, index }) => {
    const recordPath = basePath === "$" && recordEntries.length === 1 && !Array.isArray(document)
      ? "$"
      : `${basePath}[${index}]`;

    if (!isPlainObject(record)) {
      report(recordPath, "must be an object");
      return;
    }

    const allowedRecordProperties = new Set(Object.keys(recordSchema.properties));
    requireProperties(record, recordSchema.required, recordPath);
    rejectUnknownProperties(record, allowedRecordProperties, recordPath);

    if (Object.hasOwn(record, "id")) {
      validateString(record.id, recordSchema.properties.id, `${recordPath}.id`);
      if (typeof record.id === "string" && !recordIdPattern.test(record.id)) {
        report(`${recordPath}.id`, "must use lowercase words joined by hyphens");
      }
      if (typeof record.id === "string") {
        if (seenIds.has(record.id)) {
          report(`${recordPath}.id`, `duplicates ${seenIds.get(record.id)}`);
        } else {
          seenIds.set(record.id, `${recordPath}.id`);
        }
      }
    }

    if (Object.hasOwn(record, "type") && record.type !== contentType) {
      report(`${recordPath}.type`, `must be the fixed content type: ${contentType}`);
    }

    if (Object.hasOwn(record, "kind") && !allowedKinds.includes(record.kind)) {
      report(`${recordPath}.kind`, `must be one of: ${allowedKinds.join(", ")}`);
    }

    if (Object.hasOwn(record, "startDate")) {
      if (typeof record.startDate !== "string" || !monthPattern.test(record.startDate)) {
        report(`${recordPath}.startDate`, "must use YYYY-MM with a valid month");
      }
    }

    if (Object.hasOwn(record, "current") && typeof record.current !== "boolean") {
      report(`${recordPath}.current`, "must be a boolean");
    }

    if (Object.hasOwn(record, "endDate")) {
      if (record.current === true && record.endDate !== null) {
        report(`${recordPath}.endDate`, "must be null when current is true");
      }
      if (
        record.current === false &&
        (typeof record.endDate !== "string" || !monthPattern.test(record.endDate))
      ) {
        report(`${recordPath}.endDate`, "must use YYYY-MM when current is false");
      }
      if (record.current !== true && record.current !== false) {
        if (record.endDate !== null && (typeof record.endDate !== "string" || !monthPattern.test(record.endDate))) {
          report(`${recordPath}.endDate`, "must be null or use YYYY-MM");
        }
      }
    }

    if (
      typeof record.startDate === "string" &&
      monthPattern.test(record.startDate) &&
      typeof record.endDate === "string" &&
      monthPattern.test(record.endDate) &&
      record.endDate < record.startDate
    ) {
      report(`${recordPath}.endDate`, "cannot be earlier than startDate");
    }

    if (Object.hasOwn(record, "order")) {
      const orderRules = recordSchema.properties.order;
      if (!Number.isInteger(record.order)) {
        report(`${recordPath}.order`, "must be an integer");
      } else if (record.order < orderRules.minimum || record.order > orderRules.maximum) {
        report(`${recordPath}.order`, `must be between ${orderRules.minimum} and ${orderRules.maximum}`);
      }
    }

    if (Object.hasOwn(record, "locales")) {
      if (!isPlainObject(record.locales)) {
        report(`${recordPath}.locales`, "must be an object");
      } else {
        const localesSchema = recordSchema.properties.locales;
        const allowedLocales = new Set(Object.keys(localesSchema.properties));
        requireProperties(record.locales, localesSchema.required, `${recordPath}.locales`);
        rejectUnknownProperties(record.locales, allowedLocales, `${recordPath}.locales`);
        if (Object.hasOwn(record.locales, "en")) {
          validateLocalizedContent(record.locales.en, `${recordPath}.locales.en`);
        }
        if (Object.hasOwn(record.locales, "zh")) {
          validateLocalizedContent(record.locales.zh, `${recordPath}.locales.zh`);
        }
      }
    }
  });

  return {
    errors,
    recordCount: recordEntries.length,
    skippedCount: mixedCollection ? records.length - recordEntries.length : 0
  };
}

try {
  const [document, schema] = await Promise.all([
    readJson(contentPath, "Content file"),
    readJson(schemaPath, "Schema file")
  ]);
  const { errors, recordCount, skippedCount } = validateDocument(document, schema);

  if (errors.length) {
    console.error(`Portfolio v2 content validation failed with ${errors.length} issue${errors.length === 1 ? "" : "s"}:`);
    errors.forEach((error) => console.error(`  - ${error.path}: ${error.message}`));
    process.exitCode = 1;
  } else {
    const skippedMessage = skippedCount
      ? ` ${skippedCount} non-experience item${skippedCount === 1 ? " was" : "s were"} outside this schema and skipped.`
      : "";
    console.log(
      `Portfolio v2 content is valid: ${recordCount} experience record${recordCount === 1 ? "" : "s"} checked in ${displayPath(contentPath)}.${skippedMessage}`
    );
  }
} catch (error) {
  console.error(`Portfolio v2 content validation failed: ${error.message}`);
  process.exitCode = 1;
}
