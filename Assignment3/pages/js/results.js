const MEDICAL_TESTS = [
  {
    id: "cholesterol",
    name: "Total cholesterol",
    category: "normal",
    priority: 3,
    value: 170,
    unit: "mg/dL",
    referenceRange: "Below 200 mg/dL",
    explanation: "Cholesterol is a type of fat in the blood. This example number alone cannot describe your heart health.",
    question: "What do all my cholesterol numbers mean together?"
  },
  {
    id: "creatinine",
    name: "Creatinine",
    category: "normal",
    priority: 3,
    value: 0.9,
    unit: "mg/dL",
    referenceRange: "0.6 to 1.3 mg/dL",
    explanation: "Creatinine is a waste product in the blood. This test can help a health worker check how the kidneys are working.",
    question: "What does this result say about my kidneys?"
  },
  {
    id: "sodium",
    name: "Sodium",
    category: "normal",
    priority: 3,
    value: 140,
    unit: "mmol/L",
    referenceRange: "135 to 145 mmol/L",
    explanation: "Sodium is a salt in the blood. The body needs the right balance of salt and water.",
    question: "Is my sodium result in the range for this lab?"
  },
  {
    id: "potassium",
    name: "Potassium",
    category: "normal",
    priority: 3,
    value: 4.1,
    unit: "mmol/L",
    referenceRange: "3.5 to 5.1 mmol/L",
    explanation: "Potassium is a mineral that helps the muscles and heart work. A health worker looks at it with other information.",
    question: "What does my potassium result mean for me?"
  },
  {
    id: "platelets",
    name: "Platelets",
    category: "normal",
    priority: 3,
    value: 250,
    unit: "×10⁹/L",
    referenceRange: "150 to 400 ×10⁹/L",
    explanation: "Platelets are tiny parts of blood that help stop bleeding. This number is only an example.",
    question: "What do my blood count results mean?"
  },
  {
    id: "hemoglobin",
    name: "Hemoglobin",
    category: "borderline",
    priority: 2,
    value: 11.2,
    unit: "g/dL",
    referenceRange: "12.0 to 16.0 g/dL",
    explanation: "Hemoglobin is part of red blood cells. It carries oxygen around the body. This example alone does not explain why a result is marked this way.",
    question: "What could this hemoglobin result mean for me?"
  },
  {
    id: "wbc",
    name: "White blood cells",
    category: "borderline",
    priority: 2,
    value: 11.2,
    unit: "×10⁹/L",
    referenceRange: "4.0 to 11.0 ×10⁹/L",
    explanation: "White blood cells help the body fight infection. A health worker looks at this number with symptoms and other results.",
    question: "Should I talk about this result at my next visit?"
  },
  {
    id: "fasting-sugar",
    name: "Blood sugar (fasting)",
    category: "urgent",
    priority: 1,
    value: 180,
    unit: "mg/dL",
    referenceRange: "70 to 99 mg/dL",
    explanation: "Fasting blood sugar is checked after not eating for a set time. Only a health worker can explain what a real result means.",
    question: "What does this fasting blood sugar test show?"
  }
];

let activeStatus = "all";
let searchTerm = "";
let sortMode = "default";
let shortlist = [];
let activeDetailsId = null;

function isShortlisted(testId) {
  return Boolean(shortlist.find(item => item.id === testId));
}

function renderSummaryCards(visibleTests) {
  const summaryContainer = document.getElementById("summary-cards");
  if (!summaryContainer) {
    return;
  }

  const counts = visibleTests.reduce(
    (acc, item) => {
      acc[item.category] = acc[item.category] + 1;
      return acc;
    },
    { normal: 0, borderline: 0, urgent: 0 }
  );

  summaryContainer.textContent = "";

  const cards = [
    { cls: "normal", count: counts.normal, label: "Shown marked “normal”" },
    { cls: "borderline", count: counts.borderline, label: "Shown marked “borderline”" },
    { cls: "urgent", count: counts.urgent, label: "Shown with red label" }
  ];

  cards.forEach(entry => {
    const box = document.createElement("div");
    box.className = "status " + entry.cls;

    const strong = document.createElement("strong");
    strong.textContent = String(entry.count);

    box.appendChild(strong);
    box.appendChild(document.createTextNode(entry.label));
    summaryContainer.appendChild(box);
  });
}

