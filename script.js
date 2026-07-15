const translations = {
  ru: {
    "nav.about": "ОБО МНЕ",
    "nav.stack": "СТЕК",
    "nav.process": "ПОДХОД",
    "nav.contact": "КОНТАКТ",
    "hero.eyebrow": "СИСТЕМЫ В СЕТИ // ГОТОВ К СЛОЖНОМУ",
    "hero.intro":
      "Разбираю сложные системы до байта. Пишу быстрый нативный код и превращаю неизвестное в то, чем можно управлять.",
    "hero.explore": "ИССЛЕДОВАТЬ",
    "hero.scroll": "СКРОЛЛ",
    "hero.status": "НА СВЯЗИ",
    "about.label": "ОБО МНЕ",
    "about.heading1": "Я НЕ ПРОСТО ПИШУ КОД.",
    "about.heading2": "Я ВЫЯСНЯЮ, КАК ОН РАБОТАЕТ.",
    "about.text1":
      "Я — Xartwellix. Разработчик, которому тесно на поверхности. Моя территория — нативные приложения, устройство памяти, машинный код и логика, спрятанная внутри бинарников.",
    "about.text2":
      "Люблю задачи без готовой инструкции: исследовать, восстановить картину, найти слабое место и собрать решение, которое работает точно и быстро.",
    "about.p1title": "КОНТРОЛЬ",
    "about.p1text": "Понимать каждый слой системы, а не надеяться на магию.",
    "about.p2title": "ТОЧНОСТЬ",
    "about.p2text": "Данные и поведение важнее догадок и красивых теорий.",
    "about.p3title": "СКОРОСТЬ",
    "about.p3text": "Производительность — свойство архитектуры, а не финальный патч.",
    "stack.label": "ТЕХНИЧЕСКИЙ АРСЕНАЛ",
    "stack.heading1": "ИНСТРУМЕНТЫ ВЫБИРАЮТСЯ",
    "stack.heading2": "ПОД ЗАДАЧУ.",
    "stack.intro":
      "Основа — C++. Остальное подключается там, где делает решение яснее, быстрее и надёжнее.",
    "stack.tools": "ИНСТРУМЕНТЫ",
    "process.label": "ПРОТОКОЛ РАБОТЫ",
    "process.heading1": "СЛОЖНОСТЬ —",
    "process.heading2": "ЭТО ПРОСТО СЛОИ.",
    "process.intro":
      "Любую непрозрачную систему можно понять, если последовательно убрать шум и проверить каждую гипотезу.",
    "process.s1title": "ДЕКОНСТРУКЦИЯ",
    "process.s1text": "Размечаю границы системы, зависимости и наблюдаемое поведение.",
    "process.s2title": "ТРАССИРОВКА",
    "process.s2text":
      "Слежу за потоком данных и управления до точки, где всё становится ясно.",
    "process.s3title": "РЕКОНСТРУКЦИЯ",
    "process.s3text": "Собираю чистую модель и превращаю выводы в работающий код.",
    "process.s4title": "ОПТИМИЗАЦИЯ",
    "process.s4text": "Профилирую, убираю лишнее и проверяю результат под нагрузкой.",
    "contact.label": "УСТАНОВИТЬ СОЕДИНЕНИЕ",
    "contact.eyebrow": "ЕСТЬ ЗАДАЧА, КОТОРАЯ НЕ ДАЁТ ПОКОЯ?",
    "contact.heading1": "ДАВАЙ РАЗБЕРЁМ",
    "contact.heading2": "ЕЁ ПО БАЙТАМ.",
    "contact.text":
      "Нативная разработка, исследование бинарников или инструмент, которого ещё нет. Начнём с сути.",
    "contact.github": "ОТКРЫТЬ GITHUB",
    "contact.copy": "КОПИРОВАТЬ НИК",
    "contact.copied": "НИК СКОПИРОВАН",
  },
  en: {
    "nav.about": "ABOUT",
    "nav.stack": "STACK",
    "nav.process": "PROCESS",
    "nav.contact": "CONTACT",
    "hero.eyebrow": "SYSTEMS ONLINE // READY FOR COMPLEXITY",
    "hero.intro":
      "I take complex systems apart down to the byte. I write fast native code and turn the unknown into something I can control.",
    "hero.explore": "EXPLORE",
    "hero.scroll": "SCROLL",
    "hero.status": "ONLINE",
    "about.label": "ABOUT ME",
    "about.heading1": "I DON'T JUST WRITE CODE.",
    "about.heading2": "I FIND OUT HOW IT WORKS.",
    "about.text1":
      "I'm Xartwellix, a developer who refuses to stop at the surface. My territory is native software, memory internals, machine code and the logic hidden inside binaries.",
    "about.text2":
      "I like problems without a manual: investigate, reconstruct the picture, find the weak point and build a solution that runs with precision and speed.",
    "about.p1title": "CONTROL",
    "about.p1text": "Understand every layer of the system instead of trusting magic.",
    "about.p2title": "PRECISION",
    "about.p2text": "Data and observable behavior beat guesses and elegant theories.",
    "about.p3title": "SPEED",
    "about.p3text": "Performance is an architectural property, not a final patch.",
    "stack.label": "TECHNICAL ARSENAL",
    "stack.heading1": "TOOLS ARE CHOSEN",
    "stack.heading2": "FOR THE PROBLEM.",
    "stack.intro":
      "C++ is the foundation. Everything else joins when it makes the solution clearer, faster and more reliable.",
    "stack.tools": "TOOLBELT",
    "process.label": "WORK PROTOCOL",
    "process.heading1": "COMPLEXITY IS",
    "process.heading2": "JUST LAYERS.",
    "process.intro":
      "Any opaque system can be understood by removing the noise and testing every hypothesis in sequence.",
    "process.s1title": "DECONSTRUCT",
    "process.s1text": "Map the system boundaries, dependencies and observable behavior.",
    "process.s2title": "TRACE",
    "process.s2text": "Follow data and control flow until the hidden logic becomes clear.",
    "process.s3title": "REBUILD",
    "process.s3text": "Create a clean model and turn the findings into working code.",
    "process.s4title": "OPTIMIZE",
    "process.s4text": "Profile, remove waste and validate the result under load.",
    "contact.label": "ESTABLISH CONNECTION",
    "contact.eyebrow": "HAVE A PROBLEM THAT WON'T LET GO?",
    "contact.heading1": "LET'S BREAK IT",
    "contact.heading2": "DOWN TO BYTES.",
    "contact.text":
      "Native development, binary research or a tool that doesn't exist yet. Let's start with the core.",
    "contact.github": "OPEN GITHUB",
    "contact.copy": "COPY HANDLE",
    "contact.copied": "HANDLE COPIED",
  },
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;
const body = document.body;
const header = document.querySelector(".site-header");
const progress = document.querySelector(".scroll-progress");
const bootScreen = document.querySelector(".boot-screen");
const langSwitch = document.querySelector(".lang-switch");
const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.querySelector(".mobile-menu");
let currentLanguage = localStorage.getItem("xart-language") || "ru";
const previewMode = new URLSearchParams(window.location.search).has("preview");

if (previewMode) bootScreen.style.display = "none";

function setLanguage(language) {
  currentLanguage = translations[language] ? language : "ru";
  root.lang = currentLanguage;
  localStorage.setItem("xart-language", currentLanguage);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = translations[currentLanguage][element.dataset.i18n];
    if (value) element.textContent = value;
  });

  const languageLabels = langSwitch.querySelectorAll("span:not(.lang-switch__divider)");
  languageLabels.forEach((label) => {
    label.classList.toggle("lang-switch__active", label.textContent.toLowerCase() === currentLanguage);
  });
}

