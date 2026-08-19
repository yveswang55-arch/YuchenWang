import { loadPortfolioContent } from "./core/content.js";
import {
  DEFAULT_UI,
  getUiValue,
  normalizeLanguage,
  persistLanguage,
  resolveLanguage,
  updateLanguageControls,
  updateUiText
} from "./core/i18n.js";
import { renderPortfolio, renderProjectDialog, setContentStatus } from "./core/render.js";

let language = resolveLanguage();
let runtime = null;
let projectFilter = "all";
let activeProjectId = null;
let dialogOpener = null;
const THEME_STORAGE_KEY = "portfolio-theme";

function resolveTheme() {
  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (storedTheme === "light" || storedTheme === "dark") return storedTheme;
  } catch {
    // Storage may be unavailable in privacy-focused browser modes.
  }

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

let theme = resolveTheme();

const projectDialog = document.querySelector("[data-project-dialog]");

function dialogIsOpen() {
  return Boolean(projectDialog?.open || projectDialog?.hasAttribute("open"));
}

function findProjectTrigger(projectId) {
  return [...document.querySelectorAll("[data-project-open]")]
    .find((node) => node.dataset.projectId === projectId);
}

function restoreDialogFocus() {
  const projectId = activeProjectId;
  const focusTarget = dialogOpener?.isConnected ? dialogOpener : findProjectTrigger(projectId);
  activeProjectId = null;
  dialogOpener = null;
  if (projectDialog) {
    delete projectDialog.dataset.projectId;
    delete projectDialog.dataset.modalFallback;
  }
  focusTarget?.focus({ preventScroll: true });
}

function closeProjectDialog() {
  if (!projectDialog || !dialogIsOpen()) return;
  if (typeof projectDialog.close === "function") {
    projectDialog.close();
  } else {
    projectDialog.removeAttribute("open");
    projectDialog.removeAttribute("aria-modal");
    restoreDialogFocus();
  }
}

function openProjectDialog(trigger) {
  if (!runtime || !projectDialog) return;
  const projectId = trigger.dataset.projectId;
  if (!projectId) return;

  const result = renderProjectDialog(runtime.model, runtime.ui, language, projectId);
  if (!result.found) return;

  activeProjectId = projectId;
  dialogOpener = trigger;
  if (!dialogIsOpen()) {
    if (typeof projectDialog.showModal === "function") {
      projectDialog.showModal();
    } else {
      projectDialog.setAttribute("open", "");
      projectDialog.setAttribute("aria-modal", "true");
      projectDialog.dataset.modalFallback = "true";
    }
  }

  window.requestAnimationFrame(() => {
    projectDialog.querySelector("[data-project-dialog-close]")?.focus({ preventScroll: true });
  });
}

function setMetaContent(selector, value) {
  if (!value) return;
  document.querySelectorAll(selector).forEach((node) => node.setAttribute("content", value));
}

function reflectTheme() {
  document.body.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  const themeButton = document.querySelector("[data-theme-toggle]");
  if (!themeButton) return;
  const usingDarkTheme = theme === "dark";
  themeButton.setAttribute("aria-pressed", String(usingDarkTheme));
  const labelKey = usingDarkTheme ? "theme.switchToLight" : "theme.switchToDark";
  themeButton.setAttribute(
    "aria-label",
    getUiValue(runtime?.ui || DEFAULT_UI, language, labelKey)
      || (usingDarkTheme ? "Switch to light theme" : "Switch to dark theme")
  );
}

function chooseTheme(value) {
  if (value !== "light" && value !== "dark") return;
  theme = value;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // The visual preference still applies for the current page.
  }
  reflectTheme();
}

function reflectLanguage() {
  updateLanguageControls(language);
  reflectTheme();
  if (runtime) {
    updateUiText(runtime.ui, language);
    const title = getUiValue(runtime.ui, language, "meta.title");
    const description = getUiValue(runtime.ui, language, "meta.description");
    if (title) {
      document.title = title;
      setMetaContent('meta[property="og:title"], meta[name="twitter:title"]', title);
    }
    setMetaContent(
      'meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]',
      description
    );
    setMetaContent('meta[property="og:locale"]', language === "zh" ? "zh_CN" : "en_US");
  }
}

