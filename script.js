const translations = {
  zh: {
    navBrand: "李信昌",
    navAbout: "關於",
    navWork: "研究",
    navContact: "聯絡",
    heroEyebrow: "臺北醫學大學營養學院 | 師資陣容",
    heroName: "李信昌",
    heroTagline: "副教授，專注營養、食品與基因體研究。",
    heroDescription: "研究領域涵蓋基因體學、生物技術、食品分析、食品微生物、嬰幼兒營養，以及飲食與糖尿病。",
    heroCta: "聯絡我",
    heroSecondary: "查看研究",
    heroRole: "副教授 / 營養與食品研究",
    heroLocation: "Taipei, Taiwan",
    statProjects: "項研究專長",
    statYears: "聯絡分機",
    statTalks: "教師專頁",
    statCoffee: "資料年份",
    aboutEyebrow: "ABOUT",
    aboutTitle: "關於李信昌",
    aboutCard1Title: "職稱",
    aboutCard1Text: "臺北醫學大學營養學院師資陣容，職稱為副教授。",
    aboutCard2Title: "聯絡資訊",
    aboutCard2Text: "E-mail：sinchung@tmu.edu.tw；電話：02-27361661#6560。",
    aboutCard3Title: "研究焦點",
    aboutCard3Text: "從基因體學、生物技術到食品分析與食品微生物，連結營養與代謝健康議題。",
    workEyebrow: "RESEARCH",
    workTitle: "研究專長",
    work1Title: "基因體學與生物技術",
    work1Text: "以分子與生物技術觀點理解營養、食品與健康之間的關聯。",
    work2Title: "食品分析與食品微生物",
    work2Text: "聚焦食品成分、品質與微生物相關研究，支援食品安全與營養應用。",
    work3Title: "嬰幼兒營養與糖尿病",
    work3Text: "關注生命早期營養、飲食模式與糖尿病等代謝健康議題。",
    skillsEyebrow: "SIGNAL",
    skillsTitle: "專長頻譜",
    skill1: "基因體學",
    skill2: "生物技術",
    skill3: "食品分析",
    skill4: "食品微生物",
    contactEyebrow: "CONTACT",
    contactTitle: "聯絡李信昌副教授",
    contactText: "可透過 E-mail、電話分機或臺北醫學大學教師專頁取得更多資訊。",
    contactPhone: "02-27361661#6560",
    contactTeacherPage: "教師專頁",
    contactSourcePage: "北醫營養學院頁面",
    footerText: "© 2026 李信昌. Built with native HTML, CSS and JavaScript."
  },
  en: {
    navBrand: "Sing-Chung Li",
    navAbout: "About",
    navWork: "Research",
    navContact: "Contact",
    heroEyebrow: "College of Nutrition, Taipei Medical University | Faculty",
    heroName: "Sing-Chung Li",
    heroTagline: "Associate Professor focused on nutrition, food and genomics research.",
    heroDescription: "Research interests include genomics, biotechnology, food analysis, food microbiology, infant and young child nutrition, and diet and diabetes.",
    heroCta: "Contact",
    heroSecondary: "View Research",
    heroRole: "Associate Professor / Nutrition and Food Research",
    heroLocation: "Taipei, Taiwan",
    statProjects: "Research areas",
    statYears: "Extension",
    statTalks: "Faculty profile",
    statCoffee: "Data year",
    aboutEyebrow: "ABOUT",
    aboutTitle: "About Sing-Chung Li",
    aboutCard1Title: "Position",
    aboutCard1Text: "Faculty member of the College of Nutrition at Taipei Medical University, listed as Associate Professor.",
    aboutCard2Title: "Contact",
    aboutCard2Text: "E-mail: sinchung@tmu.edu.tw; phone: 02-27361661#6560.",
    aboutCard3Title: "Research Focus",
    aboutCard3Text: "Work spans genomics, biotechnology, food analysis, food microbiology, nutrition and metabolic health.",
    workEyebrow: "RESEARCH",
    workTitle: "Research Expertise",
    work1Title: "Genomics and Biotechnology",
    work1Text: "Studies nutrition, food and health through molecular and biotechnology perspectives.",
    work2Title: "Food Analysis and Microbiology",
    work2Text: "Focuses on food components, quality and microbial research for food safety and nutrition applications.",
    work3Title: "Infant Nutrition and Diabetes",
    work3Text: "Explores early-life nutrition, dietary patterns and metabolic health topics including diabetes.",
    skillsEyebrow: "SIGNAL",
    skillsTitle: "Research Spectrum",
    skill1: "Genomics",
    skill2: "Biotechnology",
    skill3: "Food Analysis",
    skill4: "Food Microbiology",
    contactEyebrow: "CONTACT",
    contactTitle: "Contact Associate Professor Sing-Chung Li",
    contactText: "Use e-mail, phone extension or the Taipei Medical University faculty profile for more information.",
    contactPhone: "02-27361661#6560",
    contactTeacherPage: "Faculty Profile",
    contactSourcePage: "TMU College of Nutrition Page",
    footerText: "© 2026 Sing-Chung Li. Built with native HTML, CSS and JavaScript."
  }
};