setLanguage(currentLanguage);

langSwitch.addEventListener("click", () => {
  setLanguage(currentLanguage === "ru" ? "en" : "ru");
});

window.addEventListener("load", () => {
  window.setTimeout(() => bootScreen.classList.add("is-hidden"), reducedMotion ? 0 : 1050);
});

window.setTimeout(() => bootScreen.classList.add("is-hidden"), reducedMotion ? 0 : 2200);
document.querySelector("#year").textContent = new Date().getFullYear();

function updateScrollState() {
  const top = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  header.classList.toggle("is-scrolled", top > 24);
  progress.style.width = `${scrollable > 0 ? (top / scrollable) * 100 : 0}%`;
}

updateScrollState();
window.addEventListener("scroll", updateScrollState, { passive: true });

function setMenu(open) {
  body.classList.toggle("menu-open", open);
  mobileMenu.classList.toggle("is-open", open);
  mobileMenu.setAttribute("aria-hidden", String(!open));
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute(
    "aria-label",
    open
      ? currentLanguage === "ru"
        ? "Закрыть меню"
        : "Close menu"
      : currentLanguage === "ru"
        ? "Открыть меню"
        : "Open menu",
  );
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -45px" },
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  if (element.closest(".hero")) {
    element.style.transitionDelay = `${Math.min(index * 65, 380)}ms`;
  }
  revealObserver.observe(element);
});

