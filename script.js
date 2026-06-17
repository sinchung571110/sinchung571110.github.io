const translations = {
  zh: {
    navBrand: "Alex Lin",
    navAbout: "關於",
    navWork: "事蹟",
    navContact: "聯絡",
    heroEyebrow: "電子名片 | 創作者與前端工程師",
    heroName: "Alex Lin",
    heroTagline: "把介面做得像光一樣直覺。",
    heroDescription: "我喜歡把設計、程式與敘事揉在一起，打造有速度、有溫度，也有一點驚喜的數位體驗。",
    heroCta: "聯絡我",
    heroSecondary: "查看事蹟",
    heroRole: "Front-End / Motion / Product",
    heroLocation: "Taipei, Taiwan",
    statProjects: "完成專案",
    statYears: "年跨域經驗",
    statTalks: "公開分享",
    statCoffee: "杯靈感咖啡",
    aboutEyebrow: "ABOUT",
    aboutTitle: "關於我",
    aboutCard1Title: "產品感",
    aboutCard1Text: "擅長把模糊需求整理成清楚流程，讓使用者第一次打開就知道下一步。",
    aboutCard2Title: "互動動畫",
    aboutCard2Text: "用動畫補足資訊層次，不只是漂亮，而是讓資料被理解得更快。",
    aboutCard3Title: "前端實作",
    aboutCard3Text: "熟悉原生 JavaScript、CSS 動效、API 串接與響應式版面設計。",
    workEyebrow: "MILESTONES",
    workTitle: "事蹟與代表作品",
    work1Title: "Nova Dashboard",
    work1Text: "設計並開發 SaaS 分析儀表板，將關鍵數據整理成即時動畫圖卡。",
    work2Title: "Motion Identity Lab",
    work2Text: "替新創品牌建立互動規範，讓網站、簡報與社群貼文有一致動態節奏。",
    work3Title: "City Light Map",
    work3Text: "以純前端技術製作城市探索頁，結合地圖、濾鏡與捲動式敘事。",
    skillsEyebrow: "SIGNAL",
    skillsTitle: "技能頻譜",
    contactEyebrow: "CONTACT",
    contactTitle: "讓我們把點子做成作品。",
    contactText: "目前開放接案、產品顧問與前端互動設計合作。寄信或從社群找到我都可以。",
    footerText: "© 2026 Alex Lin. Built with native HTML, CSS and JavaScript."
  },
  en: {
    navBrand: "Alex Lin",
    navAbout: "About",
    navWork: "Milestones",
    navContact: "Contact",
    heroEyebrow: "Digital Card | Creator and Front-End Engineer",
    heroName: "Alex Lin",
    heroTagline: "Interfaces that feel as clear as light.",
    heroDescription: "I blend design, code and storytelling to create digital experiences that feel fast, thoughtful and just surprising enough.",
    heroCta: "Contact Me",
    heroSecondary: "View Work",
    heroRole: "Front-End / Motion / Product",
    heroLocation: "Taipei, Taiwan",
    statProjects: "Projects shipped",
    statYears: "Years across fields",
    statTalks: "Public talks",
    statCoffee: "Cups of idea coffee",
    aboutEyebrow: "ABOUT",
    aboutTitle: "About Me",
    aboutCard1Title: "Product Sense",
    aboutCard1Text: "I turn fuzzy needs into clear flows so users understand the next step immediately.",
    aboutCard2Title: "Motion Design",
    aboutCard2Text: "I use motion to clarify information hierarchy, not just to make screens look lively.",
    aboutCard3Title: "Front-End Craft",
    aboutCard3Text: "Native JavaScript, CSS animation, API integration and responsive interface design.",
    workEyebrow: "MILESTONES",
    workTitle: "Milestones and Selected Work",
    work1Title: "Nova Dashboard",
    work1Text: "Designed and built a SaaS analytics dashboard with animated live data cards.",
    work2Title: "Motion Identity Lab",
    work2Text: "Created interaction guidelines for a startup brand across web, decks and social content.",
    work3Title: "City Light Map",
    work3Text: "Built a front-end city exploration page with maps, filters and scroll-based storytelling.",
    skillsEyebrow: "SIGNAL",
    skillsTitle: "Skill Spectrum",
    contactEyebrow: "CONTACT",
    contactTitle: "Let’s turn ideas into something people can use.",
    contactText: "Available for freelance projects, product consulting and front-end interaction design collaborations.",
    footerText: "© 2026 Alex Lin. Built with native HTML, CSS and JavaScript."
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
