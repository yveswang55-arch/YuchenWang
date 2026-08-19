(() => {
  "use strict";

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
      leadership: "领导力",
      volunteer: "志愿者",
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

  let hasInteracted = false;
  let latestRecord = null;
  let latestErrors = [];
  let hasOpenedReviewPage = false;
  let actionTimer = null;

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

  function addError(errors, field, message) {
    errors.push({ field, message });
  }

  function validateLocale(locale, localeName, errors) {
    const prefix = `locales.${localeName}`;
    const language = localeName === "en" ? "English" : "Chinese";

    if (!locale.title) {
      addError(errors, `${prefix}.title`, `${language} title is required. ${localeName === "en" ? "请填写英文职位。" : "请填写中文职位。"}`);
    }
    if (!locale.organization) {
      addError(errors, `${prefix}.organization`, `${language} organization is required. ${localeName === "en" ? "请填写英文机构名称。" : "请填写中文机构名称。"}`);
    }
    if (!locale.summary) {
      addError(errors, `${prefix}.summary`, `${language} summary is required. ${localeName === "en" ? "请填写英文概述。" : "请填写中文概述。"}`);
    }
    if (!locale.highlights.length) {
      addError(errors, `${prefix}.highlights`, `${language} needs at least one highlight. ${localeName === "en" ? "请填写至少一条英文成果。" : "请填写至少一条中文成果。"}`);
    }
    if (locale.highlights.length > 6) {
      addError(errors, `${prefix}.highlights`, `${language} can include at most six highlights. 每种语言最多六条成果。`);
    }
    if (locale.highlights.some((item) => [...item].length > 240)) {
      addError(errors, `${prefix}.highlights`, `${language} highlights must be 240 characters or fewer per item. 每条成果不能超过 240 个字符。`);
    }

    const normalizedHighlights = locale.highlights.map((item) => item.toLocaleLowerCase(localeName === "zh" ? "zh-CN" : "en"));
    if (new Set(normalizedHighlights).size !== normalizedHighlights.length) {
      addError(errors, `${prefix}.highlights`, `${localeName === "en" ? "English" : "Chinese"} highlights must be unique. 同一种语言中请勿重复成果。`);
    }
  }

  function validateRecord(record) {
    const errors = [];
    const allowedKinds = Object.keys(kindLabels.en);

    if (!record.id) {
      addError(errors, "id", "Record ID is required. 请填写记录 ID。");
    } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.id)) {
      addError(errors, "id", "Record ID must use lowercase words joined by hyphens. 请使用小写英文、数字和连字符。");
    }

    if (record.type !== "experience") {
      addError(errors, "type", "Content type must be experience. 内容类型必须为 experience。");
    }
    if (!allowedKinds.includes(record.kind)) {
      addError(errors, "kind", "Select an experience kind. 请选择经历类别。");
    }
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(record.startDate)) {
      addError(errors, "startDate", "Start month is required in YYYY-MM format. 请选择开始月份。");
    }

    if (!record.current && !/^\d{4}-(0[1-9]|1[0-2])$/.test(record.endDate || "")) {
      addError(errors, "endDate", "End month is required unless this is a current role. 如经历仍在进行，请勾选“目前仍在进行”。");
    }

    if (
      record.startDate &&
      record.endDate &&
      /^\d{4}-\d{2}$/.test(record.startDate) &&
      /^\d{4}-\d{2}$/.test(record.endDate) &&
      record.endDate < record.startDate
    ) {
      addError(errors, "endDate", "End month cannot be earlier than the start month. 结束月份不能早于开始月份。");
    }

    if (!Number.isInteger(record.order) || record.order < 0 || record.order > 9999) {
      addError(errors, "order", "Display order must be a whole number from 0 to 9999. 排序必须是 0 到 9999 的整数。");
    }

    validateLocale(record.locales.en, "en", errors);
    validateLocale(record.locales.zh, "zh", errors);
    return errors;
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
      item.textContent = "Complete the required fields to create a valid draft. 请先填写所有必填项。";
      validationList.append(item);
      validationBox.removeAttribute("data-state");
      validationStatus.removeAttribute("data-state");
      validationStatus.textContent = "Incomplete · 未完成";
      return;
    }

    if (valid) {
      const item = document.createElement("li");
      item.textContent = "Draft checks passed. Human review is still required before publishing. 草稿检查已通过，发布前仍需人工审核。";
      validationList.append(item);
      validationBox.dataset.state = "valid";
      validationStatus.dataset.state = "valid";
      validationStatus.textContent = "Valid draft · 草稿有效";
      return;
    }

    errors.forEach(({ message }) => {
      const item = document.createElement("li");
      item.textContent = message;
      validationList.append(item);
    });
    validationBox.dataset.state = "invalid";
    validationStatus.dataset.state = "invalid";
    validationStatus.textContent = `${errors.length} ${errors.length === 1 ? "issue" : "issues"} · ${errors.length} 项待修正`;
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
      reviewState.textContent = "Draft incomplete · 草稿未完成";
      nextStep.dataset.state = "incomplete";
      nextStepTitle.textContent = "Next: finish the required fields · 下一步：完成必填项";
      nextStepCopy.textContent = hasInteracted
        ? `Resolve the ${errors.length} highlighted ${errors.length === 1 ? "issue" : "issues"}. 请修正标出的 ${errors.length} 项内容问题。`
        : "Once the content check passes, you can open a pre-filled GitHub review issue. 内容检查通过后，才能生成预填的 GitHub 审核 Issue。";
      return;
    }

    reviewState.dataset.state = hasOpenedReviewPage ? "opened" : "ready";
    reviewState.textContent = hasOpenedReviewPage
      ? "Review page opened · 已打开审核页"
      : "Ready for review · 可以发起审核";
    nextStep.dataset.state = "ready";

    if (hasOpenedReviewPage) {
      nextStepTitle.textContent = "Next: submit the issue on GitHub · 下一步：在 GitHub 确认提交";
      nextStepCopy.textContent = "Review the pre-filled content, then choose Submit new issue on GitHub. The website remains unchanged until a person reviews and integrates it. 请检查预填内容后再提交；网站仍不会自动更新。";
      return;
    }

    nextStepTitle.textContent = "Next: open a GitHub review issue · 下一步：打开 GitHub 审核页";
    nextStepCopy.textContent = "The button below prepares the title, record summary, JSON draft, and reviewer checklist. Nothing is submitted automatically. 下方按钮会预填审核内容，不会自动提交。";
  }

  function updateEndDateState() {
    endDateInput.disabled = currentInput.checked;
    endDateInput.required = !currentInput.checked;
  }

  function render() {
    const record = readRecord();
    const errors = validateRecord(record);
    latestRecord = record;
    latestErrors = errors;

    renderPreview(record, "en");
    renderPreview(record, "zh");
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
      setActionMessage("JSON copied. 已复制 JSON，发布前请继续人工审核。");
    } catch (error) {
      setActionMessage(error.message || "The browser could not copy the JSON.", true);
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
    setActionMessage("JSON downloaded. 已下载草稿，尚未发布。");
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
    setActionMessage("GitHub review page opened. Nothing was submitted or published automatically. 已打开 GitHub 审核页，尚未自动提交或发布。");
  });

  updateEndDateState();
  render();
})();
