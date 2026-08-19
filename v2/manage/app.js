(() => {
  "use strict";

  const SOURCE_URL = "../content/additions.json";
  const ISSUE_URL = "https://github.com/yveswang55-arch/YuchenWang/issues/new";
  const MAX_ISSUE_URL_LENGTH = 7000;
  const LANGUAGE_STORAGE_KEY = "portfolio-language";
  const KNOWN_TYPES = [
    "hero",
    "proof",
    "experience",
    "project",
    "capability",
    "background",
    "contact"
  ];
  const PREFERRED_SHARED_ORDER = [
    "kind",
    "category",
    "startDate",
    "endDate",
    "current",
    "order",
    "featured",
    "hidden",
    "href"
  ];
  const LONG_TEXT_KEYS = new Set([
    "status",
    "headline",
    "summary",
    "description",
    "impact",
    "text"
  ]);
  const TYPE_LABELS = {
    en: { hero: "Hero", proof: "Proof", experience: "Experience", project: "Project", capability: "Capability", background: "Background", contact: "Contact" },
    zh: { hero: "首页介绍", proof: "数据与信号", experience: "经历", project: "项目", capability: "能力", background: "背景", contact: "联系" }
  };
  const FIELD_LABELS = {
    en: {
      category: "Category", current: "Current", endDate: "End date", featured: "Featured",
      hidden: "Hidden", href: "Link", kind: "Subtype", order: "Display order", startDate: "Start date",
      date: "Date", description: "Description", details: "Details", headline: "Headline", highlights: "Highlights",
      impact: "Impact", items: "Items", label: "Label", location: "Location", metric: "Metric", name: "Name",
      organization: "Organization", status: "Status", summary: "Summary", tech: "Tools", text: "Text",
      title: "Title", type: "Display type", value: "Value"
    },
    zh: {
      category: "项目类别", current: "目前进行中", endDate: "结束日期", featured: "精选项目",
      hidden: "从页面隐藏", href: "链接", kind: "子类型", order: "展示顺序", startDate: "开始日期",
      date: "日期", description: "描述", details: "详细内容", headline: "标题", highlights: "亮点", impact: "业务价值",
      items: "项目", label: "标签", location: "地点", metric: "核心指标", name: "名称", organization: "机构",
      status: "状态", summary: "概述", tech: "工具", text: "文本", title: "标题", type: "展示类型", value: "内容"
    }
  };
  const UI = {
    en: {
      skip: "Skip to editor", brandAria: "Return to Portfolio v2", navAria: "Content tools",
      navPortfolio: "Portfolio", navAdd: "Add Experience", navEdit: "Edit existing", languageAria: "Language selection",
      draftBadge: "Review draft only", introEyebrow: "Existing content workspace", title: "Content Studio",
      introLead: "Revise a published record here.", introAddLink: "Use the separate workspace to add a new Experience.",
      safetyTitle: "Nothing is saved or published automatically.", safetyCopy: "Refreshing the page clears this browser draft.",
      loading: "Loading source content…", sourceRecords: "source records", modifiedRecords: "modified records",
      findKicker: "01 · Find a record", libraryTitle: "Content library", searchLabel: "Search",
      searchPlaceholder: "Title, ID, keyword…", searchHelpBefore: "Press", searchHelpAfter: "to focus; Esc to clear.",
      typeLabel: "Content type", allTypes: "All types", noMatches: "No matching records.",
      preparing: "Preparing the content library…", loadError: "Source content could not be loaded.",
      loadHelp: "Please open this page through the Portfolio preview or GitHub Pages, not as a local file.",
      editKicker: "02 · Edit selected record", selectRecord: "Select a record", selectRecordHelp: "Choose a record from the library.",
      lockedId: "Locked ID", lockedType: "Locked type", sharedLegend: "Shared metadata",
      sharedHelp: "The stable ID and content type stay locked. Other source fields remain editable.",
      contentHeading: "English content", otherLanguageComplete: "Chinese content is complete.", otherLanguageIssue: "Chinese content needs attention.",
      reviewKicker: "03 · Check & hand off", reviewTitle: "Review this update", fieldsChanged: "fields changed",
      reset: "Reset record", copy: "Copy update JSON", download: "Download update", openReview: "Open GitHub review",
      issueHelp: "Opens a pre-filled GitHub page in a new tab. You still decide whether to submit; an Issue cannot publish the site.",
      comparison: "Original vs draft", original: "Original", readOnly: "Read only", updateDraft: "Update draft",
      footer: "Source stays read only until a reviewed update is integrated.", visible: "visible", hidden: "hidden",
      source: "Source", modified: "Modified", hiddenRecord: "Hidden", hiddenGroup: "Hidden migration records",
      enabled: "Enabled", disabled: "Disabled", nullPlaceholder: "null / leave blank", onePerLine: "One item per line.",
      nestedError: "Fix the JSON: {message}", advancedMove: "Move \"{key}\" to the simple fields above.",
      noChanges: "No changes yet", editToCreate: "Edit a field to create an update draft.",
      issues: "{count} {label} to fix", issueSingular: "issue", issuePlural: "issues",
      validNotes: "Valid draft with notes", readyReview: "Ready for human review",
      checksPassed: "Checks passed. This is still an unpublished browser draft.",
      shapeWarning: "Language field shapes differ: {fields}. Confirm that this is intentional.",
      issueTooLong: "The GitHub pre-fill is too large. Download the full update and attach it for review instead.",
      unchanged: "Unchanged", changed: "{count} changed", loadReady: "{count} records loaded",
      sourceUnavailable: "Source unavailable", resetDone: "Record reset to the source version. Nothing was published.",
      copyDone: "Full update JSON copied. Nothing was submitted or published.", copyError: "The browser could not copy the update.",
      downloadDone: "Full update downloaded. Nothing was submitted or published.",
      reviewOpened: "GitHub review page opened. Nothing was submitted.", reviewOpenError: "The GitHub review page could not be opened.",
      contactNote: "Contact availability note", hiddenSubtitle: "This migration record is not shown on the public page.",
      editSubtitle: "Edit this {type} record in English.", currentLocale: "English",
      blankError: "{path} cannot be blank.", emptyListError: "{path} cannot be an empty list.",
      stableIdError: "Stable ID cannot change.", lockedTypeError: "Content type cannot change.", unknownTypeError: "Unknown content type.",
      bilingualMissing: "Bilingual content is missing.", localeRequired: "{locale} content is required.",
      dateError: "{field} must use YYYY, YYYY-MM, YYYY-MM-DD, or null.", orderError: "Display order must be an integer from 0 to 9999.",
      currentEndError: "A current Experience must use a null end date.", hrefError: "Link must use https, http, mailto, tel, or a safe relative path."
    },
    zh: {
      skip: "跳到编辑区", brandAria: "返回 Portfolio v2", navAria: "内容工具",
      navPortfolio: "主站", navAdd: "新增经历", navEdit: "修改现有内容", languageAria: "语言选择",
      draftBadge: "仅生成审核草稿", introEyebrow: "现有内容工作台", title: "内容工作台",
      introLead: "在这里修改已有记录。", introAddLink: "如需新增经历，请使用独立工作台。",
      safetyTitle: "不会自动保存或发布。", safetyCopy: "刷新页面会清空本次浏览器草稿。",
      loading: "正在读取源内容…", sourceRecords: "条源记录", modifiedRecords: "条已修改记录",
      findKicker: "01 · 查找记录", libraryTitle: "内容库", searchLabel: "搜索",
      searchPlaceholder: "标题、ID 或关键词…", searchHelpBefore: "按", searchHelpAfter: "键聚焦搜索；按 Esc 清空。",
      typeLabel: "内容类型", allTypes: "全部类型", noMatches: "没有找到匹配的记录。",
      preparing: "正在准备内容库…", loadError: "无法读取源内容。",
      loadHelp: "请通过 Portfolio 预览或 GitHub Pages 打开此页，不要直接打开本地文件。",
      editKicker: "02 · 修改选中记录", selectRecord: "选择一条记录", selectRecordHelp: "请从内容库中选择要修改的记录。",
      lockedId: "锁定 ID", lockedType: "锁定类型", sharedLegend: "共用信息",
      sharedHelp: "稳定 ID 和内容类型不可修改，其他源字段可编辑。",
      contentHeading: "中文内容", otherLanguageComplete: "英文内容完整。", otherLanguageIssue: "英文内容需要检查。",
      reviewKicker: "03 · 检查与审核", reviewTitle: "检查这条更新", fieldsChanged: "个字段已修改",
      reset: "撤销本条修改", copy: "复制更新 JSON", download: "下载更新", openReview: "打开 GitHub 审核",
      issueHelp: "将在新标签页打开 GitHub 预填页面，仍由你决定是否提交；Issue 不能直接发布网站。",
      comparison: "原始内容与修改草稿", original: "原始内容", readOnly: "只读", updateDraft: "更新草稿",
      footer: "源内容始终只读，只有经人工审核的更新才会进入网站。", visible: "条可见", hidden: "条已隐藏",
      source: "源内容", modified: "已修改", hiddenRecord: "已隐藏", hiddenGroup: "已隐藏的迁移记录",
      enabled: "已启用", disabled: "未启用", nullPlaceholder: "留空表示 null", onePerLine: "每行一项。",
      nestedError: "请修正 JSON：{message}", advancedMove: "请在上方普通字段中修改“{key}”。",
      noChanges: "尚未修改", editToCreate: "修改任一字段后将生成更新草稿。",
      issues: "{count} 项待修正", issueSingular: "", issuePlural: "",
      validNotes: "草稿有效，请留意提示", readyReview: "可发起人工审核",
      checksPassed: "检查通过，但仍是未发布的浏览器草稿。",
      shapeWarning: "中英文字段结构不一致：{fields}。请确认这是预期设计。",
      issueTooLong: "GitHub 预填内容过长，请下载完整更新后再发起审核。",
      unchanged: "未修改", changed: "已修改 {count} 处", loadReady: "已读取 {count} 条记录",
      sourceUnavailable: "源内容不可用", resetDone: "已恢复为源内容，未发布任何变更。",
      copyDone: "已复制完整更新 JSON，尚未提交或发布。", copyError: "浏览器无法复制更新。",
      downloadDone: "已下载完整更新，尚未提交或发布。",
      reviewOpened: "已打开 GitHub 预填页，尚未提交。", reviewOpenError: "无法打开 GitHub 审核页。",
      contactNote: "联系说明", hiddenSubtitle: "这是一条不在公开页面展示的迁移记录。",
      editSubtitle: "修改这条{type}记录的中文内容。", currentLocale: "中文",
      blankError: "{path} 不能为空。", emptyListError: "{path} 不能为空列表。",
      stableIdError: "稳定 ID 不可修改。", lockedTypeError: "内容类型不可修改。", unknownTypeError: "内容类型未知。",
      bilingualMissing: "缺少双语内容。", localeRequired: "缺少{locale}内容。",
      dateError: "{field} 必须使用 YYYY、YYYY-MM、YYYY-MM-DD 或 null。", orderError: "展示顺序必须是 0–9999 的整数。",
      currentEndError: "进行中的经历必须将结束日期留空。", hrefError: "链接必须使用 https、http、mailto、tel 或安全的相对路径。"
    }
  };

  const elements = {
    languageButtons: [...document.querySelectorAll("[data-language]")],
    loadStatus: document.querySelector("#load-status"),
    sourceCount: document.querySelector("#source-count"),
    modifiedRecordCount: document.querySelector("#modified-record-count"),
    search: document.querySelector("#record-search"),
    typeFilter: document.querySelector("#type-filter"),
    resultCount: document.querySelector("#result-count"),
    recordList: document.querySelector("#record-list"),
    emptyResults: document.querySelector("#empty-results"),
    loadingState: document.querySelector("#loading-state"),
    errorState: document.querySelector("#error-state"),
    errorMessage: document.querySelector("#error-message"),
    editorWorkspace: document.querySelector("#editor-workspace"),
    editorTitle: document.querySelector("#editor-title"),
    editorSubtitle: document.querySelector("#editor-subtitle"),
    lockedId: document.querySelector("#locked-id"),
    lockedType: document.querySelector("#locked-type"),
    sharedFields: document.querySelector("#shared-fields"),
    enFields: document.querySelector("#en-fields"),
    zhFields: document.querySelector("#zh-fields"),
    enPanel: document.querySelector("#locale-panel-en"),
    zhPanel: document.querySelector("#locale-panel-zh"),
    languageCompletion: document.querySelector("#language-completion"),
    activeLanguageBadge: document.querySelector("#active-language-badge"),
    enAdvancedDetails: document.querySelector("#en-advanced-details"),
    zhAdvancedDetails: document.querySelector("#zh-advanced-details"),
    enAdvancedJson: document.querySelector("#en-advanced-json"),
    zhAdvancedJson: document.querySelector("#zh-advanced-json"),
    enAdvancedError: document.querySelector("#en-advanced-error"),
    zhAdvancedError: document.querySelector("#zh-advanced-error"),
    validationCard: document.querySelector("#validation-card"),
    validationTitle: document.querySelector("#validation-title"),
    validationList: document.querySelector("#validation-list"),
    changeCount: document.querySelector("#change-count"),
    resetRecord: document.querySelector("#reset-record"),
    copyUpdate: document.querySelector("#copy-update"),
    downloadUpdate: document.querySelector("#download-update"),
    openReviewIssue: document.querySelector("#open-review-issue"),
    originalJson: document.querySelector("#original-json"),
    draftJson: document.querySelector("#draft-json"),
    draftStatus: document.querySelector("#draft-status"),
    actionMessage: document.querySelector("#action-message")
  };

  const state = {
    source: [],
    originals: new Map(),
    drafts: new Map(),
    buffers: new Map(),
    selectedId: null,
    activeOriginal: null,
    activeDraft: null,
    advancedErrors: { en: "", zh: "" },
    language: resolveLanguage(),
    fieldInputs: new Map(),
    latestValidation: { errors: [], warnings: [] },
    actionTimer: null
  };

  function normalizeLanguage(value) {
    const normalized = String(value || "").trim().toLowerCase();
    if (normalized === "zh" || normalized.startsWith("zh-")) return "zh";
    if (normalized === "en" || normalized.startsWith("en-")) return "en";
    return null;
  }

  function resolveLanguage() {
    const url = new URL(window.location.href);
    const fromUrl = normalizeLanguage(url.searchParams.get("lang"));
    if (fromUrl) return fromUrl;
    try {
      const stored = normalizeLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY));
      if (stored) return stored;
    } catch (_error) {
      // Language preference remains optional in privacy-focused browser modes.
    }
    return normalizeLanguage(window.navigator.language) || "en";
  }

  function persistLanguage(language) {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch (_error) {
      // Language preference remains optional in privacy-focused browser modes.
    }
    const url = new URL(window.location.href);
    url.searchParams.set("lang", language);
    window.history.replaceState(window.history.state, "", url);
  }

  function t(key, replacements = {}) {
    let value = UI[state.language]?.[key] ?? UI.en[key] ?? key;
    Object.entries(replacements).forEach(([name, replacement]) => {
      value = value.replaceAll(`{${name}}`, String(replacement));
    });
    return value;
  }

  function typeLabel(type) {
    return TYPE_LABELS[state.language]?.[type] || humanize(type);
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.language === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
      node.setAttribute("aria-label", t(node.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      node.setAttribute("placeholder", t(node.dataset.i18nPlaceholder));
    });
    elements.languageButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === state.language));
    });
    elements.enPanel.hidden = state.language !== "en";
    elements.zhPanel.hidden = state.language !== "zh";
    elements.activeLanguageBadge.textContent = t("currentLocale");
    elements.languageCompletion.textContent = t("otherLanguageComplete");
    if (state.source.length) elements.loadStatus.textContent = t("loadReady", { count: state.source.length });
    document.title = state.language === "zh" ? "内容工作台 | Portfolio v2" : "Content Studio | Portfolio v2";
  }

  function clone(value) {
    if (typeof structuredClone === "function") return structuredClone(value);
    return JSON.parse(JSON.stringify(value));
  }

  function isPlainObject(value) {
    return Boolean(value) && typeof value === "object" && !Array.isArray(value);
  }

  function isSimpleLocaleValue(value) {
    return typeof value === "string" || (Array.isArray(value) && value.every((item) => typeof item === "string"));
  }

  function sameValue(left, right) {
    return JSON.stringify(left) === JSON.stringify(right);
  }

  function humanize(value) {
    return String(value)
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/[-_]+/g, " ")
      .replace(/^./, (letter) => letter.toUpperCase());
  }

  function fieldLabel(key) {
    return FIELD_LABELS[state.language]?.[key] || humanize(key);
  }

  function preferredSort(keys, preferred = []) {
    return [...keys].sort((left, right) => {
      const leftIndex = preferred.indexOf(left);
      const rightIndex = preferred.indexOf(right);
      if (leftIndex !== -1 || rightIndex !== -1) {
        if (leftIndex === -1) return 1;
        if (rightIndex === -1) return -1;
        return leftIndex - rightIndex;
      }
      return left.localeCompare(right);
    });
  }

  function getDisplayName(record) {
    if (record.id === "contact-note") return t("contactNote");
    const localized = record.locales && record.locales[state.language] ? record.locales[state.language] : {};
    const candidates = ["name", "title", "headline", "label", "organization", "value"];
    const value = candidates.map((key) => localized[key]).find((candidate) => typeof candidate === "string" && candidate.trim());
    return value || humanize(record.id);
  }

  function searchText(record) {
    return `${record.id} ${record.type} ${getDisplayName(record)} ${JSON.stringify(record.locales || {})}`.toLocaleLowerCase();
  }

  function renderTypeOptions() {
    const counts = new Map();
    state.source.forEach((record) => counts.set(record.type, (counts.get(record.type) || 0) + 1));
    const fragment = document.createDocumentFragment();
    const all = document.createElement("option");
    all.value = "all";
    all.textContent = t("allTypes");
    fragment.append(all);
    [...counts.keys()]
      .sort((left, right) => KNOWN_TYPES.indexOf(left) - KNOWN_TYPES.indexOf(right))
      .forEach((type) => {
        const option = document.createElement("option");
        option.value = type;
        option.textContent = `${typeLabel(type)} (${counts.get(type)})`;
        fragment.append(option);
      });
    const selectedType = elements.typeFilter.value || "all";
    elements.typeFilter.replaceChildren(fragment);
    elements.typeFilter.value = [...elements.typeFilter.options].some((option) => option.value === selectedType)
      ? selectedType
      : "all";
  }

  function createRecordButton(record, hidden = false) {
    const wrapper = document.createElement("div");
    wrapper.setAttribute("role", "listitem");

    const button = document.createElement("button");
    button.type = "button";
    button.className = "record-button";
    button.dataset.recordId = record.id;
    button.dataset.type = record.type;
    button.setAttribute("aria-pressed", String(record.id === state.selectedId));
    if (record.id === state.selectedId) button.dataset.selected = "true";
    if (state.drafts.has(record.id)) button.dataset.modified = "true";

    const meta = document.createElement("span");
    meta.className = "record-button__meta";
    const type = document.createElement("span");
    type.textContent = typeLabel(record.type);
    const flag = document.createElement("span");
    flag.textContent = hidden ? t("hiddenRecord") : state.drafts.has(record.id) ? t("modified") : t("source");
    meta.append(type, flag);

    const title = document.createElement("strong");
    title.textContent = getDisplayName(record);
    const id = document.createElement("code");
    id.textContent = record.id;
    button.append(meta, title, id);
    button.addEventListener("click", () => selectRecord(record.id));
    wrapper.append(button);
    return wrapper;
  }

  function renderRecordList() {
    const query = elements.search.value.trim().toLocaleLowerCase();
    const type = elements.typeFilter.value;
    const matches = state.source.filter((record) => {
      const typeMatches = type === "all" || record.type === type;
      return typeMatches && (!query || searchText(record).includes(query));
    });
    const visible = matches.filter((record) => record.hidden !== true);
    const hidden = matches.filter((record) => record.hidden === true);
    const fragment = document.createDocumentFragment();

    visible.forEach((record) => fragment.append(createRecordButton(record)));

    if (hidden.length) {
      const group = document.createElement("details");
      group.className = "hidden-records";
      if (query && visible.length === 0) group.open = true;
      const summary = document.createElement("summary");
      summary.textContent = `${t("hiddenGroup")} (${hidden.length})`;
      const list = document.createElement("div");
      list.className = "hidden-record-list";
      list.setAttribute("role", "list");
      hidden.forEach((record) => list.append(createRecordButton(record, true)));
      group.append(summary, list);
      fragment.append(group);
    }

    elements.recordList.replaceChildren(fragment);
    elements.emptyResults.hidden = matches.length !== 0;
    elements.resultCount.textContent = hidden.length
      ? `${visible.length} ${t("visible")} + ${hidden.length} ${t("hidden")} / ${state.source.length}`
      : `${visible.length} / ${state.source.length}`;
  }

  function simpleSharedInput(key, value) {
    const label = document.createElement("label");
    label.className = "field";
    const labelText = document.createElement("span");
    labelText.textContent = fieldLabel(key);
    label.append(labelText);

    let input;
    if (typeof value === "boolean") {
      label.classList.add("checkbox-field");
      input = document.createElement("input");
      input.type = "checkbox";
      input.checked = value;
      const copy = document.createElement("span");
      const strong = document.createElement("strong");
      strong.textContent = value ? t("enabled") : t("disabled");
      copy.append(strong, labelText);
      label.replaceChildren(input, copy);
      input.addEventListener("change", () => {
        state.activeDraft[key] = input.checked;
        strong.textContent = input.checked ? t("enabled") : t("disabled");
        afterDraftEdit();
      });
    } else if (typeof value === "number") {
      input = document.createElement("input");
      input.type = "number";
      input.step = Number.isInteger(value) ? "1" : "any";
      input.value = String(value);
      input.addEventListener("input", () => {
        state.activeDraft[key] = input.value === "" ? null : Number(input.value);
        afterDraftEdit();
      });
      label.append(input);
    } else if (value === null || typeof value === "string") {
      input = document.createElement("input");
      input.type = "text";
      input.value = value === null ? "" : value;
      if (value === null) input.placeholder = t("nullPlaceholder");
      input.addEventListener("input", () => {
        state.activeDraft[key] = value === null && input.value.trim() === "" ? null : input.value;
        afterDraftEdit();
      });
      label.append(input);
    } else {
      input = document.createElement("textarea");
      input.className = "code-input";
      input.rows = 7;
      input.spellcheck = false;
      input.value = JSON.stringify(value, null, 2);
      const error = document.createElement("span");
      error.className = "field-error";
      input.addEventListener("input", () => {
        try {
          state.activeDraft[key] = JSON.parse(input.value);
          input.removeAttribute("aria-invalid");
          error.textContent = "";
        } catch (_error) {
          input.setAttribute("aria-invalid", "true");
          error.textContent = t("nestedError", { message: state.language === "zh" ? "请输入有效 JSON。" : "Use valid JSON." });
        }
        afterDraftEdit();
      });
      label.append(input, error);
    }

    const path = key;
    state.fieldInputs.set(path, input);
    input.dataset.fieldPath = path;
    return label;
  }

  function renderSharedFields() {
    state.fieldInputs.clear();
    const keys = Object.keys(state.activeDraft).filter((key) => !["id", "type", "locales"].includes(key));
    const fragment = document.createDocumentFragment();
    preferredSort(keys, PREFERRED_SHARED_ORDER).forEach((key) => {
      fragment.append(simpleSharedInput(key, state.activeDraft[key]));
    });
    elements.sharedFields.replaceChildren(fragment);
  }

  function localeField(locale, key, value) {
    const label = document.createElement("label");
    label.className = "field";
    const heading = document.createElement("span");
    heading.textContent = fieldLabel(key);
    label.append(heading);

    let input;
    if (typeof value === "string") {
      input = LONG_TEXT_KEYS.has(key) || value.length > 90
        ? document.createElement("textarea")
        : document.createElement("input");
      if (input instanceof HTMLTextAreaElement) {
        input.rows = Math.min(8, Math.max(3, Math.ceil(value.length / 70)));
      } else {
        input.type = "text";
      }
      input.value = value;
      input.addEventListener("input", () => {
        state.activeDraft.locales[locale][key] = input.value;
        afterDraftEdit();
      });
    } else {
      input = document.createElement("textarea");
      input.rows = Math.min(10, Math.max(4, value.length + 1));
      input.value = value.join("\n");
      input.addEventListener("input", () => {
        state.activeDraft.locales[locale][key] = input.value
          .split(/\r?\n/)
          .map((item) => item.trim())
          .filter(Boolean);
        afterDraftEdit();
      });
      const help = document.createElement("small");
      help.textContent = t("onePerLine");
      label.append(input, help);
    }

    const path = `locales.${locale}.${key}`;
    state.fieldInputs.set(path, input);
    input.dataset.fieldPath = path;
    if (!label.contains(input)) label.append(input);
    return label;
  }

  function nestedLocaleFields(localeObject) {
    return Object.fromEntries(
      Object.entries(localeObject).filter(([, value]) => !isSimpleLocaleValue(value))
    );
  }

  function renderLocale(locale) {
    const container = locale === "en" ? elements.enFields : elements.zhFields;
    const localeObject = state.activeDraft.locales[locale];
    const simpleKeys = Object.keys(localeObject).filter((key) => isSimpleLocaleValue(localeObject[key]));
    const fragment = document.createDocumentFragment();
    simpleKeys.forEach((key) => fragment.append(localeField(locale, key, localeObject[key])));
    container.replaceChildren(fragment);

    const textarea = locale === "en" ? elements.enAdvancedJson : elements.zhAdvancedJson;
    const details = locale === "en" ? elements.enAdvancedDetails : elements.zhAdvancedDetails;
    const buffer = state.buffers.get(state.selectedId);
    const bufferKey = `${locale}Text`;
    const nested = nestedLocaleFields(localeObject);
    textarea.value = buffer && typeof buffer[bufferKey] === "string"
      ? buffer[bufferKey]
      : JSON.stringify(nested, null, 2);
    details.open = Object.keys(nested).length > 0 || Boolean(state.advancedErrors[locale]);
    renderAdvancedError(locale);
  }

  function renderAdvancedError(locale) {
    const textarea = locale === "en" ? elements.enAdvancedJson : elements.zhAdvancedJson;
    const error = locale === "en" ? elements.enAdvancedError : elements.zhAdvancedError;
    const message = state.advancedErrors[locale];
    error.textContent = message;
    if (message) textarea.setAttribute("aria-invalid", "true");
    else textarea.removeAttribute("aria-invalid");
  }

  function updateLanguageCompletion(errors) {
    const otherLocale = state.language === "en" ? "zh" : "en";
    const hasIssue = errors.some((error) =>
      error.path === `${otherLocale}-advanced` || error.path.startsWith(`locales.${otherLocale}`)
    );
    elements.languageCompletion.textContent = hasIssue ? t("otherLanguageIssue") : t("otherLanguageComplete");
    elements.languageCompletion.dataset.state = hasIssue ? "issue" : "complete";
  }

  function updateAdvancedLocale(locale, text) {
    const buffer = state.buffers.get(state.selectedId) || {};
    buffer[`${locale}Text`] = text;
    state.buffers.set(state.selectedId, buffer);

    try {
      const parsed = JSON.parse(text);
      if (!isPlainObject(parsed)) throw new Error(state.language === "zh" ? "嵌套 JSON 必须是对象。" : "Nested JSON must be an object.");
      const simpleKey = Object.entries(parsed).find(([, value]) => isSimpleLocaleValue(value));
      if (simpleKey) throw new Error(t("advancedMove", { key: simpleKey[0] }));

      const localeObject = state.activeDraft.locales[locale];
      Object.keys(localeObject).forEach((key) => {
        if (!isSimpleLocaleValue(localeObject[key])) delete localeObject[key];
      });
      Object.assign(localeObject, parsed);
      state.advancedErrors[locale] = "";
      buffer[`${locale}ErrorDetail`] = "";
    } catch (error) {
      state.advancedErrors[locale] = t("nestedError", { message: error.message });
      buffer[`${locale}ErrorDetail`] = error.message;
    }
    renderAdvancedError(locale);
    afterDraftEdit();
  }

  function countChanges(before, after) {
    if (sameValue(before, after)) return 0;
    if (Array.isArray(before) || Array.isArray(after)) return 1;
    if (isPlainObject(before) && isPlainObject(after)) {
      const keys = new Set([...Object.keys(before), ...Object.keys(after)]);
      let count = 0;
      keys.forEach((key) => {
        if (!(key in before) || !(key in after)) count += 1;
        else count += countChanges(before[key], after[key]);
      });
      return count;
    }
    return 1;
  }

  function buildReviewPatch(original, draft) {
    const removedFields = [];

    function changedObject(before, after, path = "") {
      const output = {};
      const keys = new Set([...Object.keys(before || {}), ...Object.keys(after || {})]);
      keys.forEach((key) => {
        if (path === "" && (key === "id" || key === "type")) return;
        const nextPath = path ? `${path}.${key}` : key;
        if (!(key in (after || {}))) {
          removedFields.push(nextPath);
          return;
        }
        if (!(key in (before || {}))) {
          output[key] = clone(after[key]);
          return;
        }
        if (sameValue(before[key], after[key])) return;
        if (isPlainObject(before[key]) && isPlainObject(after[key])) {
          const nested = changedObject(before[key], after[key], nextPath);
          if (Object.keys(nested).length) output[key] = nested;
          return;
        }
        output[key] = clone(after[key]);
      });
      return output;
    }

    const patch = {
      id: original.id,
      type: original.type,
      changes: changedObject(original, draft)
    };
    if (removedFields.length) patch.removeFields = removedFields;
    return patch;
  }

  function isSafeHref(value) {
    if (typeof value !== "string" || !value.trim()) return false;
    const href = value.trim();
    if (/[\\\u0000-\u001f\u007f]/.test(href) || href.startsWith("//")) return false;
    try {
      const url = new URL(href, window.location.href);
      const hasExplicitScheme = /^[a-z][a-z0-9+.-]*:/i.test(href);
      if (!hasExplicitScheme) return ["https:", "http:"].includes(url.protocol);
      return ["https:", "http:", "mailto:", "tel:"].includes(url.protocol);
    } catch (_error) {
      return false;
    }
  }

  function assertLinkSafety() {
    const unsafeExamples = ["//evil.example", "javascript:alert(1)", "data:text/html,unsafe", "..\\unsafe"];
    if (unsafeExamples.some((href) => isSafeHref(href))) {
      throw new Error("Unsafe link protocol guard failed.");
    }
  }

  function validateNestedStrings(value, path, errors) {
    if (typeof value === "string" && !value.trim()) {
      errors.push({ path, message: t("blankError", { path }) });
      return;
    }
    if (Array.isArray(value)) {
      if (!value.length) errors.push({ path, message: t("emptyListError", { path }) });
      value.forEach((item, index) => validateNestedStrings(item, `${path}[${index}]`, errors));
      return;
    }
    if (isPlainObject(value)) {
      Object.entries(value).forEach(([key, item]) => validateNestedStrings(item, `${path}.${key}`, errors));
    }
  }

  function validateDraft(original, draft) {
    const errors = [];
    const warnings = [];

    if (draft.id !== original.id) errors.push({ path: "id", message: t("stableIdError") });
    if (draft.type !== original.type) errors.push({ path: "type", message: t("lockedTypeError") });
    if (!KNOWN_TYPES.includes(draft.type)) errors.push({ path: "type", message: t("unknownTypeError") });
    if (!isPlainObject(draft.locales)) {
      errors.push({ path: "locales", message: t("bilingualMissing") });
      return { errors, warnings };
    }

    ["en", "zh"].forEach((locale) => {
      if (!isPlainObject(draft.locales[locale])) {
        const localeName = locale === "en"
          ? state.language === "zh" ? "英文" : "English"
          : state.language === "zh" ? "中文" : "Chinese";
        errors.push({ path: `locales.${locale}`, message: t("localeRequired", { locale: localeName }) });
        return;
      }
      validateNestedStrings(draft.locales[locale], `locales.${locale}`, errors);
    });

    if (isPlainObject(draft.locales.en) && isPlainObject(draft.locales.zh)) {
      const enKeys = new Set(Object.keys(draft.locales.en));
      const zhKeys = new Set(Object.keys(draft.locales.zh));
      const unmatched = [...new Set([...enKeys, ...zhKeys])].filter((key) => !enKeys.has(key) || !zhKeys.has(key));
      if (unmatched.length) {
        warnings.push(t("shapeWarning", { fields: unmatched.join(", ") }));
      }
    }

    ["startDate", "endDate"].forEach((key) => {
      const value = draft[key];
      if (value !== null && value !== undefined && !/^\d{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?)?$/.test(String(value))) {
        errors.push({ path: key, message: t("dateError", { field: fieldLabel(key) }) });
      }
    });

    if ("order" in draft && (!Number.isInteger(draft.order) || draft.order < 0 || draft.order > 9999)) {
      errors.push({ path: "order", message: t("orderError") });
    }
    if (draft.type === "experience" && draft.current === true && draft.endDate !== null) {
      errors.push({ path: "endDate", message: t("currentEndError") });
    }
    if ("href" in draft && !isSafeHref(draft.href)) {
      errors.push({ path: "href", message: t("hrefError") });
    }
    Object.entries(state.advancedErrors).forEach(([locale, message]) => {
      if (message) errors.push({ path: `${locale}-advanced`, message });
    });
    return { errors, warnings };
  }

  function markInvalidFields(errors) {
    state.fieldInputs.forEach((input) => input.removeAttribute("aria-invalid"));
    errors.forEach((error) => {
      const input = state.fieldInputs.get(error.path);
      if (input) input.setAttribute("aria-invalid", "true");
    });
  }

  function buildReviewIssueUrl(record, changeTotal) {
    const reviewPatch = buildReviewPatch(state.activeOriginal, record);
    const patchLines = JSON.stringify(reviewPatch, null, 2)
      .split("\n")
      .map((line) => `    ${line}`)
      .join("\n");
    const body = [
      "## Portfolio v2 content update review / 现有内容更新审核",
      "",
      "> Review request only. Opening or submitting this Issue does not publish the website.",
      "> 这只是人工审核请求；打开或提交 Issue 都不会发布网站。",
      "",
      "### Update summary / 更新摘要",
      "",
      `- Stable ID / 稳定 ID: \`${record.id}\``,
      `- Locked type / 锁定类型: \`${record.type}\``,
      `- Changed fields / 修改字段: ${changeTotal}`,
      "",
      "### Minimal review patch / 最小更新补丁",
      "",
      patchLines,
      "",
      "### Human review checklist / 人工审核清单",
      "",
      "- [ ] Verify facts, dates, names, metrics, and links / 核对事实、日期、名称、数据与链接",
      "- [ ] Compare English and Chinese meaning / 检查中英文含义是否一致",
      "- [ ] Apply the patch to the matching stable ID only / 仅将补丁应用到匹配的稳定 ID",
      "- [ ] Preview and approve before integration / 整合前完成预览与批准",
      "",
      "The downloaded full record remains the authoritative handoff if more context is needed. / 如需完整上下文，以下载的完整更新记录为准。"
    ].join("\n");
    const url = new URL(ISSUE_URL);
    url.searchParams.set("title", `[Portfolio v2] Review update: ${record.id}`);
    url.searchParams.set("body", body);
    return url.toString();
  }

  function renderValidation(changeTotal, validation, issueTooLong) {
    elements.validationList.replaceChildren();
    const messages = [];
    let stateName = "neutral";

    if (!changeTotal && !validation.errors.length) {
      elements.validationTitle.textContent = t("noChanges");
      messages.push(t("editToCreate"));
    } else if (validation.errors.length) {
      stateName = "invalid";
      const label = validation.errors.length === 1 ? t("issueSingular") : t("issuePlural");
      elements.validationTitle.textContent = t("issues", { count: validation.errors.length, label });
      validation.errors.forEach((error) => messages.push(error.message));
    } else if (validation.warnings.length || issueTooLong) {
      stateName = "warning";
      elements.validationTitle.textContent = t("validNotes");
    } else {
      stateName = "valid";
      elements.validationTitle.textContent = t("readyReview");
      messages.push(t("checksPassed"));
    }

    validation.warnings.forEach((warning) => messages.push(warning));
    if (issueTooLong) {
      messages.push(t("issueTooLong"));
    }
    messages.forEach((message) => {
      const item = document.createElement("li");
      item.textContent = message;
      elements.validationList.append(item);
    });
    elements.validationCard.dataset.state = stateName;
  }

  function updateModifiedIndicators() {
    elements.modifiedRecordCount.textContent = String(state.drafts.size);
    elements.recordList.querySelectorAll("[data-record-id]").forEach((button) => {
      const modified = state.drafts.has(button.dataset.recordId);
      if (modified) button.dataset.modified = "true";
      else button.removeAttribute("data-modified");
      const metaFlag = button.querySelector(".record-button__meta span:last-child");
      const record = state.originals.get(button.dataset.recordId);
      if (record && record.hidden === true) metaFlag.textContent = t("hiddenRecord");
      else metaFlag.textContent = modified ? t("modified") : t("source");
    });
  }

  function afterDraftEdit() {
    if (!state.activeDraft || !state.activeOriginal) return;
    const changeTotal = countChanges(state.activeOriginal, state.activeDraft);
    if (changeTotal) state.drafts.set(state.selectedId, clone(state.activeDraft));
    else state.drafts.delete(state.selectedId);

    const validation = validateDraft(state.activeOriginal, state.activeDraft);
    state.latestValidation = validation;
    const canExport = changeTotal > 0 && validation.errors.length === 0;
    let issueUrl = "";
    if (canExport) issueUrl = buildReviewIssueUrl(state.activeDraft, changeTotal);
    const issueTooLong = issueUrl.length > MAX_ISSUE_URL_LENGTH;

    elements.changeCount.textContent = String(changeTotal);
    elements.resetRecord.disabled = changeTotal === 0 && !state.advancedErrors.en && !state.advancedErrors.zh;
    elements.copyUpdate.disabled = !canExport;
    elements.downloadUpdate.disabled = !canExport;
    elements.openReviewIssue.disabled = !canExport || issueTooLong;
    elements.originalJson.textContent = JSON.stringify(state.activeOriginal, null, 2);
    elements.draftJson.textContent = JSON.stringify(state.activeDraft, null, 2);
    elements.draftStatus.textContent = changeTotal ? t("changed", { count: changeTotal }) : t("unchanged");
    elements.draftStatus.dataset.state = changeTotal ? "modified" : "unchanged";
    markInvalidFields(validation.errors);
    updateLanguageCompletion(validation.errors);
    renderValidation(changeTotal, validation, issueTooLong);
    updateModifiedIndicators();
  }

  function selectRecord(id) {
    const original = state.originals.get(id);
    if (!original) return;
    state.selectedId = id;
    state.activeOriginal = clone(original);
    state.activeDraft = state.drafts.has(id) ? clone(state.drafts.get(id)) : clone(original);
    const buffer = state.buffers.get(id) || {};
    state.advancedErrors = {
      en: buffer.enErrorDetail ? t("nestedError", { message: buffer.enErrorDetail }) : "",
      zh: buffer.zhErrorDetail ? t("nestedError", { message: buffer.zhErrorDetail }) : ""
    };

    const displayName = getDisplayName(original);
    elements.editorTitle.textContent = displayName;
    elements.editorSubtitle.textContent = original.hidden === true
      ? t("hiddenSubtitle")
      : t("editSubtitle", { type: typeLabel(original.type) });
    elements.lockedId.textContent = original.id;
    elements.lockedType.textContent = original.type;
    renderSharedFields();
    renderLocale("en");
    renderLocale("zh");
    renderRecordList();
    elements.actionMessage.textContent = "";
    afterDraftEdit();
  }

  function setActionMessage(message, isError = false) {
    window.clearTimeout(state.actionTimer);
    elements.actionMessage.textContent = message;
    elements.actionMessage.dataset.state = isError ? "error" : "success";
    state.actionTimer = window.setTimeout(() => {
      elements.actionMessage.textContent = "";
      elements.actionMessage.removeAttribute("data-state");
    }, 5000);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.readOnly = true;
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.append(helper);
    helper.select();
    const copied = document.execCommand("copy");
    helper.remove();
    if (!copied) throw new Error("Copy was blocked by the browser.");
  }

  function downloadRecord(record) {
    const blob = new Blob([`${JSON.stringify(record, null, 2)}\n`], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${record.id}-update.json`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  function openSafeReviewUrl(url) {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" || parsed.hostname !== "github.com") {
      throw new Error("The review link did not pass the safety check.");
    }
    const link = document.createElement("a");
    link.href = parsed.toString();
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.append(link);
    link.click();
    link.remove();
  }

  function setLanguage(language, shouldPersist = false) {
    const normalized = normalizeLanguage(language) || "en";
    state.language = normalized;
    if (shouldPersist) persistLanguage(normalized);
    applyStaticTranslations();
    if (state.source.length) {
      renderTypeOptions();
      renderRecordList();
      if (state.selectedId) selectRecord(state.selectedId);
    }
  }

  function bindEvents() {
    elements.languageButtons.forEach((button) => {
      button.addEventListener("click", () => setLanguage(button.dataset.language, true));
    });
    elements.search.addEventListener("input", renderRecordList);
    elements.search.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && elements.search.value) {
        elements.search.value = "";
        renderRecordList();
      }
    });
    elements.typeFilter.addEventListener("change", renderRecordList);
    elements.enAdvancedJson.addEventListener("input", () => updateAdvancedLocale("en", elements.enAdvancedJson.value));
    elements.zhAdvancedJson.addEventListener("input", () => updateAdvancedLocale("zh", elements.zhAdvancedJson.value));
    elements.resetRecord.addEventListener("click", () => {
      if (!state.selectedId) return;
      state.drafts.delete(state.selectedId);
      state.buffers.delete(state.selectedId);
      selectRecord(state.selectedId);
      setActionMessage(t("resetDone"));
    });

    elements.copyUpdate.addEventListener("click", async () => {
      if (!state.activeDraft || elements.copyUpdate.disabled) return;
      try {
        await copyText(`${JSON.stringify(state.activeDraft, null, 2)}\n`);
        setActionMessage(t("copyDone"));
      } catch (error) {
        setActionMessage(error.message || t("copyError"), true);
      }
    });

    elements.downloadUpdate.addEventListener("click", () => {
      if (!state.activeDraft || elements.downloadUpdate.disabled) return;
      downloadRecord(state.activeDraft);
      setActionMessage(t("downloadDone"));
    });

    elements.openReviewIssue.addEventListener("click", () => {
      if (!state.activeDraft || elements.openReviewIssue.disabled) return;
      try {
        const changeTotal = countChanges(state.activeOriginal, state.activeDraft);
        const url = buildReviewIssueUrl(state.activeDraft, changeTotal);
        if (url.length > MAX_ISSUE_URL_LENGTH) throw new Error(t("issueTooLong"));
        openSafeReviewUrl(url);
        setActionMessage(t("reviewOpened"));
      } catch (error) {
        setActionMessage(error.message || t("reviewOpenError"), true);
      }
    });

    document.addEventListener("keydown", (event) => {
      const target = event.target;
      const isTyping = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement;
      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        elements.search.focus();
      }
      if ((event.metaKey || event.ctrlKey) && event.key === "Enter" && !elements.openReviewIssue.disabled) {
        event.preventDefault();
        elements.openReviewIssue.click();
      }
    });
  }

  async function loadSource() {
    try {
      const response = await fetch(SOURCE_URL, { cache: "no-store" });
      if (!response.ok) throw new Error(`Source request returned ${response.status}.`);
      const payload = await response.json();
      if (!payload || !Array.isArray(payload.items)) throw new Error("The source file does not contain an items list.");
      const seen = new Set();
      payload.items.forEach((record) => {
        if (!isPlainObject(record) || typeof record.id !== "string" || typeof record.type !== "string") {
          throw new Error("A source record is missing its stable ID or content type.");
        }
        if (seen.has(record.id)) throw new Error(`Duplicate stable ID: ${record.id}`);
        seen.add(record.id);
      });

      state.source = payload.items.map(clone);
      state.source.forEach((record) => state.originals.set(record.id, clone(record)));
      elements.sourceCount.textContent = String(state.source.length);
      elements.loadStatus.textContent = t("loadReady", { count: state.source.length });
      renderTypeOptions();
      renderRecordList();
      elements.loadingState.hidden = true;
      elements.editorWorkspace.hidden = false;
      const firstVisible = state.source.find((record) => record.hidden !== true) || state.source[0];
      if (firstVisible) selectRecord(firstVisible.id);
    } catch (error) {
      elements.loadingState.hidden = true;
      elements.errorState.hidden = false;
      elements.loadStatus.textContent = t("sourceUnavailable");
      elements.errorMessage.textContent = error.message || "Unknown loading error.";
    }
  }

  assertLinkSafety();
  applyStaticTranslations();
  bindEvents();
  loadSource();
})();