function render() {
  if (!runtime) return;
  reflectLanguage();
  const result = renderPortfolio(runtime.model, runtime.ui, language, { projectFilter });
  projectFilter = result.projectFilter;

  if (activeProjectId && dialogIsOpen()) {
    const dialogResult = renderProjectDialog(runtime.model, runtime.ui, language, activeProjectId);
    if (!dialogResult.found) closeProjectDialog();
  }

  if (runtime.warnings.length) {
    setContentStatus(runtime.ui, language, "partial", result.usedFallback ? "fallback" : null);
  } else {
    setContentStatus(runtime.ui, language, result.usedFallback ? "fallback" : "ready");
  }

  document.dispatchEvent(new CustomEvent("portfolio:rendered", {
    detail: { language, usedFallback: result.usedFallback, warnings: [...runtime.warnings] }
  }));
}

function chooseLanguage(value) {
  const nextLanguage = normalizeLanguage(value);
  if (!nextLanguage) return;
  language = persistLanguage(nextLanguage);
  render();
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const languageButton = event.target.closest("[data-locale], [data-lang]");
  if (languageButton) {
    chooseLanguage(languageButton.dataset.locale || languageButton.dataset.lang);
    return;
  }

  if (event.target.closest("[data-theme-toggle]")) {
    chooseTheme(theme === "dark" ? "light" : "dark");
    return;
  }

  const filterButton = event.target.closest("[data-project-filter]");
  if (filterButton) {
    projectFilter = filterButton.dataset.projectFilter || "all";
    render();
    window.requestAnimationFrame(() => {
      [...document.querySelectorAll("[data-project-filter]")]
        .find((node) => node.dataset.projectFilter === projectFilter)
        ?.focus({ preventScroll: true });
    });
    return;
  }

  const projectButton = event.target.closest("[data-project-open]");
  if (projectButton) {
    openProjectDialog(projectButton);
    return;
  }

  if (event.target.closest("[data-project-dialog-close]")) closeProjectDialog();
});

projectDialog?.addEventListener("click", (event) => {
  if (event.target === projectDialog) closeProjectDialog();
});

projectDialog?.addEventListener("close", restoreDialogFocus);

document.addEventListener("keydown", (event) => {
  if (event.target instanceof Element) {
    const projectButton = event.target.closest("[data-project-open]");
    if (projectButton && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openProjectDialog(projectButton);
      return;
    }
  }

  if (event.key === "Escape" && dialogIsOpen()) {
    event.preventDefault();
    closeProjectDialog();
  }
});

const navLinks = [...document.querySelectorAll(".site-nav a[href^='#']")];
const navTargets = navLinks
  .map((link) => ({ link, section: document.querySelector(link.hash) }))
  .filter(({ section }) => section);
const projectsLink = navLinks.find((link) => link.hash === "#featured-work");
const archiveSection = document.querySelector("#more-projects");
if (projectsLink && archiveSection) navTargets.push({ link: projectsLink, section: archiveSection });
navTargets.sort((left, right) => {
  if (left.section === right.section) return 0;
  const position = left.section.compareDocumentPosition(right.section);
  return position & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
});
let navigationFrame = null;

function updateActiveNavigation() {
  navigationFrame = null;
  const marker = Math.min(window.innerHeight * 0.36, 320);
  let active = null;

  navTargets.forEach((entry) => {
    if (entry.section.getBoundingClientRect().top <= marker) active = entry;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    active = navTargets.at(-1) || active;
  }

  navTargets.forEach(({ link }) => {
    if (link === active?.link) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function scheduleNavigationUpdate() {
  if (navigationFrame !== null) return;
  navigationFrame = window.requestAnimationFrame(updateActiveNavigation);
}

window.addEventListener("scroll", scheduleNavigationUpdate, { passive: true });
window.addEventListener("resize", scheduleNavigationUpdate);
window.addEventListener("hashchange", scheduleNavigationUpdate);
scheduleNavigationUpdate();

window.addEventListener("popstate", () => {
  language = resolveLanguage();
  render();
});

reflectLanguage();
setContentStatus(DEFAULT_UI, language, "loading");

try {
  if (!window.PORTFOLIO_DATA || typeof window.PORTFOLIO_DATA !== "object") {
    throw new Error("window.PORTFOLIO_DATA is not available.");
  }

  runtime = await loadPortfolioContent(window.PORTFOLIO_DATA);
  render();
} catch (error) {
  console.error("Portfolio V2 failed to initialize.", error);
  setContentStatus(runtime?.ui || DEFAULT_UI, language, "error");
}

window.PortfolioV2 = Object.freeze({
  getLanguage: () => language,
  setLanguage: chooseLanguage,
  getTheme: () => theme,
  setTheme: chooseTheme
});
