(() => {
  "use strict";

  const LANGUAGE_STORAGE_KEY = "portfolio-language";
  const DEFAULT_LANGUAGE = "en";

  const ui = {
    en: {
      "meta.title": "Experience Draft Editor | Portfolio v2",
      "meta.description": "A local-only bilingual draft editor for Portfolio v2 experience records.",
      "header.return": "Return to Portfolio v2",
      "header.manage": "Edit existing content",
      "header.language": "Language selection",
      "header.badge": "Draft only",
      "intro.eyebrow": "Experience content workspace",
      "intro.title": "Write once. Review both languages.",
      "intro.copy": "Create one structured bilingual experience record. Everything stays in this browser until you copy, download, or open a review page. This editor cannot publish changes.",
      "safety.title": "No automatic publishing",
      "safety.copy": "Nothing here can commit code or update the live site. Every draft still requires human review.",
      "form.section": "01 · Structured input",
      "form.title": "Experience details",
      "form.required": "Required",
      "shared.legend": "Shared fields",
      "field.id": "Record ID",
      "field.kind": "Experience kind",
      "field.startDate": "Start month",
      "field.endDate": "End month",
      "field.order": "Display order",
      "field.current": "This experience is still current",
      "help.id": "Use lowercase words joined by hyphens, for example",
      "help.kindBefore": "The JSON content type stays",
      "help.kindAfter": "this field only selects its category.",
      "help.order": "Lower numbers appear first.",
      "help.current": "When selected, the end month is disabled and exported as null.",
      "kind.select": "Select a kind",
      "kind.employment": "Employment",
      "kind.internship": "Internship",
      "kind.clientPracticum": "Client practicum",
      "kind.research": "Research",
      "kind.leadership": "Leadership",
      "kind.volunteer": "Volunteer",
      "kind.other": "Other",
      "locale.section": "Language content",
      "locale.title": "English content",
      "locale.help": "Use the language switch in the header to edit the Chinese version. Your English input will be preserved.",
      "locale.legend": "English fields",
      "locale.field.title": "Title",
      "locale.field.organization": "Organization",
      "locale.field.summary": "Summary",
      "locale.field.highlights": "Highlights",
      "locale.placeholder.summary": "Describe the scope, your contribution, and the decision value.",
      "locale.placeholder.highlights": "One evidence-based highlight per line\nMapped 32 customer journey variables\nLed a five-member analytics team",
      "locale.help.highlights": "One item per line, up to six.",
      "preview.section": "02 · Live review",
      "preview.title": "English preview",
      "validation.title": "Content check",
      "json.section": "03 · Portable draft",
      "json.title": "Structured JSON",
      "json.copy": "Copy JSON",
      "json.download": "Download JSON",
      "review.section": "04 · Human handoff",
      "review.title": "Request GitHub review",
      "review.button": "Create GitHub review issue",
      "review.help": "This opens GitHub with a safely pre-filled title and draft body. You still choose whether to submit it, and submitting an issue does not publish the website.",
      "workflow.label": "Draft review workflow",
      "workflow.write": "Write",
      "workflow.writeCopy": "Complete both language versions",
      "workflow.check": "Check",
      "workflow.checkCopy": "Resolve validation issues",
      "workflow.review": "Request review",
      "workflow.reviewCopy": "Open and submit the GitHub issue",
      "workflow.approval": "Human approval",
      "workflow.approvalCopy": "Review before any site update",
      "footer.copy": "Draft editor for Portfolio v2. Exported records still require human review."
    },
    zh: {
      "meta.title": "经历草稿编辑器｜Portfolio v2",
      "meta.description": "用于创建 Portfolio v2 双语经历记录的本地草稿编辑器。",
      "header.return": "返回 Portfolio v2",
      "header.manage": "修改现有内容",
      "header.language": "语言选择",
      "header.badge": "仅生成草稿",
      "intro.eyebrow": "经历内容工作台",
      "intro.title": "一次填写，分别审核两种语言。",
      "intro.copy": "在这里创建一条结构化的双语经历记录。除非你主动复制、下载或打开审核页面，所有内容都只保留在当前浏览器中；此编辑器不能直接发布更改。",
      "safety.title": "不会自动发布",
      "safety.copy": "这里不能提交代码或更新线上网站，所有草稿仍需人工审核。",
      "form.section": "01 · 结构化输入",
      "form.title": "经历信息",
      "form.required": "必填",
      "shared.legend": "共用信息",
      "field.id": "记录 ID",
      "field.kind": "经历类别",
      "field.startDate": "开始月份",
      "field.endDate": "结束月份",
      "field.order": "展示顺序",
      "field.current": "这段经历目前仍在进行",
      "help.id": "请使用小写英文单词和连字符，例如",
      "help.kindBefore": "JSON 内容类型始终为",
      "help.kindAfter": "这里只选择经历类别。",
      "help.order": "数字越小，展示位置越靠前。",
      "help.current": "勾选后结束月份会被停用，并以 null 导出。",
      "kind.select": "请选择类别",
      "kind.employment": "全职工作",
      "kind.internship": "实习",
      "kind.clientPracticum": "客户实践项目",
      "kind.research": "研究",
      "kind.leadership": "领导经历",
      "kind.volunteer": "志愿经历",
      "kind.other": "其他",
      "locale.section": "语言内容",
      "locale.title": "中文内容",
      "locale.help": "使用页头的语言开关可以编辑英文版本，已填写的中文内容会完整保留。",
      "locale.legend": "中文字段",
      "locale.field.title": "职位或角色",
      "locale.field.organization": "机构名称",
      "locale.field.summary": "经历概述",
      "locale.field.highlights": "关键成果",
      "locale.placeholder.summary": "说明项目背景、你的贡献以及对决策的价值。",
      "locale.placeholder.highlights": "每行一条有证据的成果\n梳理 32 个客户旅程变量\n带领 5 人分析团队",
      "locale.help.highlights": "每行一条，最多六条。",
      "preview.section": "02 · 实时检查",
      "preview.title": "中文预览",
      "validation.title": "内容检查",
      "json.section": "03 · 可移交草稿",
      "json.title": "结构化 JSON",
      "json.copy": "复制 JSON",
      "json.download": "下载 JSON",
      "review.section": "04 · 人工交接",
      "review.title": "发起 GitHub 审核",
      "review.button": "创建 GitHub 审核 Issue",
      "review.help": "此按钮只会打开安全预填的 GitHub 页面，是否提交仍由你决定；创建 Issue 不会直接发布网站。",
      "workflow.label": "草稿审核流程",
      "workflow.write": "填写",
      "workflow.writeCopy": "完成两个语言版本",
      "workflow.check": "检查",
      "workflow.checkCopy": "修正内容问题",
      "workflow.review": "发起审核",
      "workflow.reviewCopy": "打开并提交 GitHub Issue",
      "workflow.approval": "人工确认",
      "workflow.approvalCopy": "审核后才会更新网站",
      "footer.copy": "Portfolio v2 草稿编辑器。导出的记录仍需人工审核。"
    }
  };

  const form = document.querySelector("#experience-form");
  const currentInput = document.querySelector("#current-role");
  const endDateInput = document.querySelector("#end-date");
  const validationBox = document.querySelector(".validation-box");
  const validationList = document.querySelector("#validation-list");
  const validationStatus = document.querySelector("#validation-status");
  const jsonOutput = document.querySelector("#json-output");
  const copyButton = document.querySelector("#copy-json");
  const downloadButton = document.querySelector("#download-json");
  const reviewIssueButton = document.querySelector("#create-review-issue");
  const reviewState = document.querySelector("#review-state");
  const nextStep = document.querySelector("#next-step");
  const nextStepTitle = document.querySelector("#next-step-title");
  const nextStepCopy = document.querySelector("#next-step-copy");
  const actionMessage = document.querySelector("#action-message");
  const languageProgress = document.querySelector("#language-progress");

  const fieldIds = {
    id: "experience-id",
    kind: "experience-kind",
    startDate: "start-date",
    endDate: "end-date",
    order: "display-order",
    "locales.en.title": "en-title",
    "locales.en.organization": "en-organization",
    "locales.en.summary": "en-summary",
    "locales.en.highlights": "en-highlights",
    "locales.zh.title": "zh-title",
    "locales.zh.organization": "zh-organization",
    "locales.zh.summary": "zh-summary",
    "locales.zh.highlights": "zh-highlights"
  };

  const kindLabels = {
    en: {
      employment: "Employment",
      internship: "Internship",
      "client-practicum": "Client practicum",
      research: "Research",
      leadership: "Leadership",
      volunteer: "Volunteer",
      other: "Other"
    },
    zh: {
      employment: "全职工作",
      internship: "实习",
      "client-practicum": "客户实践项目",
      research: "研究",
      leadership: "领导经历",
      volunteer: "志愿经历",
      other: "其他"
    }
  };

  const placeholders = {
    en: {
      kind: "Select a kind",
      dates: "Add dates",
      title: "English title",
      organization: "Organization",
      summary: "Your English summary will appear here.",
      highlight: "Add at least one English highlight."
    },
    zh: {
      kind: "请选择类别",
      dates: "请填写日期",
      title: "中文职位",
      organization: "机构名称",
      summary: "中文概述将在这里显示。",
      highlight: "请至少添加一条中文成果。"
    }
  };

  let language = resolveLanguage();
  let hasInteracted = false;
  let latestRecord = null;
  let latestErrors = [];
  let hasOpenedReviewPage = false;
  let actionTimer = null;

  function normalizeLanguage(value) {
    const normalized = String(value || "").trim().toLowerCase();
    if (normalized === "zh" || normalized.startsWith("zh-")) return "zh";
    if (normalized === "en" || normalized.startsWith("en-")) return "en";
    return null;
  }

  function resolveLanguage() {
    const urlLanguage = normalizeLanguage(new URL(window.location.href).searchParams.get("lang"));
    if (urlLanguage) return urlLanguage;

    try {
      const storedLanguage = normalizeLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY));
      if (storedLanguage) return storedLanguage;
    } catch {
      // Storage may be unavailable in privacy-focused browser modes.
    }

    return normalizeLanguage(window.navigator.language) || DEFAULT_LANGUAGE;
  }

  function persistLanguage(value) {
    const normalized = normalizeLanguage(value) || DEFAULT_LANGUAGE;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, normalized);
    } catch {
      // The current page can still switch languages without persistence.
    }

    const url = new URL(window.location.href);
    url.searchParams.set("lang", normalized);
    window.history.replaceState(window.history.state, "", url);
    return normalized;
  }

  function uiText(key) {
    return ui[language]?.[key] ?? ui[DEFAULT_LANGUAGE]?.[key] ?? "";
  }

  function reflectLanguage() {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    document.title = uiText("meta.title");
    document.querySelector('meta[name="description"]')?.setAttribute("content", uiText("meta.description"));

    document.querySelectorAll("[data-ui]").forEach((node) => {
      node.textContent = uiText(node.dataset.ui);
    });
    document.querySelectorAll("[data-ui-placeholder]").forEach((node) => {
      node.setAttribute("placeholder", uiText(node.dataset.uiPlaceholder));
    });
    document.querySelectorAll("[data-ui-aria]").forEach((node) => {
      node.setAttribute("aria-label", uiText(node.dataset.uiAria));
    });
    document.querySelectorAll("[data-lang]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === language));
    });
    document.querySelectorAll("[data-locale-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.localePanel !== language;
    });
    document.querySelectorAll("[data-locale-preview]").forEach((preview) => {
      preview.hidden = preview.dataset.localePreview !== language;
    });
  }

  function chooseLanguage(value) {
    const nextLanguage = normalizeLanguage(value);
    if (!nextLanguage || nextLanguage === language) return;
    language = persistLanguage(nextLanguage);
    actionMessage.textContent = "";
    render();
  }

  function inputValue(id) {
    return document.querySelector(`#${id}`).value.trim();
  }

  function parseHighlights(value) {
    return value
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function readRecord() {
    const orderValue = document.querySelector("#display-order").value;
    const parsedOrder = Number(orderValue);

    return {
      id: inputValue("experience-id"),
      type: "experience",
      kind: inputValue("experience-kind"),
      startDate: inputValue("start-date"),
      endDate: currentInput.checked ? null : inputValue("end-date"),
      current: currentInput.checked,
      order: orderValue !== "" && Number.isInteger(parsedOrder) ? parsedOrder : null,
      locales: {
        en: {
          title: inputValue("en-title"),
          organization: inputValue("en-organization"),
          summary: inputValue("en-summary"),
          highlights: parseHighlights(document.querySelector("#en-highlights").value)
        },
        zh: {
          title: inputValue("zh-title"),
          organization: inputValue("zh-organization"),
          summary: inputValue("zh-summary"),
          highlights: parseHighlights(document.querySelector("#zh-highlights").value)
        }
      }
    };
  }

  function addError(errors, field, code, locale = null) {
    errors.push({ field, code, locale });
  }

  function validateLocale(locale, localeName, errors) {
    const prefix = `locales.${localeName}`;
    if (!locale.title) addError(errors, `${prefix}.title`, "locale.title", localeName);
    if (!locale.organization) addError(errors, `${prefix}.organization`, "locale.organization", localeName);
    if (!locale.summary) addError(errors, `${prefix}.summary`, "locale.summary", localeName);
    if (!locale.highlights.length) addError(errors, `${prefix}.highlights`, "locale.highlightsRequired", localeName);
    if (locale.highlights.length > 6) addError(errors, `${prefix}.highlights`, "locale.highlightsMax", localeName);
    if (locale.highlights.some((item) => [...item].length > 240)) {
      addError(errors, `${prefix}.highlights`, "locale.highlightLength", localeName);
    }

    const localeTag = localeName === "zh" ? "zh-CN" : "en";
    const normalizedHighlights = locale.highlights.map((item) => item.toLocaleLowerCase(localeTag));
    if (new Set(normalizedHighlights).size !== normalizedHighlights.length) {
      addError(errors, `${prefix}.highlights`, "locale.highlightsUnique", localeName);
    }
  }

  function validateRecord(record) {
    const errors = [];
    const allowedKinds = Object.keys(kindLabels.en);

    if (!record.id) {
      addError(errors, "id", "id.required");
    } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.id)) {
      addError(errors, "id", "id.pattern");
    }
    if (record.type !== "experience") addError(errors, "type", "type.fixed");
    if (!allowedKinds.includes(record.kind)) addError(errors, "kind", "kind.required");
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(record.startDate)) {
      addError(errors, "startDate", "startDate.required");
    }
    if (!record.current && !/^\d{4}-(0[1-9]|1[0-2])$/.test(record.endDate || "")) {
      addError(errors, "endDate", "endDate.required");
    }
    if (
      record.startDate
      && record.endDate
      && /^\d{4}-\d{2}$/.test(record.startDate)
      && /^\d{4}-\d{2}$/.test(record.endDate)
      && record.endDate < record.startDate
    ) {
      addError(errors, "endDate", "endDate.chronology");
    }
    if (!Number.isInteger(record.order) || record.order < 0 || record.order > 9999) {
      addError(errors, "order", "order.range");
    }

    validateLocale(record.locales.en, "en", errors);
    validateLocale(record.locales.zh, "zh", errors);
    return errors;
  }

  function errorMessage(error) {
    const localeName = error.locale === "zh"
      ? language === "zh" ? "中文" : "Chinese"
      : language === "zh" ? "英文" : "English";

    const messages = language === "zh" ? {
      "id.required": "请填写记录 ID。",
      "id.pattern": "记录 ID 只能使用小写英文、数字和连字符。",
      "type.fixed": "内容类型必须为 experience。",
      "kind.required": "请选择经历类别。",
      "startDate.required": "请选择开始月份。",
      "endDate.required": "请选择结束月份；如果经历仍在进行，请勾选当前状态。",
      "endDate.chronology": "结束月份不能早于开始月份。",
      "order.range": "展示顺序必须是 0 到 9999 之间的整数。",
      "locale.title": `请填写${localeName}职位或角色。`,
      "locale.organization": `请填写${localeName}机构名称。`,
      "locale.summary": `请填写${localeName}经历概述。`,
      "locale.highlightsRequired": `请至少填写一条${localeName}关键成果。`,
      "locale.highlightsMax": `${localeName}最多可以填写六条关键成果。`,
      "locale.highlightLength": `${localeName}每条关键成果不能超过 240 个字符。`,
      "locale.highlightsUnique": `${localeName}关键成果不能重复。`
    } : {
      "id.required": "Record ID is required.",
      "id.pattern": "Record ID must use lowercase words, numbers, and hyphens.",
      "type.fixed": "Content type must be experience.",
      "kind.required": "Select an experience kind.",
      "startDate.required": "Select a start month.",
      "endDate.required": "Select an end month, or mark this experience as current.",
      "endDate.chronology": "The end month cannot be earlier than the start month.",
      "order.range": "Display order must be a whole number from 0 to 9999.",
      "locale.title": `${localeName} title is required.`,
      "locale.organization": `${localeName} organization is required.`,
      "locale.summary": `${localeName} summary is required.`,
      "locale.highlightsRequired": `${localeName} needs at least one highlight.`,
      "locale.highlightsMax": `${localeName} can include at most six highlights.`,
      "locale.highlightLength": `${localeName} highlights must be 240 characters or fewer per item.`,
      "locale.highlightsUnique": `${localeName} highlights must be unique.`
    };
    return messages[error.code] || (language === "zh" ? "请检查此字段。" : "Review this field.");
  }

  function localeCompletion(locale) {
    return [locale.title, locale.organization, locale.summary, locale.highlights.length]
      .filter(Boolean).length;
  }

  function localeIssueCount(errors, locale) {
    return errors.filter(({ field }) => field.startsWith(`locales.${locale}.`)).length;
  }

  function progressPart(locale, record, errors) {
    const complete = localeCompletion(record.locales[locale]);
    const issues = localeIssueCount(errors, locale);
    if (language === "zh") {
      const name = locale === "zh" ? "中文" : "英文";
      return issues > 0 && complete === 4
        ? `${name}已填写 4/4，还有 ${issues} 项需要修正`
        : `${name}已完成 ${complete}/4`;
    }
    const name = locale === "en" ? "English" : "Chinese";
    return issues > 0 && complete === 4
      ? `${name} 4/4 filled with ${issues} ${issues === 1 ? "issue" : "issues"} to revise`
      : `${name} ${complete}/4 complete`;
  }

  function renderLanguageProgress(record, errors) {
    const current = progressPart(language, record, errors);
    const other = progressPart(language === "en" ? "zh" : "en", record, errors);
    languageProgress.textContent = language === "zh"
      ? `${current}。${other}；导出前必须完成两个语言版本。`
      : `${current}. ${other}; both language versions are required for export.`;
  }

  function formatMonth(month, locale) {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month || "")) return "";
    const [year, monthNumber] = month.split("-").map(Number);
    const date = new Date(Date.UTC(year, monthNumber - 1, 1));
    return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", {
      year: "numeric",
      month: locale === "zh" ? "numeric" : "short",
      timeZone: "UTC"
    }).format(date);
  }

  function formatDateRange(record, locale) {
    const start = formatMonth(record.startDate, locale);
    if (!start) return placeholders[locale].dates;
    const end = record.current
      ? locale === "zh" ? "至今" : "Present"
      : formatMonth(record.endDate, locale);
    return end ? `${start} — ${end}` : start;
  }

  function replaceList(list, items, emptyText) {
    list.replaceChildren();
    const values = items.length ? items : [emptyText];
    values.forEach((value) => {
      const item = document.createElement("li");
      item.textContent = value;
      list.append(item);
    });
  }

  function renderPreview(record, locale) {
    const preview = document.querySelector(`[data-preview-locale="${locale}"]`);
    const content = record.locales[locale];
    preview.querySelector("[data-preview-type]").textContent =
      kindLabels[locale][record.kind] || placeholders[locale].kind;
    preview.querySelector("[data-preview-dates]").textContent = formatDateRange(record, locale);
    preview.querySelector("[data-preview-title]").textContent = content.title || placeholders[locale].title;
    preview.querySelector("[data-preview-organization]").textContent =
      content.organization || placeholders[locale].organization;
    preview.querySelector("[data-preview-summary]").textContent = content.summary || placeholders[locale].summary;
    replaceList(
      preview.querySelector("[data-preview-highlights]"),
      content.highlights,
      placeholders[locale].highlight
    );
  }

  function markInvalidFields(errors) {
    Object.values(fieldIds).forEach((id) => {
      document.querySelector(`#${id}`).removeAttribute("aria-invalid");
    });
    errors.forEach(({ field }) => {
      const id = fieldIds[field];
      if (id) document.querySelector(`#${id}`).setAttribute("aria-invalid", "true");
    });
  }

  function renderValidation(errors) {
    const valid = errors.length === 0;
    validationList.replaceChildren();

    if (!hasInteracted) {
      const item = document.createElement("li");
      item.textContent = language === "zh"
        ? "请完成所有必填项，生成有效草稿。"
        : "Complete all required fields to create a valid draft.";
      validationList.append(item);
      validationBox.removeAttribute("data-state");
      validationStatus.removeAttribute("data-state");
      validationStatus.textContent = language === "zh" ? "未完成" : "Incomplete";
      return;
    }

    if (valid) {
      const item = document.createElement("li");
      item.textContent = language === "zh"
        ? "草稿检查已通过，发布前仍需人工审核。"
        : "Draft checks passed. Human review is still required before publishing.";
      validationList.append(item);
      validationBox.dataset.state = "valid";
      validationStatus.dataset.state = "valid";
      validationStatus.textContent = language === "zh" ? "草稿有效" : "Valid draft";
      return;
    }

    errors.forEach((error) => {
      const item = document.createElement("li");
      item.textContent = errorMessage(error);
      validationList.append(item);
    });
    validationBox.dataset.state = "invalid";
    validationStatus.dataset.state = "invalid";
    validationStatus.textContent = language === "zh"
      ? `${errors.length} 项待修正`
      : `${errors.length} ${errors.length === 1 ? "issue" : "issues"}`;
  }

  function setWorkflowStep(name, state) {
    const step = document.querySelector(`[data-workflow-step="${name}"]`);
    if (!state) {
      step.removeAttribute("data-state");
      return;
    }
    step.dataset.state = state;
  }

  function renderWorkflow(errors) {
    const valid = errors.length === 0;
    setWorkflowStep("write", valid ? "complete" : "current");
    setWorkflowStep("check", valid ? "complete" : null);
    setWorkflowStep("review", valid ? "current" : null);
    setWorkflowStep("publish", null);
    reviewIssueButton.disabled = !valid;

    if (!valid) {
      reviewState.dataset.state = "incomplete";
      reviewState.textContent = language === "zh" ? "草稿未完成" : "Draft incomplete";
      nextStep.dataset.state = "incomplete";
      nextStepTitle.textContent = language === "zh"
        ? "下一步：完成必填项"
        : "Next: finish the required fields";
      if (hasInteracted) {
        nextStepCopy.textContent = language === "zh"
          ? `请修正标出的 ${errors.length} 项内容问题。`
          : `Resolve the ${errors.length} highlighted ${errors.length === 1 ? "issue" : "issues"}.`;
      } else {
        nextStepCopy.textContent = language === "zh"
          ? "内容检查通过后，才能打开预填的 GitHub 审核 Issue。"
          : "Once the content check passes, you can open a pre-filled GitHub review issue.";
      }
      return;
    }

    reviewState.dataset.state = hasOpenedReviewPage ? "opened" : "ready";
    reviewState.textContent = language === "zh"
      ? hasOpenedReviewPage ? "已打开审核页" : "可以发起审核"
      : hasOpenedReviewPage ? "Review page opened" : "Ready for review";
    nextStep.dataset.state = "ready";

    if (hasOpenedReviewPage) {
      nextStepTitle.textContent = language === "zh"
        ? "下一步：在 GitHub 确认提交"
        : "Next: submit the issue on GitHub";
      nextStepCopy.textContent = language === "zh"
        ? "请检查预填内容后再提交；网站仍不会自动更新。"
        : "Review the pre-filled content, then submit it on GitHub. The website remains unchanged until a person reviews and integrates it.";
      return;
    }

    nextStepTitle.textContent = language === "zh"
      ? "下一步：打开 GitHub 审核页"
      : "Next: open a GitHub review issue";
    nextStepCopy.textContent = language === "zh"
      ? "下方按钮会预填审核内容，但不会自动提交。"
      : "The button below prepares the draft and reviewer checklist. Nothing is submitted automatically.";
  }

  function updateEndDateState() {
    endDateInput.disabled = currentInput.checked;
    endDateInput.required = !currentInput.checked;
  }

  function render() {
    reflectLanguage();
    const record = readRecord();
    const errors = validateRecord(record);
    latestRecord = record;
    latestErrors = errors;

    renderPreview(record, "en");
    renderPreview(record, "zh");
    renderLanguageProgress(record, errors);
    markInvalidFields(hasInteracted ? errors : []);
    renderValidation(errors);
    jsonOutput.textContent = JSON.stringify(record, null, 2);
    copyButton.disabled = errors.length > 0;
    downloadButton.disabled = errors.length > 0;
    renderWorkflow(errors);
  }

  function buildReviewIssueUrl(record) {
    const issueTitle = `[Portfolio v2] Review experience: ${record.id}`;
    const jsonBlock = JSON.stringify(record, null, 2)
      .split("\n")
      .map((line) => `    ${line}`)
      .join("\n");
    const issueBody = [
      "## Portfolio v2 experience review / 经历内容审核",
      "",
      "> Draft review request only. This issue does not publish or update the website.",
      "> 这只是草稿审核请求；创建 Issue 不会发布或更新网站。",
      "",
      "### Record summary / 记录摘要",
      "",
      `- Record ID / 记录 ID: \`${record.id}\``,
      `- Kind / 类别: \`${record.kind}\``,
      `- Dates / 时间: \`${record.startDate}\` to \`${record.current ? "Present / 至今" : record.endDate}\``,
      "",
      "### Draft JSON / 草稿 JSON",
      "",
      jsonBlock,
      "",
      "### Human review checklist / 人工审核清单",
      "",
      "- [ ] Verify names, dates, claims, and metrics / 核对名称、日期、事实与数据",
      "- [ ] Review English and Chinese meaning / 检查中英文表达是否一致",
      "- [ ] Confirm display order and experience kind / 确认排序和经历类别",
      "- [ ] Approve or revise before integration / 整合到网站前完成批准或修改",
      "",
      "No automated publishing is requested by this issue. / 此 Issue 不授权任何自动发布操作。"
    ].join("\n");
    const issueUrl = new URL("https://github.com/yveswang55-arch/YuchenWang/issues/new");
    issueUrl.searchParams.set("title", issueTitle);
    issueUrl.searchParams.set("body", issueBody);
    return issueUrl.toString();
  }

  function setActionMessage(message, isError = false) {
    window.clearTimeout(actionTimer);
    actionMessage.textContent = message;
    actionMessage.style.color = isError ? "var(--danger)" : "var(--success)";
    actionTimer = window.setTimeout(() => {
      actionMessage.textContent = "";
      actionMessage.style.color = "";
    }, 4200);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.append(helper);
    helper.select();
    const copied = document.execCommand("copy");
    helper.remove();
    if (!copied) throw new Error("Copy was blocked by the browser.");
  }

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => chooseLanguage(button.dataset.lang));
  });

  form.addEventListener("input", () => {
    hasInteracted = true;
    hasOpenedReviewPage = false;
    actionMessage.textContent = "";
    updateEndDateState();
    render();
  });

  form.addEventListener("change", () => {
    hasInteracted = true;
    hasOpenedReviewPage = false;
    updateEndDateState();
    render();
  });

  copyButton.addEventListener("click", async () => {
    if (latestErrors.length) return;
    try {
      await copyText(`${JSON.stringify(latestRecord, null, 2)}\n`);
      setActionMessage(language === "zh"
        ? "JSON 已复制，发布前请继续人工审核。"
        : "JSON copied. Continue with human review before publishing.");
    } catch (error) {
      setActionMessage(
        language === "zh" ? "浏览器无法复制 JSON。" : error.message || "The browser could not copy the JSON.",
        true
      );
    }
  });

  downloadButton.addEventListener("click", () => {
    if (latestErrors.length) return;
    const blob = new Blob([`${JSON.stringify(latestRecord, null, 2)}\n`], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${latestRecord.id || "experience-draft"}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setActionMessage(language === "zh" ? "JSON 草稿已下载，尚未发布。" : "JSON draft downloaded. It has not been published.");
  });

  reviewIssueButton.addEventListener("click", () => {
    if (latestErrors.length || !latestRecord) return;
    const reviewLink = document.createElement("a");
    reviewLink.href = buildReviewIssueUrl(latestRecord);
    reviewLink.target = "_blank";
    reviewLink.rel = "noopener noreferrer";
    document.body.append(reviewLink);
    reviewLink.click();
    reviewLink.remove();
    hasOpenedReviewPage = true;
    renderWorkflow(latestErrors);
    setActionMessage(language === "zh"
      ? "已打开 GitHub 审核页，没有自动提交或发布。"
      : "GitHub review page opened. Nothing was submitted or published automatically.");
  });

  updateEndDateState();
  render();

  window.ExperienceEditor = Object.freeze({
    getLanguage: () => language,
    setLanguage: chooseLanguage,
    getRecord: () => structuredClone(latestRecord)
  });
})();