function renderResultsList(tests) {
  const container = document.getElementById("results-list");
  if (!container) {
    return;
  }

  container.textContent = "";

  if (tests.length === 0) {
    const fallback = document.createElement("p");
    fallback.className = "empty-state";
    fallback.textContent = "No medical test examples match your current filter or search.";
    container.appendChild(fallback);
    return;
  }

  tests.map(test => {
    const saved = isShortlisted(test.id);
    const card = document.createElement("article");
    card.className = "result-card" + (saved ? " is-selected" : "");
    card.dataset.id = test.id;

    const head = document.createElement("div");
    head.className = "result-card-head";

    const title = document.createElement("h3");
    title.textContent = test.name + ": " + test.value + " " + test.unit;

    const badge = document.createElement("span");
    badge.className = "status-pill " + test.category;
    badge.textContent = test.category;

    head.appendChild(title);
    head.appendChild(badge);

    const meta = document.createElement("p");
    meta.className = "result-meta";
    meta.textContent = "Typical example range: " + test.referenceRange;

    const explanation = document.createElement("p");
    explanation.textContent = test.explanation;

    const questionBox = document.createElement("p");
    questionBox.className = "result-question";
    const qLabel = document.createElement("strong");
    qLabel.textContent = "You could ask: ";
    questionBox.appendChild(qLabel);
    questionBox.appendChild(document.createTextNode(test.question));

    const actions = document.createElement("div");
    actions.className = "result-actions";

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "card-action-btn" + (saved ? " added" : "");
    saveBtn.dataset.action = "toggle-shortlist";
    saveBtn.dataset.id = test.id;
    saveBtn.textContent = saved ? "Added to Question List" : "Add to Question List";

    const inspectBtn = document.createElement("button");
    inspectBtn.type = "button";
    inspectBtn.className = "card-action-btn";
    inspectBtn.dataset.action = "inspect";
    inspectBtn.dataset.id = test.id;
    inspectBtn.textContent = activeDetailsId === test.id ? "Hide Quick Note" : "Show Quick Note";

    actions.appendChild(saveBtn);
    actions.appendChild(inspectBtn);

    card.appendChild(head);
    card.appendChild(meta);
    card.appendChild(explanation);
    card.appendChild(questionBox);

    if (activeDetailsId === test.id) {
      const extraNote = document.createElement("p");
      extraNote.className = "small";
      extraNote.textContent =
        "Note: Bring the full lab sheet so your health worker can check " +
        test.name +
        " (" +
        test.value +
        " " +
        test.unit +
        ") alongside your symptoms.";
      card.appendChild(extraNote);
    }

    card.appendChild(actions);
    container.appendChild(card);
  });
}