const pageSections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".desktop-nav a")];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-35% 0px -55%", threshold: 0 },
);

pageSections.forEach((section) => sectionObserver.observe(section));

const processSteps = document.querySelectorAll(".process-step");
processSteps.forEach((step) => {
  step.addEventListener("mouseenter", () => {
    processSteps.forEach((item) => item.classList.remove("is-active"));
    step.classList.add("is-active");
  });
  step.addEventListener("focusin", () => {
    processSteps.forEach((item) => item.classList.remove("is-active"));
    step.classList.add("is-active");
  });
});

const copyButton = document.querySelector(".copy-handle");
copyButton.addEventListener("click", async () => {
  const value = copyButton.dataset.copy;
  const hint = copyButton.querySelector(".copy-handle__hint");

  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const helper = document.createElement("textarea");
    helper.value = value;
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    helper.remove();
  }

  hint.textContent = translations[currentLanguage]["contact.copied"];
  window.setTimeout(() => {
    hint.textContent = translations[currentLanguage]["contact.copy"];
  }, 1800);
});

const typedCommand = document.querySelector(".typed-command");
const commands = [
  "analyze --target unknown.bin",
  "trace --entry 0x00401000",
  "rebuild --clean --fast",
];

if (!reducedMotion) {
  let commandIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  const typeCommand = () => {
    const command = commands[commandIndex];
    typedCommand.textContent = command.slice(0, characterIndex);

    if (!deleting && characterIndex < command.length) {
      characterIndex += 1;
      window.setTimeout(typeCommand, 45 + Math.random() * 45);
      return;
    }

    if (!deleting) {
      deleting = true;
      window.setTimeout(typeCommand, 1600);
      return;
    }

    if (characterIndex > 0) {
      characterIndex -= 1;
      window.setTimeout(typeCommand, 20);
      return;
    }

    deleting = false;
    commandIndex = (commandIndex + 1) % commands.length;
    window.setTimeout(typeCommand, 300);
  };

  typeCommand();
} else {
  typedCommand.textContent = commands[0];
}

const heroTitle = document.querySelector(".hero__title");
if (!reducedMotion) {
  const glitch = () => {
    heroTitle.classList.add("is-glitching");
    window.setTimeout(() => heroTitle.classList.remove("is-glitching"), 140);
    window.setTimeout(glitch, 3400 + Math.random() * 5000);
  };
  window.setTimeout(glitch, 2500);
}

const codeCard = document.querySelector(".code-card");
const heroVisual = document.querySelector(".hero__visual");
if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  heroVisual.addEventListener("pointermove", (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    codeCard.style.transform = `rotateY(${x * 8 - 4}deg) rotateX(${-y * 7 + 2}deg) translate3d(${x * 7}px, ${y * 7}px, 0)`;
  });

  heroVisual.addEventListener("pointerleave", () => {
    codeCard.style.transform = "";
  });
}

