"use strict";

const translations = {
  ar: {
    milestones: [
      {
        eyebrow: "FOUNDATION",
        title: "تجميع المكوّنات",
        text: "أتاحت الدارة المتكاملة جمع عناصر إلكترونية متعددة على قطعة واحدة من أشباه الموصلات، لتبدأ مرحلة جديدة في تصميم الأجهزة."
      },
      {
        eyebrow: "A NEW FORM",
        title: "المعالج الدقيق",
        text: "جمعت الشرائح وظائف المعالجة في وحدات أكثر تكاملًا، فصار بالإمكان بناء حواسيب أصغر وأكثر تنوعًا."
      },
      {
        eyebrow: "MORE CORES",
        title: "المعالجة متعددة الأنوية",
        text: "مع تزايد صعوبة رفع تردد المعالج باستمرار، انتشر وضع عدة أنوية على الشريحة لتحسين تنفيذ المهام التي يمكن تقسيمها."
      },
      {
        eyebrow: "SPECIALIZATION",
        title: "أنظمة متنوعة",
        text: "تجمع الأنظمة الحديثة بين أنواع مختلفة من المعالجات والتسريع والتغليف المتقدم لتناسب أحمال عمل محددة."
      }
    ],
    compute: {
      cpu: {
        tag: "GENERAL PURPOSE",
        description: "معالج للأغراض العامة، مناسب لمجموعة واسعة من المهام ويهتم بالتحكم والتنفيذ المرن للتعليمات.",
        best: "أنظمة التشغيل، التطبيقات، وإدارة المهام",
        caption: "تحكم / مرونة"
      },
      gpu: {
        tag: "PARALLEL PROCESSING",
        description: "معالج يضم وحدات عديدة يمكنها تنفيذ عمليات متوازية، ويُستخدم للرسوميات ومجموعة واسعة من المهام الحسابية.",
        best: "الرسوميات، المحاكاة، وبعض أحمال تعلم الآلة",
        caption: "توازٍ / إنتاجية"
      },
      tpu: {
        tag: "ML ACCELERATOR",
        description: "دائرة متكاملة مخصصة صممتها Google لتسريع عمليات تعلم الآلة، ومنها عمليات المصفوفات.",
        best: "تسريع أحمال عمل تعلم الآلة المتوافقة",
        caption: "مصفوفات / تخصص"
      }
    }
  },
  en: {
    milestones: [
      {
        eyebrow: "FOUNDATION",
        title: "Putting components together",
        text: "The integrated circuit made it possible to place multiple electronic elements on one piece of semiconductor, opening a new chapter in device design."
      },
      {
        eyebrow: "A NEW FORM",
        title: "The microprocessor",
        text: "Chips brought processing functions into more integrated units, helping make computers smaller and more varied."
      },
      {
        eyebrow: "MORE CORES",
        title: "Multicore computing",
        text: "As continually raising processor frequency became more difficult, placing multiple cores on a chip became a way to improve work that can be split up."
      },
      {
        eyebrow: "SPECIALIZATION",
        title: "Heterogeneous systems",
        text: "Modern systems combine different processor types, accelerators, and advanced packaging to suit particular workloads."
      }
    ],
    compute: {
      cpu: {
        tag: "GENERAL PURPOSE",
        description: "A general-purpose processor suited to a wide range of tasks, with flexible instruction execution and control.",
        best: "Operating systems, applications, and task management",
        caption: "CONTROL / FLEXIBILITY"
      },
      gpu: {
        tag: "PARALLEL PROCESSING",
        description: "A processor with many units that can perform operations in parallel, used for graphics and a broad range of computing tasks.",
        best: "Graphics, simulation, and some machine-learning workloads",
        caption: "PARALLELISM / THROUGHPUT"
      },
      tpu: {
        tag: "ML ACCELERATOR",
        description: "An application-specific integrated circuit designed by Google to accelerate machine-learning operations, including matrix operations.",
        best: "Compatible machine-learning workloads",
        caption: "MATRICES / SPECIALIZATION"
      }
    }
  }
};

