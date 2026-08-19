export const SUPPORTED_LANGUAGES = ["en", "zh"];
export const DEFAULT_LANGUAGE = "en";
export const LANGUAGE_STORAGE_KEY = "portfolio-language";

export const DEFAULT_UI = {
  en: {
    "status.loading": "Loading portfolio content…",
    "status.ready": "Portfolio content is ready.",
    "status.fallback": "Some content is shown in English because a Chinese translation is not available.",
    "status.partial": "The portfolio is available, but one optional content file could not be loaded.",
    "status.error": "Portfolio content could not be loaded.",
    "empty.proof": "No proof points yet.",
    "empty.experience": "No experience entries yet.",
    "empty.projects": "No projects yet.",
    "empty.capabilities": "No capabilities yet.",
    "empty.background": "No background entries yet.",
    "empty.contact": "No contact methods yet.",
    "label.present": "Present",
    "label.featured": "Featured project",
    "label.moreProjects": "More projects",
    "label.education": "Education",
    "label.leadership": "Leadership",
    "a11y.top": "Go to the top of the page",
    "a11y.primaryNav": "Primary navigation",
    "a11y.language": "Language selection",
    "a11y.projectFilters": "Project filters",
    "a11y.closeProject": "Close project details"
  },
  zh: {
    "status.loading": "正在加载作品集内容…",
    "status.ready": "作品集内容已加载。",
    "status.fallback": "部分内容暂无中文翻译，现以英文显示。",
    "status.partial": "作品集可以浏览，但有一个可选内容文件未能加载。",
    "status.error": "作品集内容暂时无法加载。",
    "empty.proof": "暂无亮点信息。",
    "empty.experience": "暂无经历。",
    "empty.projects": "暂无项目。",
    "empty.capabilities": "暂无能力信息。",
    "empty.background": "暂无背景信息。",
    "empty.contact": "暂无联系方式。",
    "label.present": "至今",
    "label.featured": "重点项目",
    "label.moreProjects": "更多项目",
    "label.education": "教育经历",
    "label.leadership": "领导经历",
    "a11y.top": "返回页面顶部",
    "a11y.primaryNav": "主导航",
    "a11y.language": "语言选择",
    "a11y.projectFilters": "项目筛选",
    "a11y.closeProject": "关闭项目详情"
  }
};

export function normalizeLanguage(value) {
  const normalized = String(value || "").trim().toLowerCase();
  if (normalized === "zh" || normalized.startsWith("zh-")) return "zh";
  if (normalized === "en" || normalized.startsWith("en-")) return "en";
  return null;
}

function readStoredLanguage() {
  try {
    return normalizeLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function resolveLanguage() {
  const url = new URL(window.location.href);
  const fromUrl = normalizeLanguage(url.searchParams.get("lang"));
  if (fromUrl) return fromUrl;

  const fromStorage = readStoredLanguage();
  if (fromStorage) return fromStorage;

  return normalizeLanguage(window.navigator.language) || DEFAULT_LANGUAGE;
}

export function persistLanguage(language) {
  const normalized = normalizeLanguage(language) || DEFAULT_LANGUAGE;

  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, normalized);
  } catch {
    // Storage may be unavailable in privacy-focused browser modes.
  }

  const url = new URL(window.location.href);
  url.searchParams.set("lang", normalized);
  window.history.replaceState(window.history.state, "", url);
  return normalized;
}

export function getUiValue(ui, language, key) {
  return ui?.[language]?.[key]
    ?? ui?.[DEFAULT_LANGUAGE]?.[key]
    ?? DEFAULT_UI[language]?.[key]
    ?? DEFAULT_UI[DEFAULT_LANGUAGE]?.[key]
    ?? null;
}

export function updateUiText(ui, language) {
  document.querySelectorAll("[data-ui]").forEach((node) => {
    const value = getUiValue(ui, language, node.dataset.ui);
    if (value !== null) node.textContent = value;
  });

  document.querySelectorAll("[data-ui-aria]").forEach((node) => {
    const value = getUiValue(ui, language, node.dataset.uiAria);
    if (value !== null) node.setAttribute("aria-label", value);
  });
}

export function updateLanguageControls(language) {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-locale], [data-lang]").forEach((button) => {
    const isActive = normalizeLanguage(button.dataset.locale || button.dataset.lang) === language;
    button.setAttribute("aria-pressed", String(isActive));
  });
}

export function selectLocalizedValue(locales, language) {
  const preferred = locales?.[language];
  const english = locales?.[DEFAULT_LANGUAGE];

  if (preferred && typeof preferred === "object") {
    if (language === DEFAULT_LANGUAGE || !english || typeof english !== "object") {
      return { value: preferred, usedFallback: false };
    }

    let usedFallback = false;
    const value = { ...english };
    Object.keys(english).forEach((key) => {
      if (preferred[key] === undefined || preferred[key] === null || preferred[key] === "") {
        usedFallback = true;
      }
    });
    Object.entries(preferred).forEach(([key, fieldValue]) => {
      if (fieldValue !== undefined && fieldValue !== null && fieldValue !== "") value[key] = fieldValue;
    });
    return { value, usedFallback };
  }

  if (english && typeof english === "object") {
    return { value: english, usedFallback: language !== DEFAULT_LANGUAGE };
  }

  const firstAvailable = Object.values(locales || {}).find((value) => value && typeof value === "object");
  return { value: firstAvailable || {}, usedFallback: Boolean(firstAvailable) };
}