function renderShortlistPanel() {
  const metricsBox = document.getElementById("shortlist-metrics");
  const listBox = document.getElementById("shortlist-items");
  if (!metricsBox || !listBox) {
    return;
  }

  const totalSaved = shortlist.reduce(count => count + 1, 0);
  const highAttentionCount = shortlist.reduce(
    (count, item) => count + (item.category === "urgent" || item.category === "borderline" ? 1 : 0),
    0
  );

  metricsBox.textContent = "";

  const metricDefs = [
    { value: totalSaved, label: "Saved questions" },
    { value: highAttentionCount, label: "Urgent / borderline" }
  ];

  metricDefs.forEach(metric => {
    const box = document.createElement("div");
    box.className = "metric-box";

    const strong = document.createElement("strong");
    strong.textContent = String(metric.value);

    const span = document.createElement("span");
    span.textContent = metric.label;

    box.appendChild(strong);
    box.appendChild(span);
    metricsBox.appendChild(box);
  });

  listBox.textContent = "";

  if (shortlist.length === 0) {
    const empty = document.createElement("p");
    empty.className = "small";
    empty.textContent = "No questions saved yet. Click “Add to Question List” on any card.";
    listBox.appendChild(empty);
    return;
  }

  shortlist.forEach(item => {
    const row = document.createElement("div");
    row.className = "shortlist-item";

    const title = document.createElement("h4");
    title.textContent = item.name + " (" + item.value + " " + item.unit + ")";

    const qText = document.createElement("p");
    qText.textContent = item.question;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-btn";
    removeBtn.dataset.action = "remove-shortlist";
    removeBtn.dataset.id = item.id;
    removeBtn.textContent = "Remove";

    row.appendChild(title);
    row.appendChild(qText);
    row.appendChild(removeBtn);
    listBox.appendChild(row);
  });
}

function getProcessedTests() {
  const query = searchTerm.trim().toLowerCase();

  const filtered = MEDICAL_TESTS.filter(test => {
    const matchesStatus = activeStatus === "all" || test.category === activeStatus;
    const matchesText =
      query === "" ||
      test.name.toLowerCase().indexOf(query) !== -1 ||
      test.explanation.toLowerCase().indexOf(query) !== -1;
    return matchesStatus && matchesText;
  });

  const sorted = filtered.slice();
  if (sortMode === "name-asc") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortMode === "name-desc") {
    sorted.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortMode === "value-asc") {
    sorted.sort((a, b) => a.value - b.value);
  } else if (sortMode === "value-desc") {
    sorted.sort((a, b) => b.value - a.value);
  } else if (sortMode === "priority") {
    sorted.sort((a, b) => a.priority - b.priority);
  }

  return sorted;
}

function updateView() {
  const processed = getProcessedTests();
  renderSummaryCards(processed);
  renderResultsList(processed);
  renderShortlistPanel();
}

document.addEventListener("DOMContentLoaded", () => {
  const filterBar = document.getElementById("status-filter-buttons");
  const searchInput = document.getElementById("test-search");
  const sortSelect = document.getElementById("test-sort");
  const resultsList = document.getElementById("results-list");
  const shortlistContainer = document.getElementById("shortlist-items");

  if (filterBar) {
    filterBar.addEventListener("click", e => {
      const btn = e.target.closest("button[data-status]");
      if (!btn) {
        return;
      }
      activeStatus = btn.dataset.status;
      filterBar.querySelectorAll("button[data-status]").forEach(b => {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      updateView();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", e => {
      searchTerm = e.target.value;
      updateView();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", e => {
      sortMode = e.target.value;
      updateView();
    });
  }

  if (resultsList) {
    resultsList.addEventListener("click", e => {
      const actionBtn = e.target.closest("button[data-action]");
      if (!actionBtn) {
        return;
      }

      const action = actionBtn.dataset.action;
      const testId = actionBtn.dataset.id;
      const matchedTest = MEDICAL_TESTS.find(item => item.id === testId);

      if (!matchedTest) {
        return;
      }

      if (action === "toggle-shortlist") {
        if (isShortlisted(matchedTest.id)) {
          shortlist = shortlist.filter(item => item.id !== matchedTest.id);
        } else {
          shortlist.push(matchedTest);
        }
        updateView();
      } else if (action === "inspect") {
        activeDetailsId = activeDetailsId === matchedTest.id ? null : matchedTest.id;
        updateView();
      }
    });
  }

  if (shortlistContainer) {
    shortlistContainer.addEventListener("click", e => {
      const removeBtn = e.target.closest("button[data-action='remove-shortlist']");
      if (!removeBtn) {
        return;
      }
      const testId = removeBtn.dataset.id;
      shortlist = shortlist.filter(item => item.id !== testId);
      updateView();
    });
  }

  updateView();
});
