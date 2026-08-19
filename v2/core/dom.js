const SAFE_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"]);

export function createElement(tagName, options = {}, children = []) {
  const element = document.createElement(tagName);

  if (options.className) element.className = options.className;
  if (options.text !== undefined && options.text !== null) {
    element.textContent = String(options.text);
  }

  Object.entries(options.attributes || {}).forEach(([name, value]) => {
    if (value !== undefined && value !== null && value !== false) {
      element.setAttribute(name, value === true ? "" : String(value));
    }
  });

  Object.entries(options.dataset || {}).forEach(([name, value]) => {
    if (value !== undefined && value !== null) element.dataset[name] = String(value);
  });

  const childList = Array.isArray(children) ? children : [children];
  childList.filter(Boolean).forEach((child) => element.append(child));
  return element;
}

export function replaceChildren(selector, children = []) {
  const host = typeof selector === "string" ? document.querySelector(selector) : selector;
  if (!host) return false;
  host.replaceChildren(...children.filter(Boolean));
  return true;
}

export function setText(selector, value) {
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = value === undefined || value === null ? "" : String(value);
  });
}

export function safeHref(value) {
  const href = String(value || "").trim();
  if (!href || href === "#" || href.startsWith("//")) return null;

  const schemeMatch = href.match(/^([a-z][a-z\d+.-]*):/i);
  if (!schemeMatch) return href;

  try {
    const url = new URL(href, window.location.href);
    return SAFE_PROTOCOLS.has(url.protocol) ? href : null;
  } catch {
    return null;
  }
}

export function createSafeLink({ className, href, label, value }) {
  const usableHref = safeHref(href);
  const link = createElement("a", {
    className,
    attributes: usableHref
      ? { href: usableHref, target: usableHref.startsWith("mailto:") || usableHref.startsWith("tel:") ? null : "_blank", rel: "noreferrer" }
      : { href: "#", "aria-disabled": "true" }
  });

  link.append(createElement("span", { text: label }));
  if (value) link.append(createElement("span", { className: "meta", text: value }));
  return link;
}

export function createTags(items = []) {
  return items.filter(Boolean).map((item) => createElement("span", { className: "tag", text: item }));
}

export function createList(items = [], className = "") {
  const list = createElement("ul", { className });
  items.filter(Boolean).forEach((item) => list.append(createElement("li", { text: item })));
  return list;
}

export function createEmptyState(message) {
  return createElement("p", { className: "empty-state", text: message });
}
