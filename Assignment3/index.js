function getRootPrefix() {
  const path = window.location.pathname.replace(/\\/g, "/");
  if (path.indexOf("/pages/html/") !== -1) {
    return "../../";
  }
  if (path.indexOf("/formValidation/") !== -1) {
    return "../";
  }
  return "";
}

function getCurrentPageName() {
  const path = window.location.pathname.replace(/\\/g, "/");
  const parts = path.split("/");
  const file = parts[parts.length - 1];
  return file === "" ? "index.html" : file;
}

function renderNavbar(rootPrefix, currentPage) {
  const sidebar = document.getElementById("sidebar-mount");
  if (!sidebar) {
    return;
  }

  sidebar.textContent = "";

  const headerRow = document.createElement("div");
  headerRow.className = "sidebar-header";

  const brandLink = document.createElement("a");
  brandLink.className = "brand";
  brandLink.href = rootPrefix + "index.html";
  brandLink.textContent = "MedExplain ";

  const brandSub = document.createElement("span");
  brandSub.textContent = "Rural";
  brandLink.appendChild(brandSub);

  const menuBtn = document.createElement("button");
  menuBtn.type = "button";
  menuBtn.className = "menu-toggle";
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-controls", "main-nav");
  menuBtn.textContent = "Menu";

  headerRow.appendChild(brandLink);
  headerRow.appendChild(menuBtn);
  sidebar.appendChild(headerRow);

  const navItems = [
    { label: "Home", href: rootPrefix + "index.html", page: "index.html" },
    { label: "Upload", href: rootPrefix + "pages/html/upload.html", page: "upload.html" },
    { label: "Results", href: rootPrefix + "pages/html/results.html", page: "results.html" },
    { label: "Community", href: rootPrefix + "pages/html/community.html", page: "community.html" },
    { label: "Visit Form", href: rootPrefix + "formValidation/038_Haris.html", page: "038_Haris.html" }
  ];

  const nav = document.createElement("nav");
  nav.id = "main-nav";
  nav.setAttribute("aria-label", "Main navigation");

  navItems.forEach(item => {
    const link = document.createElement("a");
    link.href = item.href;
    link.textContent = item.label;
    link.dataset.page = item.page;

    if (item.page === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }

    nav.appendChild(link);
  });

  sidebar.appendChild(nav);

  const helpBox = document.createElement("div");
  helpBox.className = "sidebar-help";

  const helpHeading = document.createElement("h2");
  helpHeading.textContent = "Have a question?";

  const helpText = document.createElement("p");
  helpText.textContent = "Write it down before you visit a health worker.";

  const helpLink = document.createElement("a");
  helpLink.href = rootPrefix + "pages/html/community.html#questions";
  helpLink.textContent = "Prepare a question";

  helpBox.appendChild(helpHeading);
  helpBox.appendChild(helpText);
  helpBox.appendChild(helpLink);
  sidebar.appendChild(helpBox);

  menuBtn.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("nav-open");
    menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    menuBtn.textContent = isOpen ? "Close" : "Menu";
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 940 && sidebar.classList.contains("nav-open")) {
      sidebar.classList.remove("nav-open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "Menu";
    }
  });
}

function renderFooter(rootPrefix) {
  const footer = document.getElementById("footer-mount");
  if (!footer) {
    return;
  }

  footer.textContent = "";

  const note = document.createElement("p");
  note.textContent =
    "MedExplain Rural is a learning demonstration. It cannot replace advice from a doctor or health worker.";
  footer.appendChild(note);

  const footerLinks = [
    { label: "About", href: rootPrefix + "index.html#about" },
    { label: "Privacy", href: rootPrefix + "index.html#privacy" },
    { label: "Visit Preparation Form", href: rootPrefix + "formValidation/038_Haris.html" }
  ];

  footerLinks.forEach(item => {
    const link = document.createElement("a");
    link.href = item.href;
    link.textContent = item.label;
    footer.appendChild(link);
  });
}

function checkLazyImages() {
  const lazyImages = document.querySelectorAll("img[data-src]");
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

  lazyImages.forEach(img => {
    const rect = img.getBoundingClientRect();
    if (rect.top <= viewportHeight + 60 && rect.bottom >= -60) {
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
      img.classList.add("is-loaded");
    }
  });
}

