(function () {
  const data = window.PORTFOLIO_DATA || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const collections = {
    signals: data.signals || [],
    stats: data.stats || [],
    projects: data.projects || [],
    education: data.education || [],
    experience: data.experience || [],
    leadership: data.leadership || [],
    skills: data.skills || []
  };

  const categoryLabels = {
    finance: "Finance ML",
    sports: "Sports ML",
    marketing: "Marketing",
    causal: "Causal",
    policy: "Policy",
    data: "Data Systems",
    health: "Health ML",
    operations: "Operations",
    visualization: "Visualization"
  };

  const caseDecks = data.caseDecks || {};



  const isUsableLink = (value) => value && value !== "#";
  const escapeHTML = (value) =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  const listItems = (items) => (items || []).map((item) => `<li>${escapeHTML(item)}</li>`).join("");
  const pills = (items) => (items || []).map((item) => `<span class="pill">${escapeHTML(item)}</span>`).join("");
  const detailAttrs = (kind, index) => `tabindex="0" role="button" data-detail-kind="${kind}" data-detail-index="${index}"`;

  const setText = (selector, value) => {
    document.querySelectorAll(selector).forEach((node) => {
      if (value) node.textContent = value;
    });
  };

  const setLink = (selector, value) => {
    document.querySelectorAll(selector).forEach((node) => {
      if (!isUsableLink(value)) {
        node.setAttribute("aria-disabled", "true");
        node.href = "#";
        return;
      }
      node.removeAttribute("aria-disabled");
      node.href = value;
    });
  };

  const initials = (name) =>
    (name || "Yuchen Wang")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();

  setText("[data-name]", data.name);
  setText("[data-name-short]", data.shortName || data.name);
  setText("[data-initials]", data.initials || initials(data.name));
  setText("[data-status]", data.status);
  setText("[data-headline]", data.headline);
  setText("[data-summary]", data.summary);
  setText("[data-contact-note]", data.contactNote);
  setLink("[data-github]", data.links && data.links.github);
  setLink("[data-linkedin]", data.links && data.links.linkedin);
  setLink("[data-resume]", data.links && data.links.resume);

  const signalsHost = document.querySelector("[data-signals]");
  signalsHost.innerHTML = collections.signals
    .map(
      (signal, index) => `
        <div class="signal-chip detail-card" ${detailAttrs("signals", index)} style="--delay:${index * 110}ms">
          <span>${escapeHTML(signal.label)}</span>
          <strong>${escapeHTML(signal.value)}</strong>
          <em>Open details</em>
        </div>
      `
    )
    .join("");

  const statsHost = document.querySelector("[data-stats]");
  statsHost.innerHTML = collections.stats
    .map(
      (stat, index) => `
        <div class="metric-item detail-card" ${detailAttrs("stats", index)}>
          <strong data-count="${escapeHTML(stat.value)}">${escapeHTML(stat.value)}</strong>
          <span>${escapeHTML(stat.label)}</span>
          <em>Open details</em>
        </div>
      `
    )
    .join("");

  const aboutHost = document.querySelector("[data-about]");
  aboutHost.innerHTML = (data.about || []).map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join("");

  const projectsHost = document.querySelector("[data-projects]");
  const filtersHost = document.querySelector("[data-project-filters]");
  const projectCategories = [...new Set(collections.projects.map((project) => project.category))];
  const filters = [{ label: "All", value: "all" }].concat(
    projectCategories.map((category) => ({
      label: categoryLabels[category] || category,
      value: category
    }))
  );

  if (projectCategories.length > 1) {
    filtersHost.innerHTML = filters
      .map(
        (filter) => `
          <button class="filter-button ${filter.value === "all" ? "active" : ""}" type="button" data-filter="${escapeHTML(filter.value)}">
            ${escapeHTML(filter.label)}
          </button>
        `
      )
      .join("");
  } else {
    filtersHost.hidden = true;
  }

  const renderProjects = (activeFilter = "all") => {
    projectsHost.innerHTML = collections.projects
      .map((project, originalIndex) => ({ project, originalIndex }))
      .filter(({ project }) => activeFilter === "all" || project.category === activeFilter)
      .map(
        ({ project, originalIndex }, index) => `
          <article class="project-card detail-card" ${detailAttrs("projects", originalIndex)} style="--card-delay:${index * 90}ms">
            <div class="project-card-top">
              <span class="project-id">${escapeHTML(project.id)}</span>
              <span class="project-type">${escapeHTML(project.type)}</span>
            </div>
            <h3>${escapeHTML(project.name)}</h3>
            <p>${escapeHTML(project.description)}</p>
            <div class="project-metric">${escapeHTML(project.metric)}</div>
            <ul class="project-impact">
              ${listItems(project.impact)}
            </ul>
            <div class="project-meta">
              ${pills(project.tech)}
            </div>
            <span class="case-link">Open case</span>
          </article>
        `
      )
      .join("");
    attachProjectMotion();
    reveal();
  };

  if (projectCategories.length > 1) {
    filtersHost.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      filtersHost.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  }

  const educationHost = document.querySelector("[data-education]");
  educationHost.innerHTML = collections.education
    .map(
      (item, index) => `
        <article class="education-card reveal detail-card" ${detailAttrs("education", index)}>
          <div class="card-label">${escapeHTML(item.date)}</div>
          <h3>${escapeHTML(item.degree)}</h3>
          <p class="org-line">${escapeHTML(item.school)}</p>
          <p class="place-line">${escapeHTML(item.location)}</p>
          <ul>${listItems(item.details)}</ul>
          <span class="detail-hint">Open details</span>
        </article>
      `
    )
    .join("");

  const experienceHost = document.querySelector("[data-experience]");
  experienceHost.innerHTML = collections.experience
    .map(
      (item, index) => `
        <article class="timeline-item reveal detail-card" ${detailAttrs("experience", index)}>
          <div class="timeline-date">${escapeHTML(item.date)}</div>
          <div>
            <h3>${escapeHTML(item.title)}</h3>
            <p class="org-line">${escapeHTML(item.organization)}</p>
            <p>${escapeHTML(item.description)}</p>
            <div class="project-meta">${pills(item.highlights)}</div>
            <span class="detail-hint">Open details</span>
          </div>
        </article>
      `
    )
    .join("");

  const leadershipHost = document.querySelector("[data-leadership]");
  leadershipHost.innerHTML = collections.leadership
    .map(
      (item, index) => `
        <article class="leadership-card reveal detail-card" ${detailAttrs("leadership", index)}>
          <div>
            <span class="card-label">${escapeHTML(item.date)}</span>
            <h3>${escapeHTML(item.role)}</h3>
            <p class="org-line">${escapeHTML(item.organization)}</p>
          </div>
          <div>
            <p>${escapeHTML(item.description)}</p>
            <div class="project-meta">${pills(item.highlights)}</div>
            <span class="detail-hint">Open details</span>
          </div>
        </article>
      `
    )
    .join("");

  const skillsHost = document.querySelector("[data-skills]");
  skillsHost.innerHTML = collections.skills
    .map(
      (group, index) => `
        <section class="skill-group reveal detail-card" ${detailAttrs("skills", index)}>
          <h3>${escapeHTML(group.category)}</h3>
          <div class="skill-list">
            ${pills(group.items)}
          </div>
          <span class="detail-hint">Open details</span>
        </section>
      `
    )
    .join("");

  const contactHost = document.querySelector("[data-contact]");
  contactHost.innerHTML = (data.contact || [])
    .map(
      (item) => `
        <a class="contact-link" href="${escapeHTML(item.href)}" target="_blank" rel="noreferrer">
          ${escapeHTML(item.label)}
          <span>${escapeHTML(item.value)}</span>
        </a>
      `
    )
    .join("");

  const modal = document.querySelector("[data-modal]");
  const modalContent = document.querySelector("[data-modal-content]");

  function titleFor(kind, item) {
    if (kind === "signals") return item.label;
    if (kind === "stats") return item.label;
    return item.name || item.degree || item.title || item.role || item.category || item.label;
  }

  function kickerFor(kind, item) {
    const labels = {
      signals: "Profile signal",
      stats: "Portfolio metric",
      projects: item.id ? `${item.id} / ${item.type}` : "Case study",
      education: item.school,
      experience: item.organization,
      leadership: item.organization,
      skills: "Capability group"
    };
    return labels[kind] || "Details";
  }

  function summaryFor(kind, item) {
    if (kind === "signals") return item.value;
    if (kind === "stats") return `${item.value} - ${item.label}`;
    return item.description || item.details?.[0] || item.items?.join(", ") || "";
  }

  function metricFor(kind, item) {
    if (kind === "stats") return item.value;
    if (kind === "projects") return item.metric;
    return item.date || "";
  }

  function tagsFor(kind, item) {
    if (kind === "projects") return item.tech;
    if (kind === "skills") return item.items;
    return item.highlights || [];
  }

  function fallbackSections(kind, item) {
    const sections = [];
    if (item.details?.length) sections.push({ title: "Details", items: item.details });
    if (item.impact?.length) sections.push({ title: "Impact", items: item.impact });
    if (item.description && kind !== "projects") sections.push({ title: "Summary", text: item.description });
    return sections;
  }

  function renderSection(section) {
    const body = section.items?.length
      ? `<ul>${listItems(section.items)}</ul>`
      : `<p>${escapeHTML(section.text || "")}</p>`;
    return `
      <section class="modal-section">
        <h3>${escapeHTML(section.title)}</h3>
        ${body}
      </section>
    `;
  }


  function renderCaseStats(stats) {
    return (stats || [])
      .map(
        (stat) => `
          <div class="deck-stat">
            <strong>${escapeHTML(stat.value)}</strong>
            <span>${escapeHTML(stat.label)}</span>
          </div>
        `
      )
      .join("");
  }

  function renderCaseBars(bars) {
    return (bars || [])
      .map(
        (bar) => `
          <div class="deck-bar-row">
            <span>${escapeHTML(bar.label)}</span>
            <div class="deck-bar-track"><i style="width: ${escapeHTML(bar.value)}"></i></div>
            <strong>${escapeHTML(bar.value)}</strong>
          </div>
        `
      )
      .join("");
  }

  function renderCaseSlide(slide) {
    return `
      <section class="case-slide">
        <div class="case-slide-number">${escapeHTML(slide.label)}</div>
        <div class="case-slide-body">
          <p class="case-slide-kicker">${escapeHTML(slide.title)}</p>
          <ul>${listItems(slide.items)}</ul>
        </div>
        ${
          slide.sideTitle || slide.sideStats?.length
            ? `<aside class="case-slide-aside">
                <h4>${escapeHTML(slide.sideTitle || "Signals")}</h4>
                <ul>${listItems(slide.sideStats || [])}</ul>
              </aside>`
            : ""
        }
      </section>
    `;
  }

  function renderProjectCase(item, tags) {
    const deck = caseDecks[item.id] || {};
    const slides = deck.sections || (item.detailSections || []).map((section, index) => ({
      label: String(index + 1).padStart(2, "0"),
      title: section.title,
      items: section.items || [section.text]
    }));
    const stats = deck.stats || [{ value: item.metric, label: "case metric" }];
    const bars = deck.bars || (item.impact || []).slice(0, 3).map((impact, index) => ({
      label: impact,
      value: ["88%", "76%", "64%"][index] || "60%"
    }));
    const previewVisual = deck.previewImage
      ? `<figure class="deck-image-frame">
          <img src="${escapeHTML(deck.previewImage)}" alt="${escapeHTML(deck.previewAlt || deck.previewTitle || item.name)}">
        </figure>`
      : `<div class="deck-bars">${renderCaseBars(bars)}</div>`;

    return `
      <article class="case-deck">
        <header class="case-deck-header">
          <div>
            <p class="modal-kicker">${escapeHTML(kickerFor("projects", item))}</p>
            <h2 id="modal-title">${escapeHTML(titleFor("projects", item))}</h2>
            <p class="modal-summary">${escapeHTML(deck.overview || summaryFor("projects", item))}</p>
          </div>
          <div class="case-deck-meta">
            <span>Case deck</span>
            <strong>${escapeHTML(item.metric)}</strong>
          </div>
        </header>

        <section class="deck-preview">
          <div class="deck-window-bar">
            <span></span><span></span><span></span>
            <strong>${escapeHTML(deck.previewLabel || "Analysis preview")}</strong>
          </div>
          <div class="deck-preview-body">
            <div>
              <p class="case-slide-kicker">${escapeHTML(deck.previewTitle || "Case preview")}</p>
              <div class="deck-stat-grid">${renderCaseStats(stats)}</div>
            </div>
            ${previewVisual}
          </div>
        </section>

        <div class="case-slide-stack">
          ${slides.map(renderCaseSlide).join("")}
        </div>

        <footer class="case-deck-footer">
          <div>
            <p class="case-slide-kicker">Tools & methods</p>
            <div class="skill-list">${pills(tags)}</div>
          </div>
          <div>
            <p class="case-slide-kicker">Recruiter takeaway</p>
            <p>Shows how I frame an ambiguous business problem, build an analytical path, audit model risk, and translate results into decision-ready recommendations.</p>
          </div>
        </footer>
      </article>
    `;
  }

  function openDetail(kind, index) {
    const item = collections[kind]?.[index];
    if (!item) return;

    const sections = item.detailSections || fallbackSections(kind, item);
    const tags = tagsFor(kind, item);
    const metric = metricFor(kind, item);
    const isProjectCase = kind === "projects";

    modal.classList.toggle("deck-modal", isProjectCase);
    modalContent.innerHTML = isProjectCase
      ? renderProjectCase(item, tags)
      : `
          <p class="modal-kicker">${escapeHTML(kickerFor(kind, item))}</p>
          <h2 id="modal-title">${escapeHTML(titleFor(kind, item))}</h2>
          <p class="modal-summary">${escapeHTML(summaryFor(kind, item))}</p>
          ${metric ? `<div class="modal-metric">${escapeHTML(metric)}</div>` : ""}
          <div class="modal-sections">
            ${sections.map(renderSection).join("")}
          </div>
          ${tags?.length ? `<div class="modal-tags">${pills(tags)}</div>` : ""}
        `;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeDetail() {
    modal.classList.remove("open");
    modal.classList.remove("deck-modal");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    requestAnimationFrame(reveal);
  }

  document.querySelectorAll("[data-modal-close], [data-modal-scrim]").forEach((button) => {
    button.addEventListener("click", closeDetail);
  });

  document.addEventListener("click", (event) => {
    const card = event.target.closest("[data-detail-kind]");
    if (!card || modal.contains(card)) return;
    openDetail(card.dataset.detailKind, Number(card.dataset.detailIndex));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDetail();
      return;
    }

    const card = event.target.closest?.("[data-detail-kind]");
    if (!card || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    openDetail(card.dataset.detailKind, Number(card.dataset.detailIndex));
  });

  function attachProjectMotion() {
    projectsHost.querySelectorAll(".project-card").forEach((card) => {
      if (prefersReducedMotion) return;
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tilt-x", `${(-y * 5).toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${(x * 5).toFixed(2)}deg`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      });
    });
  }

  const themeToggle = document.querySelector("[data-theme-toggle]");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme) document.body.dataset.theme = savedTheme;

  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
    document.body.dataset.theme = nextTheme;
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  const reveal = () => {
    const nodes = document.querySelectorAll(".reveal");
    nodes.forEach((node) => {
      if (node.getBoundingClientRect().top < window.innerHeight - 70) {
        node.classList.add("active");
      }
    });
  };

  const animateCounts = () => {
    if (prefersReducedMotion) return;
    document.querySelectorAll("[data-count]").forEach((node) => {
      const raw = node.dataset.count;
      const number = Number(raw.replace(/[^0-9.]/g, ""));
      if (!number || node.dataset.done) return;
      if (node.getBoundingClientRect().top > window.innerHeight) return;
      node.dataset.done = "true";
      const suffix = raw.replace(/[0-9.]/g, "");
      let start = null;
      const step = (time) => {
        start ||= time;
        const progress = Math.min((time - start) / 900, 1);
        const value = number * (1 - Math.pow(1 - progress, 3));
        node.textContent = `${Number.isInteger(number) ? Math.round(value) : value.toFixed(2)}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
        else node.textContent = raw;
      };
      requestAnimationFrame(step);
    });
  };

  window.addEventListener("scroll", () => {
    reveal();
    animateCounts();
  }, { passive: true });
  window.addEventListener("hashchange", () => requestAnimationFrame(reveal));

  renderProjects();
  reveal();
  animateCounts();
})();