const state = {
  lang: localStorage.getItem("site-lang") || "zh",
  theme: localStorage.getItem("site-theme") || "dark",
  reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches
};

const langToggle = document.querySelector("#langToggle");
const langLabel = document.querySelector("#langLabel");
const themeToggle = document.querySelector("#themeToggle");
const cursorLight = document.querySelector(".cursor-light");

function applyLanguage(lang) {
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[lang][key] || element.textContent;
  });
  langLabel.textContent = lang === "zh" ? "EN" : "繁";
  localStorage.setItem("site-lang", lang);

  if (window.gsap && !state.reduceMotion) {
    gsap.fromTo(
      "[data-i18n]",
      { y: 10, filter: "blur(8px)" },
      { y: 0, filter: "blur(0px)", duration: 0.45, stagger: 0.008, ease: "power2.out" }
    );
  }
}

function applyTheme(theme) {
  document.body.classList.toggle("light-theme", theme === "light");
  themeToggle.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
  localStorage.setItem("site-theme", theme);
}

function initCounters() {
  document.querySelectorAll(".stat-number").forEach((number) => {
    const target = Number(number.dataset.count);
    const counter = { value: 0 };
    gsap.to(counter, {
      value: target,
      duration: 1.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: number,
        start: "top 86%",
        once: true
      },
      onUpdate: () => {
        number.textContent = Math.round(counter.value);
      }
    });
  });
}

function initAnimations() {
  if (!window.gsap || state.reduceMotion) {
    document.querySelectorAll(".reveal").forEach((element) => {
      element.style.opacity = 1;
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.fromTo(".site-header", { y: -80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" });
  gsap.fromTo(".hero-title .line", { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "expo.out" });
  gsap.to(".accent", { backgroundPosition: "230% 50%", duration: 5, repeat: -1, yoyo: true, ease: "sine.inOut" });
  gsap.to(".marquee-track", { xPercent: -50, duration: 18, repeat: -1, ease: "none" });
  gsap.to(".scan-line", { x: "240%", duration: 2.4, repeat: -1, repeatDelay: 1.6, ease: "power2.inOut" });
  gsap.to(".orbit-stack span", { y: -18, rotation: 8, duration: 1.8, stagger: 0.18, repeat: -1, yoyo: true, ease: "sine.inOut" });

  gsap.utils.toArray(".reveal").forEach((element, index) => {
    gsap.fromTo(
      element,
      { opacity: 0, y: 44, scale: 0.96, filter: "blur(16px)" },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.86,
        delay: index < 4 ? index * 0.08 : 0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true
        }
      }
    );
  });

  gsap.utils.toArray(".timeline-item").forEach((card, index) => {
    gsap.to(card, {
      y: index % 2 === 0 ? -34 : 34,
      scrollTrigger: {
        trigger: card,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2
      }
    });
  });

  gsap.utils.toArray(".skill-meter").forEach((meter) => {
    gsap.to(meter, {
      "--progress": 1,
      duration: 1.35,
      ease: "expo.out",
      scrollTrigger: {
        trigger: meter,
        start: "top 86%",
        once: true
      }
    });
    gsap.to(meter, {
      keyframes: [
        { boxShadow: "0 0 0 rgba(45, 212, 255, 0)" },
        { boxShadow: "0 0 34px rgba(45, 212, 255, 0.24)" },
        { boxShadow: "0 0 0 rgba(45, 212, 255, 0)" }
      ],
      scrollTrigger: {
        trigger: meter,
        start: "top 82%",
        once: true
      }
    });
  });

  initCounters();
}

function initPointerEffects() {
  if (state.reduceMotion) return;

  window.addEventListener("pointermove", (event) => {
    if (window.gsap) {
      gsap.to(cursorLight, { x: event.clientX, y: event.clientY, duration: 0.45, ease: "power2.out" });
    }
  });

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, { rotateY: x * 8, rotateX: y * -8, y: -4, duration: 0.35, ease: "power2.out" });
    });
    card.addEventListener("pointerleave", () => {
      gsap.to(card, { rotateY: 0, rotateX: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.5)" });
    });
  });

  document.querySelectorAll(".magnetic").forEach((item) => {
    item.addEventListener("pointermove", (event) => {
      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      gsap.to(item, { x: x * 0.18, y: y * 0.18, duration: 0.25, ease: "power2.out" });
    });
    item.addEventListener("pointerleave", () => {
      gsap.to(item, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.45)" });
    });
  });
}

langToggle.addEventListener("click", () => {
  state.lang = state.lang === "zh" ? "en" : "zh";
  applyLanguage(state.lang);
});

themeToggle.addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  applyTheme(state.theme);
});

window.addEventListener("load", () => {
  applyTheme(state.theme);
  applyLanguage(state.lang);
  initAnimations();
  initPointerEffects();
});
