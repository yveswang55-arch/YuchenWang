import { DEFAULT_UI } from "./i18n.js";
import { adaptLegacyPortfolio } from "./legacy-adapter.js";

const COLLECTION_BY_TYPE = {
  proof: "proof",
  experience: "experience",
  project: "projects",
  capability: "capabilities",
  background: "background",
  contact: "contact"
};

const VALID_TYPES = new Set(["hero", ...Object.keys(COLLECTION_BY_TYPE)]);
const DATE_PATTERN = /^\d{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?)?$/;

async function loadJson(url) {
  const response = await fetch(url, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  return response.json();
}

function mergeUi(ui) {
  return {
    en: { ...DEFAULT_UI.en, ...(ui?.en || {}) },
    zh: { ...DEFAULT_UI.zh, ...(ui?.zh || {}) }
  };
}

function isDateOrNull(value) {
  return value === null || value === "" || (typeof value === "string" && DATE_PATTERN.test(value));
}

function normalizeLocales(locales) {
  if (!locales || typeof locales !== "object") return null;
  const normalized = {};
  if (locales.en && typeof locales.en === "object") normalized.en = { ...locales.en };
  if (locales.zh && typeof locales.zh === "object") normalized.zh = { ...locales.zh };
  return Object.keys(normalized).length ? normalized : null;
}

function normalizeAddition(item, index, warnings) {
  if (!item || typeof item !== "object") {
    warnings.push(`Addition ${index + 1} is not an object.`);
    return null;
  }

  const id = typeof item.id === "string" ? item.id.trim() : "";
  const type = typeof item.type === "string" ? item.type.trim() : "";
  const locales = normalizeLocales(item.locales);

  if (!id || !VALID_TYPES.has(type) || !locales?.en || !isDateOrNull(item.startDate) || !isDateOrNull(item.endDate)) {
    warnings.push(`Addition ${index + 1} does not match the content contract.`);
    return null;
  }

  return {
    id,
    type,
    kind: typeof item.kind === "string" ? item.kind : undefined,
    category: typeof item.category === "string" ? item.category : undefined,
    featured: typeof item.featured === "boolean" ? item.featured : null,
    hidden: typeof item.hidden === "boolean" ? item.hidden : undefined,
    current: typeof item.current === "boolean" ? item.current : undefined,
    order: Number.isInteger(item.order) ? item.order : undefined,
    startDate: item.startDate || null,
    endDate: item.endDate || null,
    href: typeof item.href === "string" ? item.href : undefined,
    locales
  };
}

function mergeLocales(baseLocales, additionLocales) {
  const localeKeys = new Set([
    ...Object.keys(baseLocales || {}),
    ...Object.keys(additionLocales || {})
  ]);
  const locales = {};
  localeKeys.forEach((locale) => {
    locales[locale] = {
      ...(baseLocales?.[locale] || {}),
      ...(additionLocales?.[locale] || {})
    };
  });

  return locales;
}

function selectLocaleFields(content, fields) {
  return Object.fromEntries(
    fields
      .filter((field) => content[field] !== undefined)
      .map((field) => [field, content[field]])
  );
}

function normalizeMergedLocale(type, content) {
  if (type === "experience") {
    return selectLocaleFields({
      ...content,
      summary: content.summary || content.description
    }, ["title", "organization", "summary", "highlights"]);
  }

  const renderedFields = {
    proof: ["label", "value"],
    capability: ["title", "description", "items", "tags"],
    background: [
      "kindLabel",
      "date",
      "title",
      "organization",
      "location",
      "description",
      "details",
      "highlights"
    ],
    contact: ["label", "value"]
  };

  return renderedFields[type]
    ? selectLocaleFields(content, renderedFields[type])
    : content;
}

function mergeRecord(base, addition) {
  const locales = mergeLocales(base?.locales, addition.locales);
  Object.entries(locales).forEach(([locale, content]) => {
    locales[locale] = normalizeMergedLocale(addition.type, content);
  });

  return {
    ...base,
    ...addition,
    locales
  };
}

function upsert(collection, addition) {
  const index = collection.findIndex((item) => item.id === addition.id);
  if (index === -1) return [...collection, addition];
  const next = [...collection];
  next[index] = mergeRecord(next[index], addition);
  return next;
}

function sortExperience(items) {
  return items
    .map((item, index) => ({ item, index }))
    .sort((left, right) => {
      const leftHasOrder = Number.isInteger(left.item.order);
      const rightHasOrder = Number.isInteger(right.item.order);
      if (leftHasOrder && rightHasOrder && left.item.order !== right.item.order) {
        return left.item.order - right.item.order;
      }
      if (leftHasOrder !== rightHasOrder) return leftHasOrder ? -1 : 1;
      const dateOrder = String(right.item.startDate || "").localeCompare(String(left.item.startDate || ""));
      return dateOrder || left.index - right.index;
    })
    .map(({ item }) => item);
}

function applyDefaultFeatured(items) {
  return items.map((item, index) => ({
    ...item,
    featured: typeof item.featured === "boolean" ? item.featured : index < 3
  }));
}

function visibleItems(items) {
  return items.filter((item) => item.hidden !== true);
}

export function mergeAdditions(model, additionsDocument) {
  const warnings = [];
  const rawItems = Array.isArray(additionsDocument?.items) ? additionsDocument.items : [];
  const additions = rawItems
    .map((item, index) => normalizeAddition(item, index, warnings))
    .filter(Boolean);

  const next = {
    ...model,
    proof: [...model.proof],
    experience: [...model.experience],
    projects: [...model.projects],
    capabilities: [...model.capabilities],
    background: [...model.background],
    contact: { ...model.contact, items: [...model.contact.items] }
  };

  additions.forEach((addition) => {
    if (addition.type === "hero") {
      next.hero = mergeRecord(next.hero, addition);
      return;
    }

    if (addition.type === "contact") {
      if (addition.kind === "note") {
        next.contact.note = mergeLocales(next.contact.note, addition.locales);
        return;
      }
      next.contact.items = upsert(next.contact.items, addition);
      return;
    }

    const collectionName = COLLECTION_BY_TYPE[addition.type];
    next[collectionName] = upsert(next[collectionName], addition);
  });

  next.proof = visibleItems(next.proof);
  next.experience = sortExperience(visibleItems(next.experience));
  next.projects = applyDefaultFeatured(visibleItems(next.projects));
  next.capabilities = visibleItems(next.capabilities);
  next.background = visibleItems(next.background);
  next.contact.items = visibleItems(next.contact.items);
  return { model: next, warnings };
}

export async function loadPortfolioContent(legacyData) {
  const warnings = [];
  const uiUrl = new URL("../content/ui.json", import.meta.url);
  const additionsUrl = new URL("../content/additions.json", import.meta.url);

  const [uiResult, additionsResult] = await Promise.allSettled([
    loadJson(uiUrl),
    loadJson(additionsUrl)
  ]);

  const ui = uiResult.status === "fulfilled" ? mergeUi(uiResult.value) : mergeUi(DEFAULT_UI);
  if (uiResult.status === "rejected") warnings.push(`UI labels: ${uiResult.reason.message}`);

  const additions = additionsResult.status === "fulfilled" ? additionsResult.value : { items: [] };
  if (additionsResult.status === "rejected") warnings.push(`Additions: ${additionsResult.reason.message}`);

  const legacyModel = adaptLegacyPortfolio(legacyData);
  const merged = mergeAdditions(legacyModel, additions);
  warnings.push(...merged.warnings);

  return { model: merged.model, ui, warnings };
}
