const PLACEHOLDER_PALETTE = ["#2E5EFF", "#12266B", "#FF5A36", "#14161A", "#6F6B62"];

function placeholderImage(label, index){
  const color = PLACEHOLDER_PALETTE[index % PLACEHOLDER_PALETTE.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
    <rect width="640" height="400" fill="#EFEEE7"/>
    <g stroke="${color}" stroke-opacity="0.18">
      ${Array.from({length: 9}).map((_,i)=>`<line x1="${i*80}" y1="0" x2="${i*80}" y2="400"/>`).join("")}
      ${Array.from({length: 6}).map((_,i)=>`<line x1="0" y1="${i*80}" x2="640" y2="${i*80}"/>`).join("")}
    </g>
    <rect x="24" y="24" width="10" height="10" fill="${color}" transform="rotate(45 29 29)"/>
    <text x="32" y="370" font-family="IBM Plex Mono, monospace" font-size="16" fill="${color}">${label}</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}


const SLIDER_PHOTOS = [
  "img/fgdfgf.jpg",
  "img/gfgfgf.jpg",
  "img/fddfgdghbhgn4.jpg",
];

const SKILLS = [
  { name: "HTML",      level: 5, icon: "img/Html.svg", desc: "Семантическая, доступная разметка — основа любой вёрстки." },
  { name: "CSS",       level: 5, icon: "img/CSS.svg", desc: "Адаптив, флексы и грид, анимации, чистая архитектура стилей." },
  { name: "JavaScript",level: 4, icon: "img/Javascript.svg", desc: "Интерактив, работа с DOM, простые интеграции без фреймворков." },
  { name: "Figma",     level: 4, icon: "img/Figma.svg", desc: "Прототипы и макеты — от вайрфрейма до готового к вёрстке дизайна." },
  { name: "SQL",       level: 3, icon: "img/SQL.svg", desc: "Базовые запросы, проектирование простых схем данных." },
  { name: "PHP",       level: 2, icon: "img/PHP.svg", desc: "Основы серверной логики, работа с формами и базой данных." },
   { name:"React.JS",  level: 1, icon: "img/Group 10.svg", desc: "Изучаю экосистему React, хуки и компонентный подход для создания интерактивных интерфейсов." }, 
    { name:"Laravel",  level: 2, icon: "img/skill-icons_laravel-dark.svg", desc: "Осваиваю Laravel для разработки бэкенда, создания REST API и архитектуры веб-приложений." },
];

const AI_TOOLS = [
  { name: "Claude",  role: "поиск и разбор ошибок", desc: "Прошу проверить код, объяснить причину бага и предложить исправление — решение всегда принимаю сам.", avatar: "img/Claude.svg" },
  { name: "Gemini",  role: "идеи для макетов",      desc: "Использую для быстрого брейншторма композиций и вариантов дизайна перед тем, как сесть в Figma.",  avatar: "img/Gemini.svg" },
  { name: "ChatGPT", role: "структура и тексты",    desc: "Помогает собрать структуру страницы и черновики текстов, которые я потом переписываю под себя.",  avatar: "img/Chatgpt.svg" },
  { name: "Copilot", role: "автодополнение кода",   desc: "Ускоряет рутинные куски вёрстки и разметки, пока я слежу за качеством и архитектурой.",  avatar: "img/Copilot.svg" },
];


const PROJECTS = [
  { title: "Проект 1 — CodXx NFT", desc: "Сайт NFT-проекта: макет в Figma и вёрстка на HTML, CSS и JavaScript.", tags: ["HTML","CSS","JS", "Figma"], link: "https://codxx.vercel.app/", image: "img/codxx.jpg" },
  { title: "Проект 2 — ArtVision", desc: "Сайт ArtVision: макет в Figma и вёрстка на HTML, CSS и JavaScript.", tags: ["HTML","CSS","JS", "Figma"], link: "https://artvision-sooty.vercel.app/", image: "img/artvision.jpg" },
  { title: "Проект 3 — Providng", desc: "Учебный проект: вёрстка на HTML, CSS и JavaScript.", tags: ["HTML","CSS","JS"], link: "https://providng-main.vercel.app/", image: "img/Providing.jpg" },
  { title: "Проект 4 — Innoma", desc: "Учебный проект: вёрстка на HTML, CSS и JavaScript.", tags: ["HTML","CSS","JS"], link: "https://innomma.vercel.app/", image: "img/innoma.jpg" },
  { title: "Проект 5 — GrandPalace", desc: "Сайт отеля: вёрстка на HTML, CSS и JavaScript.", tags: ["HTML","CSS","JS"], link: "https://hotel-kappa-ten-40.vercel.app/", image: "img/hotel.jpg" },
  { title: "Проект 6 — DiveSea", desc: "Макет в Figma и вёрстка на HTML, CSS и JavaScript.", tags: ["HTML","CSS","JS", "Figma"], link: "https://divesea-2.vercel.app/", image: "img/Divsea.jpg" },
  { title: "Проект 7 — Kinokaif - Концепт Онлайн-Кинотеатра", desc: "Концепт онлайн-кинотеатра: вёрстка на HTML, CSS и JavaScript.", tags: ["HTML","CSS","JS"], link: "https://kinokaif.vercel.app/", image: "img/Kinokaif.jpg" },
  { title: "Проект 8 — NFT ( Совместный проект с куратором в колледже ) ", desc: "Совместная работа с куратором в колледже: макет в Figma и вёрстка на HTML, CSS и JavaScript.", tags: ["HTML","CSS","JS", "Figma"], link: "https://nft-bay-eight.vercel.app/", image: "img/NFT.jpg" },
  { title: "Проект 9 — Digital", desc: "Учебный проект: вёрстка на HTML, CSS и JavaScript.", tags: ["HTML","CSS","JS"], link: "https://digital-ecru-xi.vercel.app/", image: "img/digital.jpg" },
];


const FIGMA_WORKS = [
  { title: "Макет 1 — TechNova учебный концепт проект платформы для изучения Программированию и Дизайна", link: "https://www.figma.com/design/MToqJ1oMr9meWJsQ6x5z5k/Technova?node-id=0-1&p=f&t=pwT6R2FNUARKPSi5-0", image: "img/TecHnova.jpg" },
  { title: "Макет 2 — Концепт Бутиковго агенства в мессенджере MAX ",link: "https://www.figma.com/design/8KNX7aCm9o80xV9lRe2kf8/Dinero-Agency?t=ykyafmMx4keFVhsC-0", image: "img/Max.jpg" },
  { title: "Макет 3 — MangaMiku", link: "https://www.figma.com/design/nrP1M92Z9lWeSbNFXWJ9mv/MangaMiku?t=ykyafmMx4keFVhsC-0", image: "img/Mnagamiku.jpg" },
];


document.addEventListener("error", (e) => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement) || img.dataset.fallback) return;
  img.dataset.fallback = "1";
  img.src = placeholderImage((img.alt || "image").slice(0, 28), 1);
}, true);

