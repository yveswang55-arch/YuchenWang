import {
  createElement,
  createEmptyState,
  createList,
  createSafeLink,
  createTags,
  replaceChildren,
  safeHref,
  setText
} from "./dom.js";
import { getUiValue, selectLocalizedValue } from "./i18n.js";

const asArray = (value) => Array.isArray(value) ? value : [];

function formatDatePart(value, language) {
  if (!value) return "";
  const parts = String(value).split("-").map(Number);
  if (parts.length === 1) return String(parts[0]);

  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2] || 1));
  return new Intl.DateTimeFormat(language === "zh" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: parts.length > 1 ? "short" : undefined,
    day: parts.length > 2 ? "numeric" : undefined,
    timeZone: "UTC"
  }).format(date);
}

function formatDateRange(item, content, language, ui) {
  if (content.date) return content.date;
  const start = formatDatePart(item.startDate, language);
  if (!start) return "";
  const end = item.endDate
    ? formatDatePart(item.endDate, language)
    : getUiValue(ui, language, "label.present");
  return `${start} — ${end}`;
}

function appendText(parent, tagName, className, text) {
  if (text === undefined || text === null || text === "") return;
  parent.append(createElement(tagName, { className, text }));
}

function appendTags(parent, items) {
  const tags = createTags(asArray(items));
  if (!tags.length) return;
  parent.append(createElement("div", { className: "tag-list" }, tags));
}

function localized(item, language, tracker) {
  const selection = selectLocalizedValue(item?.locales, language);
  tracker.usedFallback ||= selection.usedFallback;
  return selection.value;
}

function renderProofItem(item, content) {
  const card = createElement("article", {
    className: "proof-card",
    dataset: { contentId: item.id, proofKind: item.kind || "proof" }
  });
  appendText(card, "strong", "proof-value", content.value);
  appendText(card, "p", "proof-label", content.label);
  return card;
}

function renderExperienceItem(item, content, language, ui) {
  const card = createElement("article", {
    className: "experience-card",
    dataset: { contentId: item.id }
  });
  appendText(card, "p", "meta", formatDateRange(item, content, language, ui));
  const body = createElement("div", { className: "experience-card__body" });
  appendText(body, "h3", "", content.title);
  appendText(body, "p", "experience-organization", content.organization);
  appendText(body, "p", "experience-description", content.description || content.summary);
  if (asArray(content.highlights).length) body.append(createList(content.highlights, "experience-highlights"));
  card.append(body);
  return card;
}

function renderProjectItem(item, content, compact = false) {
  const card = createElement("article", {
    className: compact ? "project-row" : "project-card",
    dataset: { contentId: item.id, category: item.category || "" }
  });

  if (compact) {
    appendText(card, "span", "project-row__index", item.id);
    appendText(card, "h3", "", content.name || content.title);
    appendText(card, "p", "project-row__meta", [content.type, content.metric].filter(Boolean).join(" · "));
    appendText(card, "span", "project-row__arrow", "↗");
    return card;
  }

  const topLine = [item.id, content.type].filter(Boolean).join(" · ");
  appendText(card, "p", "eyebrow", topLine);
  appendText(card, "h3", "", content.name || content.title);
  appendText(card, "p", "project-description", content.description);
  appendText(card, "p", "meta", content.metric);
  if (!compact && asArray(content.impact).length) {
    card.append(createList(content.impact, "project-impact"));
  }
  appendTags(card, content.tech || content.tags);
  return card;
}

function renderCapabilityItem(item, content) {
  const card = createElement("article", {
    className: "capability-card",
    dataset: { contentId: item.id }
  });
  appendText(card, "h3", "", content.title || content.category);
  appendText(card, "p", "capability-description", content.description);
  const items = asArray(content.items || content.tags);
  if (items.length) card.append(createList(items, "capability-list"));
  return card;
}

function renderBackgroundItem(item, content, language, ui) {
  const card = createElement("article", {
    className: "background-card",
    dataset: { contentId: item.id, backgroundKind: item.kind || "background" }
  });
  appendText(card, "p", "background-card__type", content.kindLabel);
  appendText(card, "h3", "", content.title);
  appendText(card, "p", "background-organization", content.organization);
  appendText(card, "p", "meta", formatDateRange(item, content, language, ui));
  appendText(card, "p", "meta", content.location);
  appendText(card, "p", "background-description", content.description);
  if (asArray(content.details).length) card.append(createList(content.details, "background-details"));
  appendTags(card, content.highlights);
  return card;
}

function renderCollection({ selector, items, language, tracker, emptyText, renderItem }) {
  const children = items.map((item) => renderItem(item, localized(item, language, tracker)));
  return replaceChildren(selector, children.length ? children : [createEmptyState(emptyText)]);
}