let currentLanguage = "ar";

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.dataset.lang = language;

  document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
    element.innerHTML = element.dataset[language];
  });

  document.getElementById("languageToggle").textContent = language === "ar" ? "EN" : "ع";
  document.getElementById("languageToggle").setAttribute(
    "aria-label",
    language === "ar" ? "Switch to English" : "التبديل إلى العربية"
  );

  updateMilestone(document.querySelector(".timeline-item.active")?.dataset.index || "0");
  updateCompute(document.querySelector(".compute-tab.active")?.dataset.type || "cpu");
}

document.getElementById("languageToggle").addEventListener("click", () => {
  setLanguage(currentLanguage === "ar" ? "en" : "ar");
});

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeIcon.textContent = theme === "light" ? "☾" : "☼";
  themeToggle.setAttribute(
    "aria-label",
    theme === "light" ? "Switch to dark theme" : "Switch to light theme"
  );
  try {
    localStorage.setItem("moore-next-theme", theme);
  } catch (_) {
    // Theme still works for this session if storage is unavailable.
  }
}

try {
  setTheme(localStorage.getItem("moore-next-theme") || "dark");
} catch (_) {
  setTheme("dark");
}

themeToggle.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
});

const slider = document.getElementById("yearSlider");
const yearValue = document.getElementById("yearValue");
const doublingValue = document.getElementById("doublingValue");

slider.addEventListener("input", () => {
  const years = Number(slider.value) * 2;
  const factor = Math.pow(2, Number(slider.value));
  yearValue.textContent = String(1975 + years);
  doublingValue.textContent = `${factor.toLocaleString(currentLanguage === "ar" ? "ar" : "en")}×`;
});

const milestoneCopy = document.getElementById("milestoneCard");
function updateMilestone(index) {
  const item = translations[currentLanguage].milestones[Number(index)];
  const cards = document.querySelectorAll(".timeline-item");
  cards.forEach((card) => {
    const active = card.dataset.index === String(index);
    card.classList.toggle("active", active);
    card.setAttribute("aria-current", active ? "step" : "false");
  });

  document.querySelector(".milestone-number").innerHTML =
    `0${Number(index) + 1}<span>/04</span>`;
  document.getElementById("milestoneEyebrow").textContent = item.eyebrow;
  document.getElementById("milestoneTitle").textContent = item.title;
  document.getElementById("milestoneText").textContent = item.text;
  milestoneCopy.style.animation = "none";
  void milestoneCopy.offsetWidth;
  milestoneCopy.style.animation = "";
  document.getElementById("timelineProgress").style.width =
    `${(Number(index) / 3) * 100}%`;
}

document.querySelectorAll(".timeline-item").forEach((button) => {
  button.addEventListener("click", () => updateMilestone(button.dataset.index));
});

const computeVisual = document.getElementById("computeVisual");
function updateCompute(type) {
  const item = translations[currentLanguage].compute[type];
  document.querySelectorAll(".compute-tab").forEach((tab) => {
    const active = tab.dataset.type === type;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  document.getElementById("computeTag").textContent = item.tag;
  document.getElementById("computeTitle").textContent = type.toUpperCase();
  document.getElementById("computeDescription").textContent = item.description;
  document.getElementById("computeBest").textContent = item.best;
  document.querySelector(".diagram-caption").textContent = item.caption;
  computeVisual.className = `compute-visual ${type}`;
  computeVisual.querySelector(".diagram-center").textContent = type.toUpperCase();
}

document.querySelectorAll(".compute-tab").forEach((button) => {
  button.addEventListener("click", () => updateCompute(button.dataset.type));
});

const menuToggle = document.getElementById("menuToggle");
const desktopNav = document.querySelector(".desktop-nav");
menuToggle.addEventListener("click", () => {
  const open = desktopNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
desktopNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    desktopNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const progressBar = document.getElementById("progressBar");
function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