const LANGUAGE_PREVIEWS = [
  { code: "en", title: "English", text: "Clear explanations. Better questions for your doctor.", rtl: false },
  { code: "ur", title: "Urdu · اردو", text: "آسان وضاحتیں۔ ڈاکٹر سے بہتر سوالات۔", rtl: true },
  { code: "ps", title: "Pashto · پښتو", text: "اسانه تشریح. د ډاکټر لپاره غوره پوښتنې.", rtl: true },
  { code: "pa", title: "Punjabi · پنجابی", text: "سکھیاں وضاحتاں۔ ڈاکٹر نال بہتر سوال۔", rtl: true }
];

const HOW_IT_WORKS_STEPS = [
  { id: "step-1", title: "Upload a report", description: "Select a photo or pdf of your medical report. Nothing is uploaded or stored." },
  { id: "step-2", title: "Read the simple explanation", description: "All the values are made-up examples." },
  { id: "step-3", title: "Ask a health worker", description: "Use the sample questions to help start a conversation." }
];

const HOME_SHOWCASE_TOPICS = [
  {
    id: "topic-nutrition",
    title: "Everyday Nutrition",
    summary: "Iron-rich foods like lentils, beans, and leafy greens support healthy blood.",
    image: "assets/images/nutrition.png",
    alt: "Illustration of foods for a varied diet"
  },
  {
    id: "topic-mother-child",
    title: "Mother & Child Care",
    summary: "Regular pregnancy check-ups help health workers spot concerns early.",
    image: "assets/images/mother-child.png",
    alt: "Illustration of a parent and child"
  },
  {
    id: "topic-diabetes",
    title: "Blood Sugar Basics",
    summary: "Fasting and post-meal glucose readings tell different parts of the story.",
    image: "assets/images/diabetes.png",
    alt: "Illustration of a blood sugar meter"
  },
  {
    id: "topic-first-aid",
    title: "Home First Aid",
    summary: "Cool minor burns with clean running water and seek care for deep injuries.",
    image: "assets/images/first-aid.png",
    alt: "Illustration of a first aid box"
  }
];

function renderHomeSections(rootPrefix) {
  const langContainer = document.getElementById("languages-list");
  if (langContainer) {
    langContainer.textContent = "";
    LANGUAGE_PREVIEWS.map(lang => {
      const card = document.createElement("div");
      card.className = "language";
      card.dataset.lang = lang.code;

      const h3 = document.createElement("h3");
      h3.lang = lang.code;
      h3.textContent = lang.title;

      const p = document.createElement("p");
      p.lang = lang.code;
      if (lang.rtl) {
        p.dir = "rtl";
      }
      p.textContent = lang.text;

      card.appendChild(h3);
      card.appendChild(p);
      langContainer.appendChild(card);
    });
  }

  const stepsContainer = document.getElementById("steps-list");
  if (stepsContainer) {
    stepsContainer.textContent = "";
    HOW_IT_WORKS_STEPS.forEach(step => {
      const li = document.createElement("li");
      li.dataset.stepId = step.id;

      const h3 = document.createElement("h3");
      h3.textContent = step.title;

      const p = document.createElement("p");
      p.textContent = step.description;

      li.appendChild(h3);
      li.appendChild(p);
      stepsContainer.appendChild(li);
    });
  }

  const showcaseContainer = document.getElementById("showcase-list");
  if (showcaseContainer) {
    showcaseContainer.textContent = "";
    HOME_SHOWCASE_TOPICS.forEach(topic => {
      const card = document.createElement("article");
      card.className = "showcase-item";
      card.dataset.topicId = topic.id;

      const img = document.createElement("img");
      img.className = "lazy-img";
      img.dataset.src = rootPrefix + topic.image;
      img.alt = topic.alt;
      img.width = 210;
      img.height = 168;

      const textWrap = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.textContent = topic.title;

      const p = document.createElement("p");
      p.textContent = topic.summary;

      textWrap.appendChild(h3);
      textWrap.appendChild(p);
      card.appendChild(img);
      card.appendChild(textWrap);
      showcaseContainer.appendChild(card);
    });
  }
}

window.MedExplainLazyCheck = checkLazyImages;

document.addEventListener("DOMContentLoaded", () => {
  const rootPrefix = getRootPrefix();
  const currentPage = getCurrentPageName();

  renderNavbar(rootPrefix, currentPage);
  renderFooter(rootPrefix);
  renderHomeSections(rootPrefix);

  checkLazyImages();
  window.addEventListener("scroll", checkLazyImages);
  window.addEventListener("resize", checkLazyImages);
});