function renderSkills(){
  const grid = document.getElementById("skillsGrid");
  grid.innerHTML = SKILLS.map(s => {
    const iconHtml = s.icon
      ? `<div class="skill-icon"><img src="${s.icon}" alt="${s.name}"></div>`
      : `<div class="skill-icon" style="font-family:var(--font-display);font-weight:700;color:var(--accent-ink);">${s.name[0]}</div>`;
    return `<div class="skill-card">
      <div class="skill-card-top">
        ${iconHtml}
        <span class="skill-name">${s.name}</span>
        <span class="skill-level" aria-label="уровень ${s.level} из 5">
          ${Array.from({length:5}).map((_,i)=>`<span class="${i < s.level ? 'filled' : ''}" style="--d:${i}"></span>`).join("")}
        </span>
      </div>
      <p class="skill-desc">${s.desc}</p>
    </div>`;
  }).join("");
}

function renderAiTools(){
  const grid = document.getElementById("aiGrid");
  grid.innerHTML = AI_TOOLS.map(t => {
    const avatarHtml = t.avatar
      ? `<span class="ai-avatar"><img src="${t.avatar}" alt="${t.name}"></span>`
      : `<span class="ai-avatar" style="background:${t.color}">${t.name[0]}</span>`;
    return `<div class="ai-card">
      <div class="ai-card-head">
        ${avatarHtml}
        <div>
          <p class="ai-name">${t.name}</p>
          <p class="ai-role">${t.role}</p>
        </div>
      </div>
      <p class="ai-desc">${t.desc}</p>
    </div>`;
  }).join("");
}