if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  let pointerX = -100;
  let pointerY = -100;
  let ringX = -100;
  let ringY = -100;

  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    dot.style.left = `${pointerX}px`;
    dot.style.top = `${pointerY}px`;
    body.classList.add("cursor-ready");
  });

  document.querySelectorAll("a, button, .process-step, .tech-card").forEach((element) => {
    element.addEventListener("pointerenter", () => body.classList.add("cursor-hover"));
    element.addEventListener("pointerleave", () => body.classList.remove("cursor-hover"));
  });

  const animateCursor = () => {
    ringX += (pointerX - ringX) * 0.14;
    ringY += (pointerY - ringY) * 0.14;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    window.requestAnimationFrame(animateCursor);
  };
  animateCursor();

  document.querySelectorAll(".magnetic").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const bounds = element.getBoundingClientRect();
      const x = event.clientX - bounds.left - bounds.width / 2;
      const y = event.clientY - bounds.top - bounds.height / 2;
      element.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
    });
    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });
}

const canvas = document.querySelector("#signal-field");
const context = canvas.getContext("2d");
let canvasWidth = 0;
let canvasHeight = 0;
let particles = [];
let pointer = { x: -1000, y: -1000 };
let animationFrame;

function resetCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const bounds = canvas.getBoundingClientRect();
  canvasWidth = bounds.width;
  canvasHeight = bounds.height;
  canvas.width = Math.round(canvasWidth * ratio);
  canvas.height = Math.round(canvasHeight * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  const particleCount = Math.min(95, Math.max(38, Math.round(canvasWidth / 19)));
  particles = Array.from({ length: particleCount }, () => ({
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight,
    vx: (Math.random() - 0.5) * 0.18,
    vy: (Math.random() - 0.5) * 0.18,
    radius: Math.random() * 1.1 + 0.35,
  }));
}

function drawSignalField() {
  context.clearRect(0, 0, canvasWidth, canvasHeight);

  particles.forEach((particle, index) => {
    if (!reducedMotion) {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < -10) particle.x = canvasWidth + 10;
      if (particle.x > canvasWidth + 10) particle.x = -10;
      if (particle.y < -10) particle.y = canvasHeight + 10;
      if (particle.y > canvasHeight + 10) particle.y = -10;
    }

    const pointerDistance = Math.hypot(pointer.x - particle.x, pointer.y - particle.y);
    if (!reducedMotion && pointerDistance < 150 && pointerDistance > 0) {
      particle.x -= ((pointer.x - particle.x) / pointerDistance) * 0.12;
      particle.y -= ((pointer.y - particle.y) / pointerDistance) * 0.12;
    }

    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fillStyle = index % 13 === 0 ? "rgba(199, 255, 57, 0.65)" : "rgba(220, 225, 220, 0.22)";
    context.fill();

    for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
      const other = particles[otherIndex];
      const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
      if (distance > 115) continue;

      context.beginPath();
      context.moveTo(particle.x, particle.y);
      context.lineTo(other.x, other.y);
      context.strokeStyle = `rgba(199, 255, 57, ${(1 - distance / 115) * 0.09})`;
      context.lineWidth = 0.5;
      context.stroke();
    }
  });

  if (!reducedMotion) animationFrame = window.requestAnimationFrame(drawSignalField);
}

canvas.addEventListener("pointermove", (event) => {
  const bounds = canvas.getBoundingClientRect();
  pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
});

canvas.addEventListener("pointerleave", () => {
  pointer = { x: -1000, y: -1000 };
});

let resizeTimeout;
window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimeout);
  resizeTimeout = window.setTimeout(() => {
    window.cancelAnimationFrame(animationFrame);
    resetCanvas();
    drawSignalField();
  }, 120);
});

resetCanvas();
drawSignalField();