export function setContentStatus(ui, language, state, detailState = null) {
  const key = `status.${state}`;
  const detail = detailState ? getUiValue(ui, language, `status.${detailState}`) : "";
  const usedFallback = state === "fallback" || detailState === "fallback";
  document.querySelectorAll("[data-content-status]").forEach((node) => {
    node.dataset.state = state;
    node.dataset.usedFallback = String(usedFallback);
    node.textContent = [getUiValue(ui, language, key), detail].filter(Boolean).join(" ");
    node.hidden = false;
  });
}

export function renderPortfolio(model, ui, language) {
  const tracker = { usedFallback: false };
  const hero = localized(model.hero, language, tracker);

  setText("[data-hero-name], [data-hero-title]", hero.name);
  setText("[data-hero-name-short]", hero.name);
  setText("[data-hero-status]", hero.status);
  setText("[data-hero-headline]", hero.headline);
  setText("[data-hero-summary]", hero.summary);

  const monogram = String(hero.name || "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  setText("[data-hero-monogram]", monogram);

  const resumeHref = safeHref(model.hero.links?.resume);
  document.querySelectorAll("[data-hero-resume]").forEach((link) => {
    if (resumeHref) {
      link.href = resumeHref;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.removeAttribute("aria-disabled");
    } else {
      link.href = "#";
      link.setAttribute("aria-disabled", "true");
    }
  });

  const heroMetaHost = document.querySelector("[data-hero-meta]");
  const hasExplicitMetaHooks = heroMetaHost?.querySelector("[data-hero-status], [data-hero-headline]");
  const heroMeta = [];
  if (!hasExplicitMetaHooks && hero.status) {
    heroMeta.push({ label: getUiValue(ui, language, "hero.statusLabel"), value: hero.status });
  }
  if (!hasExplicitMetaHooks && hero.headline) {
    heroMeta.push({ label: getUiValue(ui, language, "hero.headlineLabel"), value: hero.headline });
  }
  if (!hasExplicitMetaHooks && hero.location) {
    heroMeta.push({ label: getUiValue(ui, language, "hero.locationLabel"), value: hero.location });
  }
  if (heroMetaHost && !hasExplicitMetaHooks) {
    replaceChildren(heroMetaHost, heroMeta.map((item) => createElement("dl", {}, [
      createElement("dt", { text: item.label }),
      createElement("dd", { text: item.value })
    ])));
  }

  renderCollection({
    selector: "[data-proof]",
    items: model.proof,
    language,
    tracker,
    emptyText: getUiValue(ui, language, "empty.proof"),
    renderItem: renderProofItem
  });

  renderCollection({
    selector: "[data-experience]",
    items: model.experience,
    language,
    tracker,
    emptyText: getUiValue(ui, language, "empty.experience"),
    renderItem: (item, content) => renderExperienceItem(item, content, language, ui)
  });

  const featured = model.projects.filter((item) => item.featured);
  const moreProjects = model.projects.filter((item) => !item.featured);

  renderCollection({
    selector: "[data-featured-projects]",
    items: featured,
    language,
    tracker,
    emptyText: getUiValue(ui, language, "empty.projects"),
    renderItem: (item, content) => renderProjectItem(item, content, false)
  });

  renderCollection({
    selector: "[data-more-projects]",
    items: moreProjects,
    language,
    tracker,
    emptyText: getUiValue(ui, language, "empty.projects"),
    renderItem: (item, content) => renderProjectItem(item, content, true)
  });

  renderCollection({
    selector: "[data-capabilities]",
    items: model.capabilities,
    language,
    tracker,
    emptyText: getUiValue(ui, language, "empty.capabilities"),
    renderItem: renderCapabilityItem
  });

  renderCollection({
    selector: "[data-background]",
    items: model.background,
    language,
    tracker,
    emptyText: getUiValue(ui, language, "empty.background"),
    renderItem: (item, content) => {
      const kindKey = item.kind === "leadership" ? "label.leadership" : "label.education";
      return renderBackgroundItem(
        item,
        { ...content, kindLabel: content.kindLabel || getUiValue(ui, language, kindKey) },
        language,
        ui
      );
    }
  });

  const contactNote = selectLocalizedValue(model.contact.note, language);
  tracker.usedFallback ||= contactNote.usedFallback;
  const contactChildren = [];
  if (contactNote.value.text) {
    contactChildren.push(createElement("p", { className: "contact-note", text: contactNote.value.text }));
  }
  model.contact.items.forEach((item) => {
    const content = localized(item, language, tracker);
    contactChildren.push(createSafeLink({
      className: "contact-link",
      href: item.href,
      label: content.label,
      value: content.value
    }));
  });
  replaceChildren(
    "[data-contact]",
    contactChildren.length ? contactChildren : [createEmptyState(getUiValue(ui, language, "empty.contact"))]
  );

  return tracker;
}