const PROJECTS_VISIBLE = 3;
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const CAN_HOVER = window.matchMedia("(hover: hover)").matches;

function ruPlural(n, forms){
  const a = Math.abs(n) % 100, b = a % 10;
  if (a > 10 && a < 20) return forms[2];
  if (b > 1 && b < 5) return forms[1];
  if (b === 1) return forms[0];
  return forms[2];
}

function projectCardHtml(p, i){
  const img = p.image || placeholderImage(`proj_${String(i+1).padStart(2,"0")}`, i);
  return `<article class="project-card">
      <button class="project-media" data-link="${p.link}" aria-label="Открыть проект: ${p.title}">
        <img src="${img}" alt="Превью проекта: ${p.title}" loading="lazy">
        <span class="project-media-overlay"><span>Открыть сайт ↗</span></span>
      </button>
      <div class="project-body">
        <p class="project-title">${p.title}</p>
        <p class="project-desc">${p.desc}</p>
        <div class="project-tags">${p.tags.map(t=>`<span>${t}</span>`).join("")}</div>
      </div>
    </article>`;
}

function renderProjects(){
  const grid = document.getElementById("projectsGrid");
  const gridMore = document.getElementById("projectsGridMore");
  const first = PROJECTS.slice(0, PROJECTS_VISIBLE);
  const rest = PROJECTS.slice(PROJECTS_VISIBLE);

  grid.innerHTML = first.map((p, i) => projectCardHtml(p, i)).join("");
  gridMore.innerHTML = rest.map((p, i) => projectCardHtml(p, i + PROJECTS_VISIBLE)).join("");
  gridMore.querySelectorAll(".project-card").forEach((card, i) => card.style.setProperty("--i", i));

  [grid, gridMore].forEach(g => {
    g.addEventListener("click", (e) => {
      const btn = e.target.closest(".project-media");
      if (btn) goToProject(btn.dataset.link);
    });
    g.addEventListener("pointermove", (e) => {
      const media = e.target.closest(".project-media");
      if (!media) return;
      const r = media.getBoundingClientRect();
      media.style.setProperty("--mx", `${e.clientX - r.left}px`);
      media.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  initProjectsToggle(rest);
}

function initProjectsToggle(rest){
  const cta = document.getElementById("projectsCta");
  const btn = document.getElementById("projectsToggle");
  const more = document.getElementById("projectsMore");
  const label = document.getElementById("moreLabel");
  const thumbs = document.getElementById("moreThumbs");
  if (!rest.length){ cta.hidden = true; more.hidden = true; return; }

  const word = ruPlural(rest.length, ["проект", "проекта", "проектов"]);
  const closedText = `Показать ещё ${rest.length} ${word}`;
  label.textContent = closedText;
  thumbs.innerHTML = rest.slice(0, 3).map((p, i) =>
    `<img src="${p.image || placeholderImage("p", i)}" alt="">`
  ).join("");

  function swapLabel(text){
    label.textContent = text;
    if (!REDUCED) label.animate(
      [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
      { duration: 320, easing: "cubic-bezier(.22,.7,.24,1)" }
    );
  }

  btn.addEventListener("click", () => {
    const open = !more.classList.contains("open");
    more.classList.toggle("open", open);
    btn.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
    more.inert = !open;
    swapLabel(open ? "Скрыть дополнительные проекты" : closedText);
    if (open){
      window.setTimeout(() => more.classList.add("settled"), 850);
    } else {
      more.classList.remove("settled");
      btn.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" });
    }
  });
}

function renderFigma(){
  const grid = document.getElementById("figmaGrid");
  grid.innerHTML = FIGMA_WORKS.map((f, i) => {
    const img = f.image || placeholderImage(`figma_${String(i+1).padStart(2,"0")}`, i + 2);
    return `<a class="figma-card" href="${f.link}" target="_blank" rel="noopener">
      <div class="figma-media"><img src="${img}" alt="Превью макета: ${f.title}" loading="lazy"></div>
      <div class="figma-body">
        <div>
          <p class="figma-title">${f.title}</p>
          ${f.sub ? `<p class="figma-sub">${f.sub}</p>` : ""}
        </div>
        <span class="figma-arrow">↗</span>
      </div>
    </a>`;
  }).join("");
}



function initPhotoSlider(){
  const slider = document.getElementById("photoSlider");
  const deck = document.getElementById("sliderTrack");
  const prevBtn = document.getElementById("sliderPrev");
  const nextBtn = document.getElementById("sliderNext");
  const count = document.getElementById("deckCount");
  const bar = document.getElementById("deckBar");

  const photos = SLIDER_PHOTOS.length
    ? SLIDER_PHOTOS.map((src, i) => src || placeholderImage(`photo_${i+1}`, i + 10))
    : [placeholderImage("photo_1", 10), placeholderImage("photo_2", 11), placeholderImage("photo_3", 12)];
  const n = photos.length;
  const pad = (x) => String(x).padStart(2, "0");

  deck.innerHTML = photos.map((src, i) =>
    `<figure class="deck-card"><span class="deck-photo"><img src="${src}" alt="Фото ${i+1}" draggable="false"></span></figure>`
  ).join("");
  const cards = [...deck.children];

  let current = 0;
  let busy = false;

  function restartBar(){
    bar.classList.remove("run");
    void bar.offsetWidth;
    if (!REDUCED && n > 1) bar.classList.add("run");
  }

  function layout(){
    cards.forEach((c, i) => {
      const p = (i - current + n) % n;
      c.style.setProperty("--p", p);
      c.style.zIndex = n - p;
      c.classList.toggle("is-front", p === 0);
      c.classList.toggle("is-hidden", p > 2);
      c.setAttribute("aria-hidden", p === 0 ? "false" : "true");
    });
    count.textContent = `${pad(current + 1)} / ${pad(n)}`;
    restartBar();
  }

  function next(fx = "-125%", fr = "-14deg"){
    if (busy || n < 2) return;
    busy = true;
    const c = cards[current];
    c.style.setProperty("--fx", fx);
    c.style.setProperty("--fr", fr);
    c.classList.add("fly");
    bar.classList.remove("run");
    window.setTimeout(() => {
      c.style.transition = "none";
      c.style.opacity = "0";
      current = (current + 1) % n;
      layout();
      c.classList.remove("fly");
      void c.offsetWidth;
      c.style.transition = "";
      c.style.opacity = "";
      busy = false;
    }, 480);
  }

  function prev(){
    if (busy || n < 2) return;
    busy = true;
    const idx = (current - 1 + n) % n;
    const c = cards[idx];
    c.style.transition = "none";
    c.style.setProperty("--fx", "125%");
    c.style.setProperty("--fr", "14deg");
    c.classList.add("fly");
    void c.offsetWidth;
    c.style.transition = "";
    current = idx;
    layout();
    c.classList.remove("fly");
    window.setTimeout(() => { busy = false; }, 520);
  }

  nextBtn.addEventListener("click", () => next());
  prevBtn.addEventListener("click", prev);
  bar.addEventListener("animationend", () => next());

  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  });


  let startX = null, dx = 0;
  deck.addEventListener("pointerdown", (e) => {
    const front = cards[current];
    if (busy || !front.contains(e.target)) return;
    startX = e.clientX; dx = 0;
    front.classList.add("dragging");
    slider.classList.add("is-dragging");
    deck.setPointerCapture(e.pointerId);
  });
  deck.addEventListener("pointermove", (e) => {
    if (startX !== null){
      dx = e.clientX - startX;
      cards[current].style.transform = `translate3d(${dx}px, 0, 0) rotate(${dx / 18}deg)`;
      return;
    }

    if (REDUCED || !CAN_HOVER) return;
    const r = deck.getBoundingClientRect();
    deck.style.setProperty("--tx", `${(((e.clientX - r.left) / r.width - .5) * -14).toFixed(1)}px`);
    deck.style.setProperty("--ty", `${(((e.clientY - r.top) / r.height - .5) * -10).toFixed(1)}px`);
  });
  function endDrag(){
    if (startX === null) return;
    const front = cards[current];
    const moved = dx;
    startX = null; dx = 0;
    front.classList.remove("dragging");
    front.style.transform = "";
    slider.classList.remove("is-dragging");
    if (Math.abs(moved) > 70) next(moved < 0 ? "-125%" : "125%", moved < 0 ? "-14deg" : "14deg");
    else if (Math.abs(moved) < 5) next();  
  }
  deck.addEventListener("pointerup", endDrag);
  deck.addEventListener("pointercancel", endDrag);
  deck.addEventListener("pointerleave", () => {
    deck.style.setProperty("--tx", "0px");
    deck.style.setProperty("--ty", "0px");
  });

  document.addEventListener("visibilitychange", () => {
    slider.classList.toggle("is-paused", document.hidden);
  });

  layout();
}


function initScrollReveal(){
  const els = document.querySelectorAll(".reveal, .reveal-stagger");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("revealed"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add("revealed");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

  els.forEach(el => io.observe(el));
}


function goToProject(url){
  if (!url || url === "#") {
    console.warn("Ссылка на проект пока не указана в PROJECTS в script.js");
    return;
  }
  const overlay = document.getElementById("transitionOverlay");
  window.open(url, "_blank", "noopener");
  overlay.classList.add("active");
  window.setTimeout(() => overlay.classList.remove("active"), 480);
}


function initNav(){
  const burger = document.getElementById("burgerBtn");
  const nav = document.getElementById("nav");
  burger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });
}


function initScrollSpy(){
  const links = [...document.querySelectorAll("#nav a")];
  const map = new Map(links.map(a => [a.getAttribute("href").slice(1), a]));
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => a.classList.remove("active"));
      const link = map.get(entry.target.id);
      if (link) link.classList.add("active");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

function initContactForm(){
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cf-name").value.trim();
    const email = document.getElementById("cf-email").value.trim();
    const message = document.getElementById("cf-message").value.trim();
    if (!name || !email || !message){
      note.textContent = "Заполни, пожалуйста, все поля.";
      return;
    }
    const subject = encodeURIComponent(`Сообщение с портфолио от ${name}`);
    const body = encodeURIComponent(`${message}\n\nОтветить на: ${email}`);
    window.location.href = `mailto:danil_dmitriyev_2020@mail.ru?subject=${subject}&body=${body}`;
    note.textContent = "Открываю почтовый клиент…";
    form.reset();
  });
}

