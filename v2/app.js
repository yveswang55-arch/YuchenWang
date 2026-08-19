import { loadPortfolioContent } from "./core/content.js";
import {
  DEFAULT_UI,
  normalizeLanguage,
  persistLanguage,
  resolveLanguage,
  updateLanguageControls,
  updateUiText
} from "./core/i18n.js";
import { renderPortfolio, setContentStatus } from "./core/render.js";

let language = resolveLanguage();
let runtime = null;

function reflectLanguage() {
  updateLanguageControls(language);
  if (runtime) updateUiText(runtime.ui, language);
}

function render() {
  if (!runtime) return;
  reflectLanguage();
  const result = renderPortfolio(runtime.model, runtime.ui, language);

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
  const button = event.target.closest("[data-locale], [data-lang]");
  if (!button) return;
  chooseLanguage(button.dataset.locale || button.dataset.lang);
});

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
  setLanguage: chooseLanguage
});
