const MONTHS = {
  jan: "01", feb: "02", mar: "03", apr: "04", may: "05", jun: "06",
  jul: "07", aug: "08", sep: "09", oct: "10", nov: "11", dec: "12"
};

const asArray = (value) => Array.isArray(value) ? value : [];

function slug(value) {
  return String(value || "item")
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 64) || "item";
}

function stableLegacyId(prefix, item, index, preferredKey) {
  const preferred = item?.[preferredKey];
  if (preferred) return String(preferred);
  const identity = item?.name || item?.title || item?.role || item?.degree || item?.category || item?.label;
  return `legacy-${prefix}-${slug(identity)}-${index + 1}`;
}

function parseLegacyDates(label) {
  const text = String(label || "");
  const monthYear = [...text.matchAll(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{4})\b/gi)];
  const years = [...text.matchAll(/\b(20\d{2})\b/g)].map((match) => match[1]);

  let startDate = null;
  let endDate = null;

  if (monthYear[0]) {
    startDate = `${monthYear[0][2]}-${MONTHS[monthYear[0][1].slice(0, 3).toLowerCase()]}`;
  } else if (/\bsummer\b/i.test(text) && years[0]) {
    startDate = `${years[0]}-06`;
  } else if (years[0]) {
    startDate = years[0];
  }

  if (/\bpresent\b/i.test(text)) {
    endDate = null;
  } else if (monthYear[1]) {
    endDate = `${monthYear[1][2]}-${MONTHS[monthYear[1][1].slice(0, 3).toLowerCase()]}`;
  } else if (years[1]) {
    endDate = years[1];
  } else if (/\bsummer\b/i.test(text) && years[0]) {
    endDate = `${years[0]}-08`;
  }

  return { startDate, endDate };
}

function localizedEnglish(value) {
  return { en: value };
}

function normalizeLegacyHref(value) {
  const href = String(value || "");
  if (href.startsWith("assets/") || href.startsWith("./assets/")) {
    return `../${href.replace(/^\.\//, "")}`;
  }
  return value;
}

export function adaptLegacyPortfolio(legacy = {}) {
  const proofSignals = asArray(legacy.signals).map((item, index) => ({
    id: stableLegacyId("proof", item, index, "id"),
    type: "proof",
    kind: "signal",
    startDate: null,
    endDate: null,
    locales: localizedEnglish({
      label: item.label,
      value: item.value,
      detailSections: asArray(item.detailSections)
    })
  }));

  const proofStats = asArray(legacy.stats).map((item, index) => ({
    id: stableLegacyId("stat", item, index, "id"),
    type: "proof",
    kind: "stat",
    startDate: null,
    endDate: null,
    locales: localizedEnglish({
      label: item.label,
      value: item.value,
      detailSections: asArray(item.detailSections)
    })
  }));

  const experience = asArray(legacy.experience).map((item, index) => ({
    id: stableLegacyId("experience", item, index, "id"),
    type: "experience",
    ...parseLegacyDates(item.date),
    locales: localizedEnglish({
      date: item.date,
      title: item.title,
      organization: item.organization,
      description: item.description,
      highlights: asArray(item.highlights),
      detailSections: asArray(item.detailSections)
    })
  }));

  const projects = asArray(legacy.projects).map((item, index) => ({
    id: stableLegacyId("project", item, index, "id"),
    type: "project",
    category: item.category,
    featured: typeof item.featured === "boolean" ? item.featured : null,
    startDate: item.startDate || null,
    endDate: item.endDate || null,
    locales: localizedEnglish({
      name: item.name,
      type: item.type,
      metric: item.metric,
      description: item.description,
      impact: asArray(item.impact),
      tech: asArray(item.tech),
      detailSections: asArray(item.detailSections)
    })
  }));

  const capabilities = asArray(legacy.skills).map((item, index) => ({
    id: stableLegacyId("capability", item, index, "id"),
    type: "capability",
    startDate: null,
    endDate: null,
    locales: localizedEnglish({
      title: item.category,
      items: asArray(item.items),
      detailSections: asArray(item.detailSections)
    })
  }));

  const education = asArray(legacy.education).map((item, index) => ({
    id: stableLegacyId("education", item, index, "id"),
    type: "background",
    kind: "education",
    ...parseLegacyDates(item.date),
    locales: localizedEnglish({
      date: item.date,
      title: item.degree,
      organization: item.school,
      location: item.location,
      details: asArray(item.details),
      detailSections: asArray(item.detailSections)
    })
  }));

  const leadership = asArray(legacy.leadership).map((item, index) => ({
    id: stableLegacyId("leadership", item, index, "id"),
    type: "background",
    kind: "leadership",
    ...parseLegacyDates(item.date),
    locales: localizedEnglish({
      date: item.date,
      title: item.role,
      organization: item.organization,
      description: item.description,
      highlights: asArray(item.highlights),
      detailSections: asArray(item.detailSections)
    })
  }));

  const contactItems = asArray(legacy.contact).map((item, index) => ({
    id: stableLegacyId("contact", item, index, "id"),
    type: "contact",
    startDate: null,
    endDate: null,
    href: normalizeLegacyHref(item.href),
    locales: localizedEnglish({ label: item.label, value: item.value })
  }));

  return {
    hero: {
      id: "legacy-hero",
      type: "hero",
      startDate: null,
      endDate: null,
      links: Object.fromEntries(
        Object.entries(legacy.links || {}).map(([name, href]) => [name, normalizeLegacyHref(href)])
      ),
      locales: localizedEnglish({
        name: legacy.name,
        status: legacy.status,
        headline: legacy.headline,
        summary: legacy.summary,
        location: legacy.location
      })
    },
    proof: [...proofSignals, ...proofStats],
    experience,
    projects,
    capabilities,
    background: [...education, ...leadership],
    contact: {
      note: localizedEnglish({ text: legacy.contactNote }),
      items: contactItems
    }
  };
}