function setStagger(){
  document.querySelectorAll(".reveal-stagger").forEach(group => {
    [...group.children].forEach((el, i) => el.style.setProperty("--i", i));
  });
}

function initScrollProgress(){
  const bar = document.getElementById("scrollProgress");
  const header = document.querySelector(".site-header");
  let ticking = false;
  function update(){
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    bar.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
    header.classList.toggle("scrolled", window.scrollY > 8);
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking){ ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

function initCursorGrid(){
  if (REDUCED || !CAN_HOVER) return;
  const root = document.documentElement;
  let raf = null, x = 0, y = 0;
  window.addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    if (raf) return;
    raf = requestAnimationFrame(() => {
      root.style.setProperty("--mx", `${x}px`);
      root.style.setProperty("--my", `${y}px`);
      raf = null;
    });
  }, { passive: true });
}

function initMagnetic(){
  if (REDUCED || !CAN_HOVER) return;
  document.querySelectorAll(".magnetic").forEach(el => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--bx", `${((e.clientX - r.left - r.width / 2) * .2).toFixed(1)}px`);
      el.style.setProperty("--by", `${((e.clientY - r.top - r.height / 2) * .3).toFixed(1)}px`);
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--bx", "0px");
      el.style.setProperty("--by", "0px");
    });
  });
}

function initTicker(){
  const track = document.getElementById("tickerTrack");
  if (!track) return;
  const items = ["HTML", "CSS", "JavaScript", "Figma", "SQL", "PHP", "Python", "Адаптивная вёрстка", "Telegram-бот"];
  const row = [...items, ...items].map(t => `<span>${t}</span>`).join("");
  track.innerHTML = `<div class="ticker-row">${row}</div><div class="ticker-row">${row}</div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderSkills();
  renderAiTools();
  renderProjects();
  renderFigma();
  setStagger();
  initTicker();
  initPhotoSlider();
  initNav();
  initScrollSpy();
  initScrollProgress();
  initCursorGrid();
  initMagnetic();
  initContactForm();
  document.getElementById("year").textContent = new Date().getFullYear();

  requestAnimationFrame(() => initScrollReveal());
});