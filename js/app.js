(function () {
  const LIB = window.BIBLIOTECA;
  const app = document.getElementById("app");
  const bar = document.getElementById("progress");
  const toastEl = document.getElementById("toast");
  const PREFS_KEY = "biblioteca:prefs";
  const storyKey = id => "biblioteca:" + id;
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function safeParse(s) { try { return JSON.parse(s) || {}; } catch { return {}; } }
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }

  // ---------- Preferências (globais) e progresso (por história) ----------
  const prefs = Object.assign({ size: 21, theme: "night" }, safeParse(localStorage.getItem(PREFS_KEY)));
  const states = {};

  // Migra o progresso da versão antiga (só "Fio Vermelho")
  (function migrate() {
    const old = localStorage.getItem("fio-vermelho:v2");
    if (!old) return;
    const o = safeParse(old);
    if (!localStorage.getItem(storyKey("fio-vermelho"))) {
      store(storyKey("fio-vermelho"), { current: o.current || 0, done: o.done || [], pos: o.pos || {}, recap: o.recap !== false });
    }
    if (!localStorage.getItem(PREFS_KEY)) {
      if (o.size) prefs.size = o.size;
      if (o.theme) prefs.theme = o.theme;
      store(PREFS_KEY, prefs);
    }
    try { localStorage.removeItem("fio-vermelho:v2"); } catch {}
  })();

  function st(id) {
    if (!states[id]) states[id] = Object.assign({ current: 0, done: [], pos: {}, recap: true }, safeParse(localStorage.getItem(storyKey(id))));
    return states[id];
  }
  const saveSt = id => store(storyKey(id), st(id));
  const savePrefs = () => store(PREFS_KEY, prefs);

  function applyPrefs() {
    document.documentElement.style.setProperty("--reader-size", prefs.size + "px");
    document.body.classList.toggle("theme-candle", prefs.theme === "candle");
    document.querySelector('meta[name="theme-color"]').setAttribute("content", prefs.theme === "candle" ? "#1a120c" : "#07050a");
  }
  applyPrefs();

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  const icons = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 5l-7 7 7 7"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3c3 4 5 6 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 4a8 8 0 1 0 5 13A7 7 0 0 1 15 4z"/></svg>',
    people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c3 .2 5.5 2.4 5.5 5.8"/></svg>',
    shelf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 4v15M9 4v15M13.5 5l3.8 13.5M3 20h18"/></svg>'
  };
  const themeIcon = () => (prefs.theme === "candle" ? icons.moon : icons.flame);

  // ---------- Livros ----------
  function loadStories() {
    const files = [];
    LIB.historias.forEach(h => h.ficheiros.forEach(f => files.push(`historias/${h.id}/${f}`)));
    // async=false: descarregam em paralelo mas correm pela ordem do catálogo
    return Promise.all(files.map(src => new Promise(res => {
      const s = document.createElement("script");
      s.src = src; s.async = false;
      s.onload = res;
      s.onerror = () => { console.error("Não consegui carregar " + src); res(); };
      document.body.appendChild(s);
    })));
  }

  function books() {
    return LIB.historias.map(h => {
      const b = window.LIVROS[h.id];
      if (!b || !Array.isArray(b.chapters) || !b.chapters.length) return null;
      b.id = h.id;
      return b;
    }).filter(Boolean);
  }
  const getBook = id => books().find(b => b.id === id);

  const hasPrologue = b => /^pr[óo]logo/i.test(b.chapters[0].label || "");
  const chNumber = (b, i) => (hasPrologue(b) ? i : i + 1);              // 0 = prólogo
  const numLabel = (b, i) => (hasPrologue(b) && i === 0 ? "P" : String(chNumber(b, i)).padStart(2, "0"));
  function countLabel(b) {
    const n = b.chapters.length;
    if (hasPrologue(b)) return `Prólogo + ${n - 1} capítulo${n - 1 === 1 ? "" : "s"}`;
    return `${n} capítulo${n === 1 ? "" : "s"}`;
  }
  const started = s => s.current > 0 || s.done.length > 0 || Object.keys(s.pos).some(k => s.pos[k] > 0.02);

  // ---------- Router ----------
  // #/                     estante
  // #/h/<id>               capa da história
  // #/h/<id>/capitulos     índice
  // #/h/<id>/personagens   personagens
  // #/h/<id>/ler/<n>       capítulo (0 = primeiro)
  let readingBook = null, readingIdx = -1;

  function route() {
    const h = location.hash.replace(/^#\/?/, "");
    window.removeEventListener("scroll", onScroll);
    bar.classList.remove("on");
    readingBook = null; readingIdx = -1;

    // Ligações antigas (antes da biblioteca) → Fio Vermelho
    const legacy = h.match(/^(ler\/\d+|capitulos|personagens)$/);
    if (legacy) return location.replace("#/h/fio-vermelho/" + h);

    const m = h.match(/^h\/([\w-]+)(?:\/(capitulos|personagens|ler\/(\d+)))?$/);
    if (m) {
      const b = getBook(m[1]);
      if (!b) return location.replace("#/");
      if (m[3] !== undefined) return renderChapter(b, Math.min(b.chapters.length - 1, Math.max(0, +m[3])));
      if (m[2] === "capitulos") return renderToc(b);
      if (m[2] === "personagens") return renderCast(b);
      return renderCover(b);
    }
    return renderShelf();
  }
  window.addEventListener("hashchange", route);

  function mount(html) {
    app.innerHTML = `<div class="view">${html}</div>`;
    app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function bindTheme() {
    const b = document.getElementById("themeBtn");
    if (!b) return;
    b.onclick = () => {
      prefs.theme = prefs.theme === "candle" ? "night" : "candle";
      savePrefs(); applyPrefs();
      b.innerHTML = themeIcon();
      toast(prefs.theme === "candle" ? "Tema: à luz de vela" : "Tema: meia-noite");
    };
  }

  const installBlock = `
    <button class="btn" id="installBtn" hidden><span>Instalar no telemóvel</span><span class="arrow">↓</span></button>
    <p class="install-hint" id="iosHint" hidden>No iPhone: toca em <b>Partilhar</b> e depois em <b>Adicionar ao ecrã principal</b>.</p>`;

  // ---------- Estante ----------
  function renderShelf() {
    const list = books();
    const words = String(LIB.titulo).split(/\s+/);
    const cards = list.map(b => {
      const s = st(b.id);
      const n = b.chapters.length;
      const pct = Math.round((s.done.length / n) * 100);
      const cur = b.chapters[s.current] || b.chapters[0];
      const state = s.done.length >= n ? "Lido ♥"
        : started(s) ? `A ler · ${cur.label}`
        : "Por começar";
      return `
<a class="book-card ${started(s) && s.done.length < n ? "reading" : ""}" href="#/h/${esc(b.id)}">
  <div class="book-art">${window.renderArt(b.cover || b.chapters[0].art)}</div>
  <div class="book-body">
    <span class="label">${esc(b.subtitle)} · ${esc(countLabel(b))}</span>
    <h2>${esc(b.title)}</h2>
    <p>${esc(b.tagline)}</p>
    <div class="meter"><span style="width:${pct}%"></span></div>
    <span class="label book-state">${esc(state)}</span>
  </div>
</a>`;
    }).join("");

    mount(`
<section class="shelf">
  <div class="cover-top">
    <span class="label">${list.length} ${list.length === 1 ? "história" : "histórias"}</span>
    <button class="icon-btn" id="themeBtn" aria-label="Mudar tema">${themeIcon()}</button>
  </div>
  <header class="shelf-head">
    <h1 class="shelf-title"><span class="neon">${esc(words[0])}</span><span class="outline">${esc(words.slice(1).join(" "))}</span></h1>
    <p class="cover-sub">${esc(LIB.subtitulo)}</p>
  </header>
  <div class="shelf-list">${cards || `<p class="cover-sub">Ainda não há histórias.</p>`}</div>
  <div class="actions">${installBlock}</div>
  <p class="shelf-foot label">Mais histórias em breve</p>
</section>`);
    bindTheme();
    setupInstall();
  }

  // ---------- Capa da história ----------
  function renderCover(b) {
    const s = st(b.id);
    const base = `#/h/${b.id}`;
    const CH = b.chapters;
    const finished = s.done.length >= CH.length;
    const cur = CH[s.current] || CH[0];
    const primary = !started(s)
      ? `<a class="btn primary" href="${base}/ler/0"><span>Começar a ler</span><span class="arrow">→</span></a>`
      : finished
        ? `<a class="btn primary" href="${base}/ler/0"><span>Reler desde o início</span><span class="arrow">↺</span></a>`
        : `<a class="btn primary" href="${base}/ler/${s.current}"><span>Continuar<br><small>${esc(cur.label)} · ${esc(cur.title)}</small></span><span class="arrow">→</span></a>`;
    const ct = b.coverTitle || String(b.title).toLowerCase().split(/\s+/);
    const names = (b.names || []).map(n => `<span class="label">${esc(n)}</span>`).join('<span class="dot"></span>');

    mount(`
<section class="cover">
  <svg class="cover-thread" viewBox="0 0 400 800" preserveAspectRatio="none" aria-hidden="true">
    <defs><filter id="cg"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <path d="M-20 120 C120 60 260 220 160 330 S40 520 220 560 S420 700 300 820" fill="none" stroke="#ff3347" stroke-width="1.6" filter="url(#cg)" opacity=".75"/>
  </svg>
  <div class="cover-top">
    <a class="icon-btn" href="#/" aria-label="Voltar à estante">${icons.back}</a>
    <span class="label">${esc(countLabel(b))}</span>
    <button class="icon-btn" id="themeBtn" aria-label="Mudar tema">${themeIcon()}</button>
  </div>
  <div>
    <h1 class="cover-title"><span class="neon">${esc(ct[0])}</span><span class="outline">${esc(ct.slice(1).join(" "))}</span></h1>
    <p class="cover-sub">${esc(b.subtitle)}</p>
    <p class="cover-tag">${esc(b.tagline)}</p>
    ${names ? `<div class="cover-names">${names}</div>` : ""}
  </div>
  <div>
    <div class="actions">
      ${primary}
      <a class="btn" href="${base}/capitulos"><span>Capítulos</span><span class="label" style="letter-spacing:.12em">${s.done.length}/${CH.length}</span></a>
      ${b.characters && b.characters.length ? `<a class="btn" href="${base}/personagens"><span>Personagens</span><span class="arrow">→</span></a>` : ""}
      <a class="btn" href="#/"><span>Estante</span><span class="arrow">${icons.shelf}</span></a>
    </div>
  </div>
</section>`);
    bindTheme();
  }

  // ---------- Personagens ----------
  function renderCast(b) {
    const s = st(b.id);
    const base = `#/h/${b.id}`;
    const cards = (b.characters || []).map(c => `
<article class="cast-card">
  <div class="cast-mono neon">${esc(c.name.split(" ").map(w => w[0]).filter(ch => /[A-ZÁÉÍÓÚÂÊÔÃÕÇ]/.test(ch)).slice(-2).join(""))}</div>
  <div>
    <h3>${esc(c.name)}</h3>
    <p class="label cast-meta">${[c.age, c.role].filter(Boolean).map(esc).join(" · ")}</p>
    <p class="cast-text">${esc(c.text)}</p>
  </div>
</article>`).join("");
    const links = (b.links || []).map(l => `<li>${esc(l)}</li>`).join("");

    mount(`
<header class="topbar">
  <a class="icon-btn" href="${base}" aria-label="Voltar à capa">${icons.back}</a>
  <span class="mid label">${esc(b.title)}</span>
  <a class="icon-btn" href="${base}/capitulos" aria-label="Capítulos">${icons.list}</a>
</header>
<section class="toc">
  <div class="toc-head">
    <span class="label">Quem é quem</span>
    <h2 class="neon">personagens</h2>
    <p>Sem spoilers. Podes voltar aqui sempre que te perderes.</p>
  </div>
  <div class="meter"><span style="width:100%"></span></div>
  ${cards}
  ${links ? `<div class="links-box"><span class="label">O que os liga</span><ul>${links}</ul></div>` : ""}
  <a class="btn primary" href="${base}/ler/${s.current}" style="margin-top:22px"><span>${started(s) ? "Voltar à leitura" : "Começar a ler"}</span><span class="arrow">→</span></a>
</section>`);
  }

  // ---------- Índice ----------
  function renderToc(b) {
    const s = st(b.id);
    const base = `#/h/${b.id}`;
    const CH = b.chapters;
    const pct = Math.round((s.done.length / CH.length) * 100);
    const cards = CH.map((c, i) => {
      const done = s.done.includes(i);
      const isCur = !done && i === s.current;
      const pos = s.pos[i];
      const label = done ? "LIDO" : isCur && pos ? Math.round(pos * 100) + "%" : isCur ? "A SEGUIR" : "";
      return `
<a class="ch-card ${done ? "done" : ""} ${isCur ? "current" : ""}" href="${base}/ler/${i}">
  <div class="thumb">${window.renderArt(c.art)}</div>
  <div>
    <span class="label">${esc(c.label)}</span>
    <h3>${esc(c.title)}</h3>
    <p>${esc(c.when || c.epigraph)}</p>
  </div>
  <span class="state">${label}</span>
</a>`;
    }).join("");

    mount(`
<header class="topbar">
  <a class="icon-btn" href="${base}" aria-label="Voltar à capa">${icons.back}</a>
  <span class="mid label">${esc(b.title)}</span>
  ${b.characters && b.characters.length ? `<a class="icon-btn" href="${base}/personagens" aria-label="Personagens">${icons.people}</a>` : `<a class="icon-btn" href="#/" aria-label="Estante">${icons.shelf}</a>`}
</header>
<section class="toc">
  <div class="toc-head">
    <span class="label">Índice</span>
    <h2 class="neon">capítulos</h2>
    <p>${s.done.length ? `${s.done.length} de ${CH.length} lidos` : esc(b.tocTagline || b.tagline)}</p>
  </div>
  <div class="meter"><span style="width:${pct}%"></span></div>
  ${cards}
</section>`);
  }

  // ---------- Capítulo ----------
  function paragraphs(text) {
    return String(text).split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map(p => {
      if (p === "— FIM —") return `<p class="end">FIM</p>`;
      if (p === "***") return `<p class="break">✦ ✦ ✦</p>`;
      if (p.startsWith("> ")) return `<p class="inscription">${esc(p.slice(2))}</p>`;
      if (p.startsWith("—")) return `<p class="dialogue">${esc(p)}</p>`;
      return `<p>${esc(p)}</p>`;
    }).join("");
  }

  function renderChapter(b, i) {
    const s = st(b.id);
    const base = `#/h/${b.id}`;
    const CH = b.chapters;
    const c = CH[i];
    readingBook = b; readingIdx = i;
    s.current = i; saveSt(b.id);
    const prev = CH[i - 1], next = CH[i + 1];
    const finLabel = hasPrologue(b) && i === 0 ? "Fim do prólogo." : `Fim do capítulo ${chNumber(b, i)}.`;

    const recap = c.recap ? `
<details class="recap" ${s.recap ? "open" : ""}>
  <summary><span class="label">Antes, em ${esc(b.title)}</span><span class="recap-toggle">+</span></summary>
  <p>${esc(c.recap)}</p>
</details>` : "";

    mount(`
<header class="topbar">
  <a class="icon-btn" href="${base}/capitulos" aria-label="Índice">${icons.list}</a>
  <span class="mid label">${numLabel(b, i)} · ${esc(c.title)}</span>
  <div class="reader-tools">
    <button class="icon-btn" id="fsDown" aria-label="Diminuir letra">A−</button>
    <button class="icon-btn" id="fsUp" aria-label="Aumentar letra">A+</button>
    <button class="icon-btn" id="themeBtn" aria-label="Mudar tema">${themeIcon()}</button>
  </div>
</header>
<div class="hero">${window.renderArt(c.art)}</div>
<article class="reader">
  <div class="ch-head">
    <div class="ch-num">${numLabel(b, i)}</div>
    <span class="label ch-label">${esc(c.label)}</span>
    <h1 class="ch-title">${esc(c.title)}</h1>
    ${c.when ? `<p class="ch-when">${esc(c.when)}</p>` : ""}
    ${c.epigraph ? `<p class="epigraph">${esc(c.epigraph)}</p>` : ""}
  </div>
  ${recap}
  <div class="prose">${paragraphs(c.text)}</div>
  <footer class="ch-end" id="chEnd">
    ${!next
      ? `<p class="fin">Obrigado por leres até ao fim.</p>
         <a class="btn primary" href="#/"><span>Voltar à estante</span><span class="arrow">♥</span></a>`
      : `<p class="fin">${finLabel}</p>
         <a class="btn primary" href="${base}/ler/${i + 1}"><span>${esc(next.label)}<br><small>${esc(next.title)}</small></span><span class="arrow">→</span></a>`}
    ${prev ? `<a class="btn" href="${base}/ler/${i - 1}"><span>← ${esc(prev.title)}</span><span></span></a>` : ""}
    ${b.characters && b.characters.length ? `<a class="btn" href="${base}/personagens"><span>Personagens</span><span class="arrow">→</span></a>` : ""}
  </footer>
</article>`);

    document.getElementById("fsDown").onclick = () => setSize(-1);
    document.getElementById("fsUp").onclick = () => setSize(1);
    bindTheme();
    const det = app.querySelector(".recap");
    if (det) det.addEventListener("toggle", () => { s.recap = det.open; saveSt(b.id); });

    const saved = s.pos[i];
    requestAnimationFrame(() => {
      if (saved && saved > 0.02 && saved < 0.98) {
        window.scrollTo(0, saved * maxScroll());
        toast("Continuas onde ficaste");
      }
      bar.classList.add("on");
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    });
  }

  function setSize(d) {
    const ratio = window.scrollY / maxScroll();
    prefs.size = Math.min(28, Math.max(16, prefs.size + d));
    savePrefs(); applyPrefs();
    window.scrollTo(0, ratio * maxScroll());
    toast("Tamanho da letra: " + prefs.size);
  }

  function maxScroll() { return Math.max(1, document.documentElement.scrollHeight - window.innerHeight); }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      if (!readingBook) return;
      const b = readingBook, i = readingIdx, s = st(b.id);
      const r = Math.min(1, Math.max(0, window.scrollY / maxScroll()));
      bar.firstElementChild.style.width = (r * 100).toFixed(1) + "%";
      s.pos[i] = r;
      const end = document.getElementById("chEnd");
      if (end && end.getBoundingClientRect().top < window.innerHeight * 0.9 && !s.done.includes(i)) {
        s.done.push(i);
        s.pos[i] = 0;
        if (i < b.chapters.length - 1) s.current = i + 1;
      }
      clearTimeout(onScroll.t);
      onScroll.t = setTimeout(() => saveSt(b.id), 250);
    });
  }

  document.addEventListener("keydown", e => {
    if (!readingBook) return;
    const last = readingBook.chapters.length - 1;
    const base = `#/h/${readingBook.id}/ler/`;
    if (e.key === "ArrowRight" && readingIdx < last) location.hash = base + (readingIdx + 1);
    if (e.key === "ArrowLeft" && readingIdx > 0) location.hash = base + (readingIdx - 1);
  });

  // ---------- Instalação (PWA) ----------
  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferredPrompt = e;
    const b = document.getElementById("installBtn");
    if (b) b.hidden = false;
  });
  window.addEventListener("appinstalled", () => { deferredPrompt = null; toast("Instalado. Boas leituras ♥"); });

  function setupInstall() {
    const b = document.getElementById("installBtn");
    if (!b) return;
    const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    if (standalone) return;
    if (deferredPrompt) b.hidden = false;
    b.onclick = async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null; b.hidden = true;
    };
    if (/iphone|ipad|ipod/i.test(navigator.userAgent)) document.getElementById("iosHint").hidden = false;
  }

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  loadStories().then(route);
})();
