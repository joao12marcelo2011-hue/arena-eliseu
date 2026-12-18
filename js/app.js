/* =====================================================================
   Arena Eliseu v8.1 — Controlador Principal (Editorial + PWA + Supabase)
   Arquitetura modular sem bundler: compatível com GitHub Pages e offline.
   ===================================================================== */

(() => {
  "use strict";

  const {
    DAY_MS, escapeHtml, normText, editDistance, todayKey, formatDateBR,
    formatSec, joinCaps, shuffle, playChime, vibrate, shareContent, refChipHtml
  } = window.ArenaUtils;
  const Data = window.ArenaData;
  const Store = window.ArenaStorage;

  const $ = id => document.getElementById(id);
  const EXAM_DATE = new Date("2027-01-23T14:00:00-03:00");
  const RANKS = [
    { lvl: 1, xp: 0, name: "Iniciante" },
    { lvl: 2, xp: 150, name: "Ouvinte de Gilgal" },
    { lvl: 3, xp: 350, name: "Aprendiz de Betel" },
    { lvl: 4, xp: 600, name: "Servo do Jordão" },
    { lvl: 5, xp: 900, name: "Discípulo de Suném" },
    { lvl: 6, xp: 1250, name: "Estrategista de Dotã" },
    { lvl: 7, xp: 1650, name: "Mensageiro de Samaria" },
    { lvl: 8, xp: 2150, name: "Porção Dobrada" }
  ];

  // Validação contra os globais de js/questoes.js (preserva compatibilidade v6.x/v7.x)
  const CHAPTERS_SAFE = Array.isArray(window.CHAPTERS) ? window.CHAPTERS : (typeof CHAPTERS !== "undefined" ? CHAPTERS : []);
  const QUESTIONS_SAFE = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : (typeof QUESTIONS !== "undefined" ? QUESTIONS : []);
  const SHORT_SAFE = Array.isArray(window.SHORT_ANSWERS) ? window.SHORT_ANSWERS : (typeof SHORT_ANSWERS !== "undefined" ? SHORT_ANSWERS : []);
  const FAST_SAFE = Array.isArray(window.FAST_CARDS) ? window.FAST_CARDS : (typeof FAST_CARDS !== "undefined" ? FAST_CARDS : []);
  const PAIRS_SAFE = Array.isArray(window.PAIR_SETS) ? window.PAIR_SETS : (typeof PAIR_SETS !== "undefined" ? PAIR_SETS : []);
  const KEYNUM_SAFE = Array.isArray(window.KEY_NUMBERS) ? window.KEY_NUMBERS : (typeof KEY_NUMBERS !== "undefined" ? KEY_NUMBERS : []);
  const SCHED_SAFE = Array.isArray(window.SCHEDULE) ? window.SCHEDULE : (typeof SCHEDULE !== "undefined" ? SCHEDULE : []);

  const validQIds = new Set(QUESTIONS_SAFE.map(q => q.id));
  const validCaps = new Set(CHAPTERS_SAFE.map(c => c.cap));
  const qById = new Map(QUESTIONS_SAFE.map(q => [q.id, q]));

  let state = Store.load(validQIds, validCaps, SCHED_SAFE.length);
  let lastFocusedEl = null;
  let toastTimer = null;
  let waitingWorker = null;
  let deferredInstall = null;
  let isPersistingLocally = false;
  let isHydratingRemote = false;
  let lastPersistedFp = "";
  let diagSwSeq = 0;

  // Estado de sessão (volátil)
  let ui = {
    tab: "trilha",
    atlas: "trilha",
    tlFilter: "all",
    miracleCat: "Todos",
    charCat: "Todos",
    glossaryCat: "Todos",
    selectedMapId: "samaria",
    quizInitialized: false,
    mcCustomMode: false,
    qMode: "mc",
    chapterFilter: "all",
    typeFilter: "all",
    mcQueue: [],
    mcIdx: 0,
    mcAnswered: {},
    mcPendingMs: [],
    mcOptOrder: {},
    shortQueue: [],
    shortIdx: 0,
    shortRevealed: {},
    cardSrc: "fast",
    cardQueue: [],
    cardIdx: 0,
    cardFlipped: false,
    errCap: "all",
    // Jogos
    gameMode: "pairs",
    pairRound: 0,
    pairSelectedLeft: null,
    pairSelectedRight: null,
    pairMatched: new Set(),
    pairErrors: 0,
    pairLeftOrder: [],
    pairRightOrder: [],
    pairStartMs: null,
    pairElapsedMs: 0,
    pairCompleted: false,
    pairTick: null,
    pairMismatchTimer: null,
    chronoRound: 0,
    chronoOrder: [],
    chronoChecked: null,
    chronoAttemptWon: false,
    chronoDailyRewarded: new Set(),
    // Prova
    provaMode: "exam",
    examSize: 10,
    examClockTick: null,
    examResult: null,
    gabFilter: "all",
    freeTick: null
  };

  function stableStringify(value) {
    if (value === null || typeof value !== "object") {
      return JSON.stringify(value);
    }
    if (Array.isArray(value)) {
      return "[" + value.map(stableStringify).join(",") + "]";
    }
    const keys = Object.keys(value).sort();
    return "{" + keys.map(k => JSON.stringify(k) + ":" + stableStringify(value[k])).join(",") + "}";
  }

  function stateFingerprint(obj) {
    try {
      return stableStringify(obj);
    } catch (_) {
      return "";
    }
  }

  function capturePersistedFp() {
    try {
      const disk = Store.load(validQIds, validCaps, SCHED_SAFE.length);
      lastPersistedFp = stateFingerprint(disk);
    } catch (_) {}
  }

  function stopAllTimers() {
    clearInterval(ui.examClockTick);
    ui.examClockTick = null;
    clearInterval(ui.freeTick);
    ui.freeTick = null;
    clearInterval(ui.pairTick);
    ui.pairTick = null;
    clearTimeout(ui.pairMismatchTimer);
    ui.pairMismatchTimer = null;
    if (ui.pairStartMs !== null && !ui.pairCompleted) {
      ui.pairElapsedMs += Math.max(0, Date.now() - ui.pairStartMs);
      ui.pairStartMs = null;
    }
  }

  function resetVolatileUi({ clearDailyChrono = false } = {}) {
    ui.quizInitialized = false;
    ui.mcCustomMode = false;
    ui.mcIdx = 0;
    ui.mcAnswered = {};
    ui.mcPendingMs = [];
    ui.mcOptOrder = {};
    ui.shortIdx = 0;
    ui.shortRevealed = {};
    ui.cardIdx = 0;
    ui.cardFlipped = false;
    ui.pairSelectedLeft = null;
    ui.pairSelectedRight = null;
    ui.pairMatched = new Set();
    ui.pairErrors = 0;
    ui.pairLeftOrder = [];
    ui.pairRightOrder = [];
    ui.pairStartMs = null;
    ui.pairElapsedMs = 0;
    ui.pairCompleted = false;
    ui.chronoOrder = [];
    ui.chronoChecked = null;
    ui.chronoAttemptWon = false;
    if (clearDailyChrono) ui.chronoDailyRewarded = new Set();
    ui.examResult = null;
    ui.gabFilter = "all";
    const ptEl = $("pairTimerChip");
    if (ptEl) ptEl.textContent = "00:00";
    const cfb = $("chronoFeedback");
    if (cfb) cfb.classList.add("hidden");
  }

  function formatSyncStatusLabel(rawStatus) {
    const map = {
      idle: "Pronto",
      loading: "Verificando…",
      syncing: "Sincronizando…",
      saving: "Salvando…",
      pending: "Pendente",
      pushing: "Enviando…",
      pulling: "Baixando…",
      synced: "Sincronizado",
      offline: "Offline (fila local)",
      error: "Erro ao sincronizar",
      disabled: "Desativado"
    };
    const key = String(rawStatus || "").toLowerCase();
    return map[key] || (rawStatus ? String(rawStatus) : "Local");
  }

  function save() {
    if (isHydratingRemote) return;
    isPersistingLocally = true;
    try {
      Store.persist(state);
      capturePersistedFp();
    } finally {
      isPersistingLocally = false;
    }
    refreshDiag();
    const auth = window.ArenaAuthDB;
    if (auth && typeof auth.getState === "function" && typeof auth.scheduleSync === "function") {
      const snap = auth.getState();
      if (snap && snap.user) {
        auth.scheduleSync(1500);
      }
    }
  }

  function applyLoadedState(nextState, { persist = false, notify = false, toastMsg = "", clearDailyChrono = false } = {}) {
    isHydratingRemote = true;
    try {
      stopAllTimers();
      state = nextState;
      resetVolatileUi({ clearDailyChrono });
      applyReadingPrefs();
      normalizeAndStartFreeTimer(false);
      rebuildQuizQueues();
      renderHero();
      renderTrilha();
      renderErrors();
      renderChapterStats();
      renderPlano();
      if (ui.tab === "quiz") {
        renderQuizMode();
      } else if (ui.tab === "jogo") {
        if (ui.gameMode === "pairs") initPairRound(ui.pairRound, false);
        else initChronoRound(ui.chronoRound);
      } else if (ui.tab === "prova") {
        renderExamArea();
      }
      if (!persist) capturePersistedFp();
    } finally {
      isHydratingRemote = false;
    }
    if (persist) save();
    else refreshDiag();
    if (notify && toastMsg) toast(toastMsg);
  }

  function reloadFromStorage({ notify = false, toastMsg = "Progresso atualizado com os dados salvos." } = {}) {
    try {
      const disk = Store.load(validQIds, validCaps, SCHED_SAFE.length);
      applyLoadedState(disk, { persist: false, notify, toastMsg });
      return true;
    } catch (_) {
      return false;
    }
  }

  function maybeHydrateFromDisk(notifyUser = false) {
    if (isPersistingLocally || isHydratingRemote) return false;
    if (typeof Store.byteSize === "function" && Store.byteSize() === 0) return false;
    let diskState;
    try {
      diskState = Store.load(validQIds, validCaps, SCHED_SAFE.length);
    } catch (_) {
      return false;
    }
    const diskFp = stateFingerprint(diskState);
    if (!lastPersistedFp) {
      lastPersistedFp = diskFp;
      return false;
    }
    if (diskFp && diskFp !== lastPersistedFp) {
      applyLoadedState(diskState, {
        persist: false,
        notify: notifyUser,
        toastMsg: "Progresso atualizado a partir da nuvem."
      });
      return true;
    }
    return false;
  }

  function bindCloudAuthSync() {
    window.addEventListener("storage", () => {
      maybeHydrateFromDisk(false);
    });
    const auth = window.ArenaAuthDB;
    if (!auth || typeof auth.subscribe !== "function") return;
    auth.subscribe(snap => {
      const btn = $("btnAccount");
      if (btn) {
        const logged = Boolean(snap && snap.user);
        const statusTxt = formatSyncStatusLabel(snap && snap.syncStatus);
        btn.title = logged
          ? `Conta: ${snap.user.email || "Conectado"} (${statusTxt})`
          : "Conta e sincronização";
        btn.setAttribute("aria-label", btn.title);
        btn.classList.toggle("is-logged", logged);
      }
      const status = String((snap && snap.syncStatus) || "").toLowerCase();
      if (!["syncing", "pushing", "pulling", "saving", "loading"].includes(status)) {
        maybeHydrateFromDisk(Boolean(snap && snap.user));
      }
      refreshDiag();
    });
  }

  function toast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2700);
  }

  function levelInfo(xp) {
    let cur = RANKS[0];
    let next = RANKS[1] || null;
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].xp) {
        cur = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    const pct = next ? Math.min(100, Math.round(((xp - cur.xp) / (next.xp - cur.xp)) * 100)) : 100;
    return { cur, next, pct };
  }

  function recordStudyDay(inc = 0) {
    const today = todayKey();
    if (state.lastStudyDay !== today) {
      state.dailyStreak = state.lastStudyDay === todayKey(-1) ? (Number(state.dailyStreak) || 0) + 1 : 1;
      state.lastStudyDay = today;
      state.todayAnswered = 0;
    }
    if (inc > 0) state.todayAnswered += inc;
  }

  function addXp(amount) {
    const prevLvl = levelInfo(state.xp).cur.lvl;
    state.xp += Math.max(0, Math.floor(amount));
    const newLvl = levelInfo(state.xp).cur.lvl;
    if (newLvl > prevLvl) {
      setTimeout(() => toast(`Nível ${newLvl} alcançado: ${levelInfo(state.xp).cur.name}!`), 400);
    }
  }

  function readinessScore() {
    const acc = state.attempts ? state.hits / state.attempts : 0;
    const readPct = CHAPTERS_SAFE.length ? state.readChapters.length / CHAPTERS_SAFE.length : 0;
    const schedPct = SCHED_SAFE.length ? state.doneSchedule.length / SCHED_SAFE.length : 0;
    const cov = Math.min(1, state.attempts / Math.max(1, QUESTIONS_SAFE.length));
    const examBest = Array.isArray(state.examHistory) && state.examHistory.length
      ? Math.max(...state.examHistory.map(h => {
          const g = Number(h && h.grade);
          return Number.isFinite(g) ? g : 0;
        })) / 10
      : 0;
    const score = Math.round(acc * 35 + readPct * 20 + cov * 20 + schedPct * 10 + examBest * 15);
    return Number.isFinite(score) ? Math.max(0, Math.min(100, score)) : 0;
  }

  // ---------- Preferências de Tema e Leitura ----------
  function applyReadingPrefs() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.body.setAttribute("data-font", state.readingFont);
    document.documentElement.style.setProperty("--font-scale", String(state.fontScale));
    const meta = $("metaThemeColor");
    if (meta) meta.setAttribute("content", state.theme === "light" ? "#f6f1e7" : "#0c0f14");
    const themeBtn = $("btnThemeToggle");
    if (themeBtn) themeBtn.textContent = state.theme === "light" ? "☾" : "☀";
    const fontBtn = $("btnFontToggle");
    if (fontBtn) {
      fontBtn.textContent = "Aa";
      fontBtn.title = state.readingFont === "serif" ? "Mudar para Sans-serif" : "Mudar para Serif";
      fontBtn.setAttribute("aria-label", fontBtn.title);
    }

    const pg = $("prefGoal"); if (pg) pg.value = String(state.dailyGoal);
    const pt = $("prefTheme"); if (pt) pt.value = state.theme;
    const pf = $("prefFont"); if (pf) pf.value = state.readingFont;
    const ps = $("prefSound"); if (ps) ps.checked = state.soundOn;
    const pv = $("prefVibrate"); if (pv) pv.checked = state.vibrateOn;
    const psh = $("prefShuffle"); if (psh) psh.checked = state.shuffleOpts;
    const csh = $("chkShuffleOpts"); if (csh) csh.checked = state.shuffleOpts;
  }

  function updateCountdown() {
    const el = $("countdownPill");
    if (!el) return;
    const diff = EXAM_DATE.getTime() - Date.now();
    if (diff <= 0) {
      el.textContent = "Dia D chegou!";
      return;
    }
    const d = Math.floor(diff / DAY_MS);
    const h = Math.floor((diff % DAY_MS) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    el.textContent = `${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`;
  }

  function renderHero() {
    const info = levelInfo(state.xp);
    $("heroLevel").textContent = String(info.cur.lvl);
    $("heroRank").textContent = info.cur.name;
    $("heroNextXp").textContent = info.next
      ? `Faltam ${info.next.xp - state.xp} XP para Nível ${info.next.lvl}`
      : "Nível máximo editorial atingido!";
    $("heroXp").textContent = String(state.xp);
    $("heroReady").textContent = `${readinessScore()}%`;
    $("heroXpFill").style.width = `${info.pct}%`;
    $("xpProgressWrap").setAttribute("aria-valuenow", String(info.pct));

    const acc = state.attempts ? Math.round((state.hits / state.attempts) * 100) : 0;
    $("kpiHits").textContent = String(state.hits);
    $("kpiAcc").textContent = `${acc}%`;
    $("kpiStreak").textContent = String(state.streak);
    const goalTxt = state.todayAnswered >= state.dailyGoal
      ? `Feita! (${state.todayAnswered})`
      : `${state.todayAnswered}/${state.dailyGoal}`;
    $("kpiGoal").textContent = goalTxt;

    const badge = $("errBadge");
    if (state.errors.length > 0) {
      badge.textContent = String(state.errors.length);
      badge.classList.remove("hidden");
    } else {
      badge.classList.add("hidden");
    }
  }

  // ---------- Navegação Principal ----------
  function switchTab(tabName, opts = {}) {
    const valid = ["trilha", "quiz", "jogo", "prova", "erros", "plano"];
    const prevTab = ui.tab;
    const target = valid.includes(tabName) ? tabName : "trilha";
    if (prevTab === "jogo" && target !== "jogo") {
      pausePairClock();
    }
    ui.tab = target;
    valid.forEach(t => {
      const panel = $(`tab-${t}`);
      const btn = $(`nav-${t}`);
      if (panel) panel.classList.toggle("hidden", t !== target);
      if (btn) btn.setAttribute("aria-selected", String(t === target));
    });
    if (target === "trilha") {
      renderTrilha();
    } else if (target === "quiz") {
      if (!ui.quizInitialized && !opts.preserveQuizQueue) {
        rebuildQuizQueues();
      }
      renderQuizMode();
    } else if (target === "jogo") {
      if (ui.gameMode === "pairs") {
        const expectedLen = (PAIRS_SAFE[ui.pairRound] || []).length;
        if (!expectedLen || ui.pairLeftOrder.length !== expectedLen) {
          initPairRound(ui.pairRound, false);
        } else {
          renderPairBoard();
          resumePairClockIfActive();
        }
      } else {
        if (!ui.chronoOrder.length) initChronoRound(ui.chronoRound);
        else renderChrono();
      }
    } else if (target === "prova") {
      renderExamArea();
      renderChapterStats();
    } else if (target === "erros") {
      renderErrors();
    } else if (target === "plano") {
      renderPlano();
    }
    try {
      const u = new URL(window.location.href);
      u.searchParams.set("tab", target);
      window.history.replaceState({}, "", u.toString());
    } catch (_) {}
  }

  function switchAtlasPane(name) {
    ui.atlas = name;
    document.querySelectorAll("[data-atlas]").forEach(b => {
      b.classList.toggle("active", b.dataset.atlas === name);
    });
    document.querySelectorAll(".atlas-pane").forEach(p => {
      p.classList.toggle("hidden", p.id !== `atlas-${name}`);
    });
    if (name === "mapa") renderMap();
    if (name === "linha") renderTimeline();
    if (name === "milagres") renderMiracles();
    if (name === "comparativo") renderComparativo();
    if (name === "personagens") renderPersonagens();
    if (name === "glossario") renderGlossario();
    if (name === "contexto") renderContexto();
  }

  // ---------- Pesquisa Interna Global ----------
  function runGlobalSearch(raw) {
    const q = normText(raw);
    const box = $("searchResults");
    if (!q) {
      box.classList.add("hidden");
      box.innerHTML = "";
      return;
    }
    const hits = [];

    CHAPTERS_SAFE.forEach(c => {
      const hay = normText(`${c.cap} ${c.titulo} ${c.resumo} ${c.destaque} ${c.pegadinha} ${c.contexto || ""} ${c.hebraico || ""}`);
      if (hay.includes(q)) {
        hits.push({
          kind: "Capítulo",
          badge: `2 Rs ${c.cap}`,
          title: c.titulo,
          snippet: c.resumo,
          action: () => { switchAtlasPane("trilha"); clearSearch(); }
        });
      }
    });

    Data.MILAGRES.forEach(m => {
      const hay = normText(`${m.title} ${m.ref} ${m.categoria} ${m.textoBiblico} ${m.contextoHistorico} ${m.hebraico.translit} ${m.hebraico.significado}`);
      if (hay.includes(q)) {
        hits.push({
          kind: "Milagre",
          badge: m.ref,
          title: m.title,
          snippet: m.textoBiblico.slice(0, 120) + "…",
          action: () => openMiracleModal(m.id)
        });
      }
    });

    Data.GLOSSARIO.forEach(g => {
      const hay = normText(`${g.termo} ${g.hebraico} ${g.categoria} ${g.def}`);
      if (hay.includes(q)) {
        hits.push({
          kind: "Glossário",
          badge: g.categoria,
          title: `${g.termo} (${g.hebraico})`,
          snippet: g.def.slice(0, 120) + "…",
          action: () => { switchAtlasPane("glossario"); $("glossarySearch").value = g.termo; renderGlossario(); clearSearch(); }
        });
      }
    });

    Data.PERSONAGENS.forEach(p => {
      const hay = normText(`${p.nome} ${p.papel} ${p.caps} ${p.resumo}`);
      if (hay.includes(q)) {
        hits.push({
          kind: "Personagem",
          badge: p.caps,
          title: `${p.nome} — ${p.papel}`,
          snippet: p.resumo,
          action: () => { switchAtlasPane("personagens"); clearSearch(); }
        });
      }
    });

    QUESTIONS_SAFE.forEach(item => {
      const hay = normText(`${item.id} ${item.q} ${item.ref} ${item.exp} ${(item.opts || []).join(" ")}`);
      if (hay.includes(q)) {
        hits.push({
          kind: "Questão",
          badge: `${item.id} • 2 Rs ${item.cap}`,
          title: item.q,
          snippet: item.ref,
          action: () => jumpToQuestion(item.id)
        });
      }
    });

    box.classList.remove("hidden");
    if (!hits.length) {
      box.innerHTML = `<div class="muted" style="padding:10px;">Nenhum resultado encontrado para "${escapeHtml(raw)}".</div>`;
      return;
    }
    const shown = hits.slice(0, 16);
    box.innerHTML = shown.map((h, i) => `
      <button type="button" class="search-hit" data-hit-idx="${i}">
        <div class="search-hit-top">
          <span class="chip gold">${escapeHtml(h.kind)}</span>
          <span class="chip teal">${escapeHtml(h.badge)}</span>
        </div>
        <div style="font-weight:700;font-size:0.93rem;">${escapeHtml(h.title)}</div>
        <div class="muted" style="font-size:0.82rem;">${escapeHtml(h.snippet)}</div>
      </button>
    `).join("") + (hits.length > shown.length ? `<div class="muted" style="font-size:0.8rem;padding:4px 8px;">Exibindo ${shown.length} de ${hits.length} resultados.</div>` : "");
    box.querySelectorAll("[data-hit-idx]").forEach(btn => {
      btn.addEventListener("click", () => shown[Number(btn.dataset.hitIdx)].action());
    });
  }

  function clearSearch() {
    $("globalSearch").value = "";
    $("searchResults").classList.add("hidden");
    $("searchResults").innerHTML = "";
  }

  function jumpToQuestion(qId) {
    const q = qById.get(qId);
    if (!q) return;
    ui.chapterFilter = "all";
    ui.typeFilter = "all";
    ui.mcCustomMode = false;
    ui.mcPendingMs = [];
    ui.qMode = "mc";
    $("chapterFilter").value = "all";
    $("typeFilter").value = "all";
    rebuildQuizQueues();
    const pos = ui.mcQueue.findIndex(x => x.id === qId);
    ui.mcIdx = pos >= 0 ? pos : 0;
    switchTab("quiz", { preserveQuizQueue: true });
  }

  // ---------- Trilha (2 Reis 2–9) ----------
  function renderTrilha() {
    $("readCountChip").textContent = `${state.readChapters.length}/${CHAPTERS_SAFE.length} lidos`;
    $("keyNumbersGrid").innerHTML = KEYNUM_SAFE.map(k => `
      <div class="diag-box">
        <strong style="color:var(--gold-bright);font-family:var(--font-serif);font-size:1.18rem;">${escapeHtml(k.n)}</strong>
        <div style="font-size:0.82rem;color:var(--text-soft);margin:2px 0;">${escapeHtml(k.label)}</div>
        ${refChipHtml(k.ref)}
      </div>
    `).join("");

    $("chaptersGrid").innerHTML = CHAPTERS_SAFE.map(c => {
      const isRead = state.readChapters.includes(c.cap);
      const st = state.chapterStats[c.cap];
      const pct = st && st.attempts ? `${Math.round((st.hits / st.attempts) * 100)}%` : "—";
      return `
        <article class="chapter-card ${isRead ? "is-read" : ""}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="chapter-num">2 Reis ${c.cap}</span>
            <div class="btn-row">
              ${refChipHtml(c.versos)}
              <span class="chip ${isRead ? "ok" : ""}" title="Precisão neste capítulo">${isRead ? "✓ Lido" : `Acerto: ${pct}`}</span>
            </div>
          </div>
          <h3 style="margin:2px 0 0;">${escapeHtml(c.titulo)}</h3>
          <p class="readable" style="margin:0;color:var(--text-soft);font-size:0.9rem;">${escapeHtml(c.resumo)}</p>
          <div class="chapter-destaque">${escapeHtml(c.destaque)}</div>
          ${c.contexto ? `<div class="muted" style="font-size:0.82rem;"><strong>Contexto:</strong> ${escapeHtml(c.contexto)}</div>` : ""}
          ${c.hebraico ? `<div class="hebrew-inline">${escapeHtml(c.hebraico)}</div>` : ""}
          <details class="trap-box">
            <summary>Ver pegadinha clássica</summary>
            <p>${escapeHtml(c.pegadinha)}</p>
          </details>
          <div class="btn-row" style="margin-top:auto;padding-top:6px;">
            <button type="button" class="btn btn-sm ${isRead ? "btn-ok" : ""}" data-toggle-read="${c.cap}">${isRead ? "✓ Lido" : "Marcar lido"}</button>
            <button type="button" class="btn btn-primary btn-sm" data-train-cap="${c.cap}">Treinar cap.</button>
            <button type="button" class="btn btn-sm" data-share-cap="${c.cap}" aria-label="Compartilhar resumo de 2 Reis ${c.cap}">Compartilhar</button>
          </div>
        </article>
      `;
    }).join("");

    $("chaptersGrid").querySelectorAll("[data-toggle-read]").forEach(btn => {
      btn.addEventListener("click", () => {
        const cap = Number(btn.dataset.toggleRead);
        const idx = state.readChapters.indexOf(cap);
        if (idx >= 0) {
          state.readChapters.splice(idx, 1);
          toast(`2 Reis ${cap} desmarcado.`);
        } else {
          state.readChapters.push(cap);
          if (!state.rewardedChapters.includes(cap)) {
            state.rewardedChapters.push(cap);
            addXp(25);
            toast(`2 Reis ${cap} concluído! +25 XP`);
          } else {
            toast(`2 Reis ${cap} marcado como lido.`);
          }
        }
        save();
        renderHero();
        renderTrilha();
      });
    });

    $("chaptersGrid").querySelectorAll("[data-train-cap]").forEach(btn => {
      btn.addEventListener("click", () => {
        ui.chapterFilter = btn.dataset.trainCap;
        ui.typeFilter = "all";
        ui.mcCustomMode = false;
        ui.mcPendingMs = [];
        ui.mcIdx = 0;
        ui.qMode = "mc";
        $("chapterFilter").value = ui.chapterFilter;
        $("typeFilter").value = "all";
        rebuildQuizQueues();
        switchTab("quiz", { preserveQuizQueue: true });
      });
    });

    $("chaptersGrid").querySelectorAll("[data-share-cap]").forEach(btn => {
      btn.addEventListener("click", () => {
        const c = CHAPTERS_SAFE.find(x => x.cap === Number(btn.dataset.shareCap));
        if (!c) return;
        shareContent({
          title: `2 Reis ${c.cap} — ${c.titulo} | Arena Eliseu`,
          text: `${c.resumo}\nNúmeros: ${c.destaque}\nPegadinha: ${c.pegadinha}`
        }, toast);
      });
    });
  }

  // ---------- Linha do Tempo ----------
  function renderTimeline() {
    document.querySelectorAll("[data-tl-filter]").forEach(b => {
      b.classList.toggle("active", b.dataset.tlFilter === ui.tlFilter);
    });
    const list = Data.LINHA_DO_TEMPO.filter(item => {
      if (ui.tlFilter === "scope") return item.inScope;
      if (ui.tlFilter === "ctx") return !item.inScope;
      return true;
    });
    $("timelineList").innerHTML = list.map(ev => `
      <article class="tl-item ${ev.inScope ? "" : "ctx"}">
        <div class="tl-meta">
          <span class="chip ${ev.inScope ? "gold" : "teal"}">${escapeHtml(ev.fase)}</span>
          ${refChipHtml(ev.ref)}
          <span class="chip">${escapeHtml(ev.local)}</span>
          ${!ev.inScope ? `<span class="chip">Contexto</span>` : ""}
        </div>
        <h4 class="tl-title">${ev.ordem}. ${escapeHtml(ev.titulo)}</h4>
        <p class="tl-desc readable">${escapeHtml(ev.resumo)}</p>
        <p class="tl-note">${escapeHtml(ev.nota)}</p>
      </article>
    `).join("");
  }

  // ---------- Mapa Esquemático SVG ----------
  function renderMap() {
    const layer = $("mapPinsLayer");
    if (!layer || !Array.isArray(Data.MAPA_LOCAIS) || !Data.MAPA_LOCAIS.length) return;
    layer.innerHTML = Data.MAPA_LOCAIS.map(loc => {
      const active = loc.id === ui.selectedMapId;
      const color = loc.tipo === "river"
        ? "var(--teal)"
        : loc.tipo === "ext" || loc.tipo === "ctx"
          ? "var(--muted)"
          : "var(--gold)";
      const labelAnchor = loc.x > 225 ? "end" : "start";
      const dx = loc.x > 225 ? -10 : 10;
      return `
        <g class="map-pin" data-map-id="${escapeHtml(loc.id)}" tabindex="0" role="button" aria-label="${escapeHtml(loc.nome)} — ${escapeHtml(loc.regiao)}">
          ${active ? `<circle cx="${loc.x}" cy="${loc.y}" r="13" fill="${color}" opacity="0.24"/>` : ""}
          <circle cx="${loc.x}" cy="${loc.y}" r="${active ? 7 : 5.5}" fill="${color}" stroke="var(--bg)" stroke-width="2"/>
          <text x="${loc.x + dx}" y="${loc.y + 3}" text-anchor="${labelAnchor}" fill="${active ? "var(--text)" : "var(--text-soft)"}" font-size="${active ? "10" : "8.6"}" font-weight="${active ? "800" : "600"}">${escapeHtml(loc.nome)}</text>
        </g>
      `;
    }).join("");

    layer.querySelectorAll("[data-map-id]").forEach(el => {
      const pick = () => {
        ui.selectedMapId = el.dataset.mapId;
        renderMap();
      };
      el.addEventListener("click", pick);
      el.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); }
      });
    });

    const selected = Data.MAPA_LOCAIS.find(l => l.id === ui.selectedMapId) || Data.MAPA_LOCAIS[0];
    if (!selected) return;
    $("mapDetailBox").innerHTML = `
      <span class="kicker">${escapeHtml(selected.regiao)}</span>
      <h3 style="margin:8px 0 4px;">${escapeHtml(selected.nome)}</h3>
      <p class="readable" style="margin:0 0 10px;color:var(--text-soft);">${escapeHtml(selected.resumo)}</p>
      <div class="hebrew-inline" style="margin-bottom:10px;"><strong>Nota histórica:</strong> ${escapeHtml(selected.nota)}</div>
      <div class="btn-row">${selected.refs.map(refChipHtml).join("")}</div>
    `;

    $("mapPlaceButtons").innerHTML = Data.MAPA_LOCAIS.map(l => `
      <button type="button" class="seg-btn ${l.id === ui.selectedMapId ? "active" : ""}" style="min-height:34px;padding:5px 11px;font-size:0.78rem;" data-pick-place="${escapeHtml(l.id)}">${escapeHtml(l.nome)}</button>
    `).join("");
    $("mapPlaceButtons").querySelectorAll("[data-pick-place]").forEach(b => {
      b.addEventListener("click", () => { ui.selectedMapId = b.dataset.pickPlace; renderMap(); });
    });
  }

  // ---------- Índice de Milagres & Modal ----------
  function renderMiracles() {
    $("miracleCountCaveat").textContent = Data.NOTA_CONTAGEM_MILAGRES;
    const cats = ["Todos", ...new Set(Data.MILAGRES.map(m => m.categoria))];
    $("miracleFilters").innerHTML = cats.map(cat => `
      <button type="button" class="seg-btn ${ui.miracleCat === cat ? "active" : ""}" data-mcat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
    `).join("");
    $("miracleFilters").querySelectorAll("[data-mcat]").forEach(b => {
      b.addEventListener("click", () => { ui.miracleCat = b.dataset.mcat; renderMiracles(); });
    });

    const filtered = ui.miracleCat === "Todos"
      ? Data.MILAGRES
      : Data.MILAGRES.filter(m => m.categoria === ui.miracleCat);
    $("miracleCountChip").textContent = `${filtered.length} ${filtered.length === 1 ? "estudo" : "estudos"}`;

    $("miraclesGrid").innerHTML = filtered.map(m => `
      <article class="chapter-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span class="chapter-num">Sinal #${escapeHtml(m.num)} • ${escapeHtml(m.categoria)}</span>
          ${!m.inScope ? `<span class="chip teal">Contexto final</span>` : `<span class="chip gold">2 Rs ${m.cap}</span>`}
        </div>
        <h3>${escapeHtml(m.title)}</h3>
        <p class="readable" style="margin:0;color:var(--text-soft);font-size:0.88rem;">${escapeHtml(m.textoBiblico)}</p>
        <div class="btn-row" style="margin-top:auto;padding-top:6px;justify-content:space-between;">
          ${refChipHtml(m.ref)}
          <button type="button" class="btn btn-primary btn-sm" data-open-miracle="${escapeHtml(m.id)}">Estudar episódio</button>
        </div>
      </article>
    `).join("");

    $("miraclesGrid").querySelectorAll("[data-open-miracle]").forEach(b => {
      b.addEventListener("click", () => openMiracleModal(b.dataset.openMiracle));
    });
  }

  function openMiracleModal(id) {
    const m = Data.MILAGRES.find(x => x.id === id);
    if (!m) return;
    lastFocusedEl = document.activeElement;
    $("miracleModalKicker").textContent = `Sinal #${m.num} • ${m.categoria} • ${m.ref}`;
    $("miracleModalTitle").textContent = m.title;
    $("miracleModalBody").innerHTML = `
      <div class="study-block">
        <h4>Texto bíblico (registro narrado)</h4>
        <p>${escapeHtml(m.textoBiblico)}</p>
      </div>
      <div class="study-block">
        <h4>Contexto histórico e cultural</h4>
        <p>${escapeHtml(m.contextoHistorico)}</p>
      </div>
      <div class="study-block" style="border-left:3px solid var(--gold);">
        <h4>Termo hebraico chave</h4>
        <p><span class="hebrew-glyph">${escapeHtml(m.hebraico.termo)}</span> — <strong><em>${escapeHtml(m.hebraico.translit)}</em></strong>: ${escapeHtml(m.hebraico.significado)}</p>
      </div>
      <div class="study-block">
        <h4>Paralelos bíblicos</h4>
        <p>${escapeHtml(m.paralelo)}</p>
      </div>
      <div class="study-block" style="border-left:3px solid var(--teal);">
        <h4>Interpretação teológica (reflexão editorial)</h4>
        <p>${escapeHtml(m.interpretacaoTeologica)}</p>
      </div>
      <div class="btn-row" style="margin:10px 0 14px;">
        <span class="muted" style="font-size:0.82rem;">Referências:</span>
        ${refChipHtml(m.ref)}
        ${m.refsCruzadas.map(refChipHtml).join("")}
      </div>
      <div class="btn-row" style="justify-content:space-between;">
        <button type="button" class="btn btn-sm" id="btnShareMiracle">Compartilhar estudo</button>
        ${m.inScope ? `<button type="button" class="btn btn-primary btn-sm" id="btnTrainMiracleCap">Treinar 2 Reis ${m.cap}</button>` : ""}
      </div>
    `;
    $("btnShareMiracle").addEventListener("click", () => {
      shareContent({
        title: `${m.title} (${m.ref}) | Arena Eliseu`,
        text: `${m.textoBiblico}\n\nHebraico: ${m.hebraico.translit} — ${m.hebraico.significado}`
      }, toast);
    });
    const trainBtn = $("btnTrainMiracleCap");
    if (trainBtn) {
      trainBtn.addEventListener("click", () => {
        closeModal("modalMiracle");
        ui.chapterFilter = String(m.cap);
        ui.typeFilter = "all";
        ui.mcCustomMode = false;
        ui.mcPendingMs = [];
        ui.mcIdx = 0;
        ui.qMode = "mc";
        $("chapterFilter").value = ui.chapterFilter;
        $("typeFilter").value = "all";
        rebuildQuizQueues();
        switchTab("quiz", { preserveQuizQueue: true });
      });
    }
    $("modalMiracle").classList.remove("hidden");
    $("btnCloseMiracle").focus();
  }

  // ---------- Elias × Eliseu ----------
  function renderComparativo() {
    $("compTableBody").innerHTML = Data.ELIAS_VS_ELISEU.map(row => `
      <tr>
        <td>${escapeHtml(row.criterio)}</td>
        <td>${escapeHtml(row.elias)}</td>
        <td>${escapeHtml(row.eliseu)}</td>
      </tr>
    `).join("");
  }

  // ---------- Personagens ----------
  function renderPersonagens() {
    const mapLabel = { all: "Todos", central: "Profetas", fe: "Fé e Serviço", discipulo: "Discípulos", reis: "Reis", nacoes: "Nações vizinhas" };
    const keys = ["all", "central", "fe", "discipulo", "reis", "nacoes"];
    $("charFilters").innerHTML = keys.map(k => `
      <button type="button" class="seg-btn ${ui.charCat === (k === "all" ? "Todos" : k) ? "active" : ""}" data-ccat="${k === "all" ? "Todos" : k}">${mapLabel[k]}</button>
    `).join("");
    $("charFilters").querySelectorAll("[data-ccat]").forEach(b => {
      b.addEventListener("click", () => { ui.charCat = b.dataset.ccat; renderPersonagens(); });
    });
    const list = ui.charCat === "Todos" ? Data.PERSONAGENS : Data.PERSONAGENS.filter(p => p.tipo === ui.charCat);
    $("charsGrid").innerHTML = list.map(p => `
      <article class="chapter-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span class="chapter-num">${escapeHtml(p.papel)}</span>
          <span class="chip teal">${escapeHtml(p.caps)}</span>
        </div>
        <h3>${escapeHtml(p.nome)}</h3>
        <p class="readable" style="margin:0;color:var(--text-soft);font-size:0.89rem;">${escapeHtml(p.resumo)}</p>
      </article>
    `).join("");
  }

  // ---------- Glossário & Hebraico ----------
  function renderGlossario() {
    const cats = ["Todos", ...new Set(Data.GLOSSARIO.map(g => g.categoria))];
    $("glossaryFilters").innerHTML = cats.map(c => `
      <button type="button" class="seg-btn ${ui.glossaryCat === c ? "active" : ""}" data-gcat="${escapeHtml(c)}">${escapeHtml(c)}</button>
    `).join("");
    $("glossaryFilters").querySelectorAll("[data-gcat]").forEach(b => {
      b.addEventListener("click", () => { ui.glossaryCat = b.dataset.gcat; renderGlossario(); });
    });
    const term = normText($("glossarySearch").value);
    const list = Data.GLOSSARIO.filter(g => {
      if (ui.glossaryCat !== "Todos" && g.categoria !== ui.glossaryCat) return false;
      if (!term) return true;
      return normText(`${g.termo} ${g.hebraico} ${g.def} ${g.categoria}`).includes(term);
    });
    $("glossaryGrid").innerHTML = list.length ? list.map(g => `
      <article class="chapter-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span class="chip gold">${escapeHtml(g.categoria)}</span>
          <span class="hebrew-glyph" style="font-size:0.95rem;">${escapeHtml(g.hebraico)}</span>
        </div>
        <h3>${escapeHtml(g.termo)}</h3>
        <p class="readable" style="margin:0;color:var(--text-soft);font-size:0.88rem;">${escapeHtml(g.def)}</p>
      </article>
    `).join("") : `<div class="muted">Nenhum termo encontrado para esse filtro.</div>`;
  }

  // ---------- Contexto Histórico ----------
  function renderContexto() {
    $("contextGrid").innerHTML = Data.CONTEXTO_HISTORICO.map(ctx => `
      <article class="chapter-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
          <span class="chip gold">${escapeHtml(ctx.tag)}</span>
          <span class="chip">${escapeHtml(ctx.periodo)}</span>
        </div>
        <h3>${escapeHtml(ctx.titulo)}</h3>
        <p class="readable" style="margin:0;color:var(--text);font-size:0.92rem;"><strong>${escapeHtml(ctx.resumo)}</strong></p>
        <p class="readable" style="margin:0;color:var(--text-soft);font-size:0.88rem;">${escapeHtml(ctx.detalhes)}</p>
        <div class="btn-row" style="margin-top:auto;padding-top:6px;">${ctx.refs.map(refChipHtml).join("")}</div>
      </article>
    `).join("");
  }

  // ---------- Modal de Referência Bíblica Clicável ----------
  function openRefModal(refText) {
    const info = Data.BIBLIA_REFS[refText];
    lastFocusedEl = document.activeElement;
    $("refModalTitle").textContent = refText;
    if (info) {
      $("refModalType").textContent = info.tipo || "Referência Bíblica";
      $("refModalBody").innerHTML = `
        <div class="study-block">
          <h4>${escapeHtml(info.titulo)}</h4>
          <p>${escapeHtml(info.resumo)}</p>
        </div>
        <p class="muted" style="font-size:0.82rem;margin:0 0 12px;">Nota: resumo editorial para estudo rápido. Confira o texto completo na sua Bíblia impressa ou aplicativo de confiança.</p>
        <div class="btn-row">
          <button type="button" class="btn btn-primary btn-sm" id="btnCopyRefText">Copiar referência</button>
        </div>
      `;
    } else {
      $("refModalType").textContent = "Passagem Bíblica";
      $("refModalBody").innerHTML = `
        <div class="study-block">
          <h4>Consulta direta</h4>
          <p>Passagem registrada nas Escrituras em <strong>${escapeHtml(refText)}</strong>. Abra na sua Bíblia (ARA, ACF ou NVI) para leitura contextual do capítulo.</p>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-primary btn-sm" id="btnCopyRefText">Copiar referência</button>
        </div>
      `;
    }
    $("btnCopyRefText").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(refText);
        toast(`Referência "${refText}" copiada!`);
      } catch (_) {
        toast(refText);
      }
    });
    $("modalRef").classList.remove("hidden");
    $("btnCloseRef").focus();
  }

  function closeModal(id) {
    const m = $(id);
    if (m) m.classList.add("hidden");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      try { lastFocusedEl.focus(); } catch (_) {}
    }
  }

  // ---------- Filtros de Capítulo Compartilhados ----------
  function populateChapterSelects() {
    const opts = `<option value="all">Todos os capítulos (${QUESTIONS_SAFE.length})</option>` +
      CHAPTERS_SAFE.map(c => {
        const count = QUESTIONS_SAFE.filter(q => q.cap === c.cap).length;
        return `<option value="${c.cap}">2 Reis ${c.cap} — ${escapeHtml(c.titulo)} (${count})</option>`;
      }).join("");
    $("chapterFilter").innerHTML = opts;
    $("errChapterFilter").innerHTML = `<option value="all">Todos os capítulos</option>` +
      CHAPTERS_SAFE.map(c => `<option value="${c.cap}">2 Reis ${c.cap}</option>`).join("");
  }

  // ---------- QUIZ / CURTA / CARDS ----------
  function rebuildQuizQueues(keepOrder = false, opts = {}) {
    const { mcOnly = false, shortOnly = false, cardsOnly = false, skipMc = false } = opts;
    const cap = ui.chapterFilter;
    const type = ui.typeFilter;
    const doMc = !skipMc && (mcOnly || (!shortOnly && !cardsOnly));
    const doShort = shortOnly || (!mcOnly && !cardsOnly);
    const doCards = cardsOnly || (!mcOnly && !shortOnly);

    if (doMc) {
      let qs = QUESTIONS_SAFE.filter(q => cap === "all" || String(q.cap) === cap);
      if (type !== "all") qs = qs.filter(q => q.tipo === type);
      ui.mcQueue = keepOrder ? ui.mcQueue.filter(q => qs.some(x => x.id === q.id)) : qs;
      ui.mcPendingMs = [];
      if (ui.mcIdx >= ui.mcQueue.length) ui.mcIdx = 0;
    }

    if (doShort) {
      ui.shortQueue = SHORT_SAFE.filter(s => cap === "all" || String(s.cap) === cap);
      if (ui.shortIdx >= ui.shortQueue.length) ui.shortIdx = 0;
    }

    if (doCards) {
      const baseCards = ui.cardSrc === "fast"
        ? FAST_SAFE.filter(c => cap === "all" || String(c.cap) === cap)
        : QUESTIONS_SAFE.filter(q => cap === "all" || String(q.cap) === cap).map(q => ({
            id: `Q_${q.id}`, cap: q.cap, front: q.q, back: formatCorrectText(q), ref: q.ref
          }));
      ui.cardQueue = baseCards;
      if (ui.cardIdx >= ui.cardQueue.length) ui.cardIdx = 0;
    }

    ui.quizInitialized = true;
  }

  function formatCorrectText(q) {
    if (Array.isArray(q.ans)) return q.ans.map(i => q.opts[i]).join("; ");
    return q.opts[q.ans];
  }

  function getDisplayOrder(q) {
    if (q.tipo === "VF" || !state.shuffleOpts) {
      return q.opts.map((_, i) => i);
    }
    if (!ui.mcOptOrder[q.id]) {
      ui.mcOptOrder[q.id] = shuffle(q.opts.map((_, i) => i));
    }
    return ui.mcOptOrder[q.id];
  }

  function renderQuizMode() {
    document.querySelectorAll("[data-qmode]").forEach(b => {
      b.classList.toggle("active", b.dataset.qmode === ui.qMode);
    });
    const isMc = ui.qMode === "mc";
    const isShort = ui.qMode === "short";
    const isCards = ui.qMode === "cards";

    // Esconde filtro de tipo e embaralhar A-D fora do modo Quiz
    $("typeFilterWrap").classList.toggle("hidden", !isMc);
    $("shuffleOptsWrap").classList.toggle("hidden", !isMc);

    $("panelMc").classList.toggle("hidden", !isMc);
    $("panelShort").classList.toggle("hidden", !isShort);
    $("panelCards").classList.toggle("hidden", !isCards);

    if (isMc) renderMc();
    if (isShort) renderShort();
    if (isCards) renderCard(true);
  }

  function renderMc() {
    const q = ui.mcQueue[ui.mcIdx];
    if (!q) {
      $("mcMeta").innerHTML = "";
      $("mcCounter").textContent = "0 / 0";
      $("mcQuestion").textContent = "Nenhuma questão para este filtro.";
      $("mcOpts").innerHTML = "";
      $("mcFeedback").classList.add("hidden");
      $("mcMsBanner").classList.add("hidden");
      $("btnMcConfirmMs").classList.add("hidden");
      $("btnMcPrev").disabled = true;
      $("btnMcNext").disabled = true;
      return;
    }
    const letters = ["A", "B", "C", "D", "E"];
    $("mcMeta").innerHTML = `
      <span class="chip gold">${escapeHtml(q.id)} • ${escapeHtml(q.tipo)}</span>
      <span class="chip">2 Reis ${q.cap}</span>
      ${ui.mcAnswered[q.id] ? refChipHtml(q.ref) : ""}
    `;
    $("mcCounter").textContent = `${ui.mcIdx + 1} / ${ui.mcQueue.length}`;
    $("mcQuestion").textContent = q.q;
    $("mcMsBanner").classList.toggle("hidden", q.tipo !== "MS");

    const order = getDisplayOrder(q);
    const ansRecord = ui.mcAnswered[q.id];
    const correctSet = new Set(Array.isArray(q.ans) ? q.ans : [q.ans]);

    $("mcOpts").innerHTML = order.map((origIdx, dispIdx) => {
      const classes = ["opt-btn"];
      if (!ansRecord && q.tipo === "MS" && ui.mcPendingMs.includes(origIdx)) classes.push("selected");
      if (ansRecord) {
        if (correctSet.has(origIdx)) classes.push("correct");
        else if (ansRecord.chosen.includes(origIdx)) classes.push("wrong");
      }
      return `
        <button type="button" class="${classes.join(" ")}" data-orig-idx="${origIdx}" ${ansRecord ? "disabled" : ""}>
          <span class="opt-key">${letters[dispIdx]}</span>
          <span>${escapeHtml(q.opts[origIdx])}</span>
        </button>
      `;
    }).join("");

    $("mcOpts").querySelectorAll("[data-orig-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.origIdx);
        if (q.tipo === "MS") {
          const p = ui.mcPendingMs.indexOf(idx);
          if (p >= 0) ui.mcPendingMs.splice(p, 1);
          else ui.mcPendingMs.push(idx);
          renderMc();
        } else {
          submitMcAnswer(q, [idx]);
        }
      });
    });

    $("btnMcConfirmMs").classList.toggle("hidden", !(q.tipo === "MS" && !ansRecord));
    $("btnMcConfirmMs").disabled = ui.mcPendingMs.length === 0;

    const fb = $("mcFeedback");
    if (ansRecord) {
      fb.classList.remove("hidden", "ok", "bad");
      fb.classList.add(ansRecord.ok ? "ok" : "bad");
      fb.innerHTML = `<strong>${ansRecord.ok ? "Correto! +10 XP" : "Registrado em Erros."}</strong> ${refChipHtml(q.ref)} — ${escapeHtml(q.exp)}`;
    } else {
      fb.classList.add("hidden");
    }

    $("btnMcPrev").disabled = ui.mcIdx <= 0;
    $("btnMcNext").disabled = ui.mcIdx >= ui.mcQueue.length - 1;
  }

  function recordOutcome(q, isOk, inExam = false, skipSave = false) {
    state.attempts++;
    recordStudyDay(1);
    if (!state.chapterStats[q.cap]) state.chapterStats[q.cap] = { hits: 0, attempts: 0 };
    state.chapterStats[q.cap].attempts++;

    if (isOk) {
      state.hits++;
      state.chapterStats[q.cap].hits++;
      state.streak++;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
      const errIdx = state.errors.indexOf(q.id);
      if (errIdx >= 0) state.errors.splice(errIdx, 1);
      if (!inExam) addXp(10);
      if (!skipSave) vibrate(25, state.vibrateOn);
    } else {
      state.streak = 0;
      if (!state.errors.includes(q.id)) state.errors.push(q.id);
      if (!skipSave) vibrate([40, 30, 40], state.vibrateOn);
    }
    if (!skipSave) {
      save();
      renderHero();
    }
  }

  function submitMcAnswer(q, chosenArr) {
    if (!q || ui.mcAnswered[q.id]) return;
    const expected = Array.isArray(q.ans) ? [...q.ans].sort((a, b) => a - b) : [q.ans];
    const got = [...new Set(chosenArr)].sort((a, b) => a - b);
    const ok = expected.length === got.length && expected.every((v, i) => v === got[i]);
    ui.mcAnswered[q.id] = { chosen: got, ok };
    ui.mcPendingMs = [];
    recordOutcome(q, ok, false);
    renderMc();
  }

  function renderShort() {
    const s = ui.shortQueue[ui.shortIdx];
    if (!s) {
      $("shortMeta").innerHTML = "";
      $("shortCounter").textContent = "0 / 0";
      $("shortQuestion").textContent = "Nenhum desafio neste capítulo.";
      $("shortInput").value = "";
      $("shortFeedback").classList.add("hidden");
      $("btnShortPrev").disabled = true;
      $("btnShortNext").disabled = true;
      return;
    }
    $("shortMeta").innerHTML = `<span class="chip gold">${escapeHtml(s.id)}</span><span class="chip">2 Reis ${s.cap}</span>`;
    $("shortCounter").textContent = `${ui.shortIdx + 1} / ${ui.shortQueue.length}`;
    $("shortQuestion").textContent = s.q;
    $("shortInput").value = "";
    const fb = $("shortFeedback");
    if (ui.shortRevealed[s.id]) {
      fb.classList.remove("hidden", "bad");
      fb.classList.add("ok");
      fb.innerHTML = `<strong>Resposta:</strong> ${escapeHtml(s.answers[0])} ${refChipHtml(s.ref)}`;
    } else {
      fb.classList.add("hidden");
    }
    $("btnShortPrev").disabled = ui.shortIdx <= 0;
    $("btnShortNext").disabled = ui.shortIdx >= ui.shortQueue.length - 1;
  }

  function checkShortAnswer(e) {
    e.preventDefault();
    const s = ui.shortQueue[ui.shortIdx];
    if (!s) return;
    const raw = $("shortInput").value.trim();
    const norm = normText(raw);
    const fb = $("shortFeedback");
    if (!norm) {
      toast("Digite sua resposta primeiro.");
      return;
    }
    const ok = s.answers.some(ans => {
      const target = normText(ans);
      if (norm === target) return true;
      return target.length >= 4 && editDistance(norm, target) <= 1;
    });
    fb.classList.remove("hidden", "ok", "bad");
    if (ok) {
      const firstWin = !ui.shortRevealed[s.id];
      fb.classList.add("ok");
      fb.innerHTML = firstWin
        ? `<strong>Excelente! +8 XP.</strong> Resposta correta: ${escapeHtml(s.answers[0])} ${refChipHtml(s.ref)}`
        : `<strong>Excelente!</strong> (XP já contabilizado ou resposta já revelada.) Resposta correta: ${escapeHtml(s.answers[0])} ${refChipHtml(s.ref)}`;
      if (firstWin) {
        ui.shortRevealed[s.id] = true;
        recordStudyDay(1);
        addXp(8);
        save();
        renderHero();
      }
      vibrate(25, state.vibrateOn);
    } else {
      fb.classList.add("bad");
      fb.innerHTML = `Não bateu com o texto bíblico. Tente novamente ou toque em <strong>Revelar resposta</strong>.`;
      vibrate([35, 30, 35], state.vibrateOn);
    }
  }

  function getCardSrs(cardId) {
    return state.srs[cardId] || { box: 1, nextDue: 0 };
  }

  function renderCard(instantReset = false) {
    const c = ui.cardQueue[ui.cardIdx];
    const dueCount = ui.cardQueue.filter(x => getCardSrs(x.id).nextDue <= Date.now()).length;
    $("cardDueChip").textContent = `${dueCount} p/ hoje`;
    $("cardSrcFast").classList.toggle("active", ui.cardSrc === "fast");
    $("cardSrcQuiz").classList.toggle("active", ui.cardSrc === "quiz");

    const cardEl = $("fcCard");
    if (instantReset) {
      cardEl.classList.add("no-anim");
      ui.cardFlipped = false;
      cardEl.classList.remove("flipped");
      void cardEl.offsetWidth;
      cardEl.classList.remove("no-anim");
    }

    if (!c) {
      $("cardCounter").textContent = "0 / 0";
      $("fcFrontMeta").innerHTML = "";
      $("fcFrontText").textContent = "Sem flashcards para este filtro.";
      $("fcBackText").textContent = "";
      $("fcBackRef").innerHTML = "";
      $("btnCardPrev").disabled = true;
      $("btnCardNext").disabled = true;
      return;
    }
    const srs = getCardSrs(c.id);
    $("cardCounter").textContent = `${ui.cardIdx + 1} / ${ui.cardQueue.length}`;
    $("fcFrontMeta").innerHTML = `<span class="chip">2 Reis ${c.cap}</span><span class="chip gold">Caixa ${srs.box}</span>`;
    $("fcFrontText").textContent = c.front;
    $("fcBackText").textContent = c.back;
    $("fcBackRef").innerHTML = c.ref ? refChipHtml(c.ref) : "";
    $("btnCardPrev").disabled = ui.cardIdx <= 0;
    $("btnCardNext").disabled = ui.cardIdx >= ui.cardQueue.length - 1;
  }

  function gradeCard(grade) {
    const c = ui.cardQueue[ui.cardIdx];
    if (!c) return;
    const now = Date.now();
    const cur = getCardSrs(c.id);
    const curBox = Math.max(1, Math.min(4, Number(cur.box) || 1));
    const wasDue = (Number(cur.nextDue) || 0) <= now;
    let changed = true;

    if (grade === "again") {
      state.srs[c.id] = { box: 1, nextDue: now + 5 * 60000 };
      toast("Voltou para a Caixa 1.");
    } else if (grade === "hard") {
      state.srs[c.id] = { box: curBox, nextDue: now + 30 * 60000 };
      toast("Agendado para revisar em breve.");
    } else {
      if (!wasDue) {
        changed = false;
        toast("Revisão adiantada: este cartão ainda não venceu (sem XP extra).");
      } else {
        const nextBox = Math.min(4, curBox + 1);
        const intervals = [0, 1, 3, 7, 14];
        state.srs[c.id] = { box: nextBox, nextDue: now + intervals[nextBox] * DAY_MS };
        addXp(5);
        recordStudyDay(0);
        toast(curBox < 4
          ? `Subiu p/ Caixa ${nextBox}! (+5 XP)`
          : "Revisão da Caixa 4 concluída! (+5 XP)");
      }
    }
    if (changed) {
      save();
      renderHero();
    }
    if (ui.cardIdx < ui.cardQueue.length - 1) ui.cardIdx++;
    renderCard(true);
  }

  // ---------- JOGO: Fato × Capítulo & Ordem Cronológica ----------
  function getPairElapsedMs() {
    return ui.pairElapsedMs + (ui.pairStartMs !== null ? Math.max(0, Date.now() - ui.pairStartMs) : 0);
  }

  function pausePairClock() {
    clearTimeout(ui.pairMismatchTimer);
    ui.pairMismatchTimer = null;
    clearInterval(ui.pairTick);
    ui.pairTick = null;
    ui.pairSelectedLeft = null;
    ui.pairSelectedRight = null;
    if (ui.pairStartMs !== null && !ui.pairCompleted) {
      ui.pairElapsedMs += Math.max(0, Date.now() - ui.pairStartMs);
      ui.pairStartMs = null;
    }
    const timerChip = $("pairTimerChip");
    if (timerChip) timerChip.textContent = formatSec(getPairElapsedMs() / 1000);
  }

  function resumePairClockIfActive() {
    if (ui.pairCompleted || ui.pairElapsedMs <= 0) return;
    if (ui.pairStartMs !== null) return;
    ensurePairClock();
  }

  function initPairRound(roundIdx, notify = false) {
    if (!PAIRS_SAFE.length) return;
    clearTimeout(ui.pairMismatchTimer);
    ui.pairMismatchTimer = null;
    ui.pairRound = (roundIdx + PAIRS_SAFE.length) % PAIRS_SAFE.length;
    const pairs = PAIRS_SAFE[ui.pairRound];
    if (!Array.isArray(pairs) || !pairs.length) return;
    ui.pairSelectedLeft = null;
    ui.pairSelectedRight = null;
    ui.pairMatched = new Set();
    ui.pairErrors = 0;
    ui.pairLeftOrder = shuffle(pairs.map((p, i) => ({ i, text: p[0] })));
    ui.pairRightOrder = shuffle(pairs.map((p, i) => ({ i, text: p[1] })));
    ui.pairStartMs = null;
    ui.pairElapsedMs = 0;
    ui.pairCompleted = false;
    clearInterval(ui.pairTick);
    ui.pairTick = null;
    $("pairTimerChip").textContent = "00:00";
    renderPairBoard();
    if (notify) toast(`Rodada ${ui.pairRound + 1} pronta!`);
  }

  function renderPairBoard() {
    const pairs = PAIRS_SAFE[ui.pairRound] || [];
    $("pairRoundChip").textContent = `Rodada ${ui.pairRound + 1} / ${PAIRS_SAFE.length}`;
    $("pairScoreChip").textContent = `Pares: ${ui.pairMatched.size}/${pairs.length}`;
    $("pairErrChip").textContent = `Erros: ${ui.pairErrors}`;
    const best = state.bestRoundSec[ui.pairRound];
    $("pairBestChip").textContent = best ? `Recorde: ${formatSec(best)}` : "Recorde: —";

    const rows = [];
    for (let r = 0; r < pairs.length; r++) {
      const L = ui.pairLeftOrder[r];
      const R = ui.pairRightOrder[r];
      if (!L || !R) continue;
      rows.push(`
        <button type="button" class="tile ${ui.pairMatched.has(L.i) ? "matched" : ""} ${ui.pairSelectedLeft === L.i ? "selected" : ""}" data-left="${L.i}" ${ui.pairMatched.has(L.i) ? "disabled" : ""}>${escapeHtml(L.text)}</button>
        <button type="button" class="tile ${ui.pairMatched.has(R.i) ? "matched" : ""} ${ui.pairSelectedRight === R.i ? "selected" : ""}" data-right="${R.i}" ${ui.pairMatched.has(R.i) ? "disabled" : ""}>${escapeHtml(R.text)}</button>
      `);
    }
    $("pairGrid").innerHTML = rows.join("");

    $("pairGrid").querySelectorAll("[data-left]").forEach(b => {
      b.addEventListener("click", () => {
        if (ui.pairMismatchTimer) return;
        ensurePairClock();
        const i = Number(b.dataset.left);
        ui.pairSelectedLeft = ui.pairSelectedLeft === i ? null : i;
        checkPairMatch();
      });
    });
    $("pairGrid").querySelectorAll("[data-right]").forEach(b => {
      b.addEventListener("click", () => {
        if (ui.pairMismatchTimer) return;
        ensurePairClock();
        const i = Number(b.dataset.right);
        ui.pairSelectedRight = ui.pairSelectedRight === i ? null : i;
        checkPairMatch();
      });
    });
  }

  function ensurePairClock() {
    if (ui.pairCompleted || ui.pairStartMs !== null) return;
    ui.pairStartMs = Date.now();
    clearInterval(ui.pairTick);
    const tick = () => {
      if (ui.pairStartMs === null) return;
      $("pairTimerChip").textContent = formatSec(getPairElapsedMs() / 1000);
    };
    tick();
    ui.pairTick = setInterval(tick, 500);
  }

  function checkPairMatch() {
    if (ui.pairSelectedLeft === null || ui.pairSelectedRight === null) {
      renderPairBoard();
      return;
    }
    const leftI = ui.pairSelectedLeft;
    const rightI = ui.pairSelectedRight;
    if (ui.pairMatched.has(leftI) || ui.pairMatched.has(rightI)) {
      ui.pairSelectedLeft = null;
      ui.pairSelectedRight = null;
      renderPairBoard();
      return;
    }
    if (leftI === rightI) {
      ui.pairMatched.add(leftI);
      ui.pairSelectedLeft = null;
      ui.pairSelectedRight = null;
      vibrate(20, state.vibrateOn);
      const total = PAIRS_SAFE[ui.pairRound].length;
      if (ui.pairMatched.size === total && !ui.pairCompleted) {
        ui.pairCompleted = true;
        const totalMs = getPairElapsedMs();
        clearInterval(ui.pairTick);
        ui.pairTick = null;
        ui.pairStartMs = null;
        ui.pairElapsedMs = 0;
        const sec = Math.max(1, Math.round(totalMs / 1000));
        $("pairTimerChip").textContent = formatSec(sec);
        state.gameWins++;
        if (!state.bestRoundSec[ui.pairRound] || sec < state.bestRoundSec[ui.pairRound]) {
          state.bestRoundSec[ui.pairRound] = sec;
        }
        if (state.bestGameSec === null || sec < state.bestGameSec) state.bestGameSec = sec;
        const today = todayKey();
        const key = `${today}_r${ui.pairRound}`;
        if (!state.gameRewardDay) state.gameRewardDay = {};
        const firstToday = !state.gameRewardDay[key];
        const pairXp = total * 10;
        const bonusXp = firstToday ? 30 : 0;
        if (firstToday) state.gameRewardDay[key] = true;
        addXp(pairXp + bonusXp);
        save();
        renderHero();
        toast(firstToday
          ? `Rodada concluída (${formatSec(sec)})! +${pairXp + bonusXp} XP (${pairXp} pares + ${bonusXp} bônus)`
          : `Rodada concluída (${formatSec(sec)})! +${pairXp} XP pelos pares`);
      }
      renderPairBoard();
    } else {
      ui.pairErrors++;
      vibrate([35, 30, 35], state.vibrateOn);
      renderPairBoard();
      const lEl = $("pairGrid").querySelector(`[data-left="${leftI}"]`);
      const rEl = $("pairGrid").querySelector(`[data-right="${rightI}"]`);
      if (lEl) lEl.classList.add("wrong");
      if (rEl) rEl.classList.add("wrong");
      clearTimeout(ui.pairMismatchTimer);
      ui.pairMismatchTimer = setTimeout(() => {
        ui.pairMismatchTimer = null;
        ui.pairSelectedLeft = null;
        ui.pairSelectedRight = null;
        renderPairBoard();
      }, 320);
    }
  }

  // Mini-jogo: Ordem Cronológica
  function initChronoRound(idx) {
    if (!Array.isArray(Data.ORDEM_CRONOLOGICA_ROUNDS) || !Data.ORDEM_CRONOLOGICA_ROUNDS.length) return;
    ui.chronoRound = (idx + Data.ORDEM_CRONOLOGICA_ROUNDS.length) % Data.ORDEM_CRONOLOGICA_ROUNDS.length;
    const round = Data.ORDEM_CRONOLOGICA_ROUNDS[ui.chronoRound];
    ui.chronoOrder = shuffle(round.items.map((it, i) => ({ origIdx: i, ...it })));
    if (ui.chronoOrder.length >= 2 && ui.chronoOrder.every((it, i) => it.origIdx === i)) {
      [ui.chronoOrder[0], ui.chronoOrder[1]] = [ui.chronoOrder[1], ui.chronoOrder[0]];
    }
    ui.chronoChecked = null;
    ui.chronoAttemptWon = false;
    $("chronoFeedback").classList.add("hidden");
    renderChrono();
  }

  function renderChrono() {
    const round = Data.ORDEM_CRONOLOGICA_ROUNDS[ui.chronoRound];
    $("chronoTitle").textContent = round.titulo;
    $("chronoDesc").textContent = round.desc;
    $("chronoRoundChip").textContent = `Rodada ${ui.chronoRound + 1} / ${Data.ORDEM_CRONOLOGICA_ROUNDS.length}`;
    $("chronoList").innerHTML = ui.chronoOrder.map((item, i) => {
      const cls = ui.chronoChecked
        ? (item.origIdx === i ? "ok" : "bad")
        : "";
      return `
        <div class="chrono-item ${cls}">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span class="chrono-num">${i + 1}</span>
            <div style="min-width:0;">
              <div style="font-weight:600;font-size:0.9rem;">${escapeHtml(item.label)}</div>
              ${ui.chronoChecked ? refChipHtml(item.ref) : ""}
            </div>
          </div>
          <div class="chrono-actions">
            <button type="button" class="icon-btn" data-move-up="${i}" aria-label="Mover para cima" ${i === 0 ? "disabled" : ""}>↑</button>
            <button type="button" class="icon-btn" data-move-down="${i}" aria-label="Mover para baixo" ${i === ui.chronoOrder.length - 1 ? "disabled" : ""}>↓</button>
          </div>
        </div>
      `;
    }).join("");

    $("chronoList").querySelectorAll("[data-move-up]").forEach(b => {
      b.addEventListener("click", () => {
        const i = Number(b.dataset.moveUp);
        if (i <= 0) return;
        [ui.chronoOrder[i - 1], ui.chronoOrder[i]] = [ui.chronoOrder[i], ui.chronoOrder[i - 1]];
        ui.chronoChecked = null;
        renderChrono();
      });
    });
    $("chronoList").querySelectorAll("[data-move-down]").forEach(b => {
      b.addEventListener("click", () => {
        const i = Number(b.dataset.moveDown);
        if (i >= ui.chronoOrder.length - 1) return;
        [ui.chronoOrder[i + 1], ui.chronoOrder[i]] = [ui.chronoOrder[i], ui.chronoOrder[i + 1]];
        ui.chronoChecked = null;
        renderChrono();
      });
    });
  }

  function checkChronoOrder() {
    ui.chronoChecked = true;
    const hits = ui.chronoOrder.filter((it, i) => it.origIdx === i).length;
    const total = ui.chronoOrder.length;
    const fb = $("chronoFeedback");
    fb.classList.remove("hidden", "ok", "bad");
    if (hits === total) {
      fb.classList.add("ok");
      const today = todayKey();
      const chronoKey = `${today}_c${ui.chronoRound}`;
      const alreadyRewardedToday = Boolean(state.gameRewardDay && state.gameRewardDay[chronoKey]) || ui.chronoDailyRewarded.has(chronoKey);
      if (!ui.chronoAttemptWon) {
        ui.chronoAttemptWon = true;
        state.chronoWins++;
        if (!alreadyRewardedToday) {
          if (!state.gameRewardDay) state.gameRewardDay = {};
          state.gameRewardDay[chronoKey] = true;
          ui.chronoDailyRewarded.add(chronoKey);
          addXp(25);
          fb.innerHTML = `<strong>Perfeito! ${hits}/${total} na ordem correta (+25 XP).</strong>`;
        } else {
          fb.innerHTML = `<strong>Perfeito! ${hits}/${total} na ordem correta.</strong> (Bônus diário de +25 XP desta rodada já resgatado hoje.)`;
        }
        save();
        renderHero();
      } else {
        fb.innerHTML = `<strong>Ordem correta! ${hits}/${total}.</strong> Esta rodada já foi contabilizada — avance ou embaralhe para treinar novamente.`;
      }
    } else {
      fb.classList.add("bad");
      fb.innerHTML = `Você acertou <strong>${hits}/${total}</strong> posições. Os itens em vermelho estão fora de ordem — confira as referências e ajuste com ↑ / ↓.`;
    }
    renderChrono();
  }

  // ---------- PROVA: Simulado Cronometrado & Timer Livre ----------
  function renderExamArea() {
    document.querySelectorAll("[data-pmode]").forEach(b => {
      b.classList.toggle("active", b.dataset.pmode === ui.provaMode);
    });
    $("paneExam").classList.toggle("hidden", ui.provaMode !== "exam");
    $("paneTimer").classList.toggle("hidden", ui.provaMode !== "timer");

    if (ui.provaMode === "timer") {
      syncFreeClockUi();
      return;
    }

    const hasValidActive = sanitizeActiveExam();
    const active = hasValidActive ? state.activeExam : null;
    $("btnResumeExam").classList.toggle("hidden", !active);

    if (active) {
      $("examSetup").classList.add("hidden");
      $("examResult").classList.add("hidden");
      $("examActive").classList.remove("hidden");
      startExamClockLoop();
      if (state.activeExam) renderActiveExamQ();
    } else if (ui.examResult) {
      $("examSetup").classList.add("hidden");
      $("examActive").classList.add("hidden");
      $("examResult").classList.remove("hidden");
      renderExamResult();
    } else {
      $("examSetup").classList.remove("hidden");
      $("examActive").classList.add("hidden");
      $("examResult").classList.add("hidden");
    }
  }

  function sanitizeActiveExam() {
    const ex = state.activeExam;
    if (!ex || !Array.isArray(ex.qIds)) {
      if (state.activeExam) {
        state.activeExam = null;
        save();
      }
      return false;
    }
    const validIds = ex.qIds.filter(id => qById.has(id));
    if (!validIds.length) {
      clearInterval(ui.examClockTick);
      ui.examClockTick = null;
      state.activeExam = null;
      save();
      toast("Simulado anterior encerrado: as questões salvas não existem mais no banco atual.");
      return false;
    }
    let changed = validIds.length !== ex.qIds.length;
    if (changed) ex.qIds = validIds;
    const maxIdx = validIds.length - 1;
    const curIdx = Number.isInteger(ex.idx) ? ex.idx : 0;
    if (curIdx < 0 || curIdx > maxIdx) {
      ex.idx = Math.max(0, Math.min(maxIdx, curIdx));
      changed = true;
    }
    if (!ex.answers || typeof ex.answers !== "object") { ex.answers = {}; changed = true; }
    if (!Array.isArray(ex.flags)) { ex.flags = []; changed = true; }
    if (!ex.optOrders || typeof ex.optOrders !== "object") { ex.optOrders = {}; changed = true; }
    if (!Number.isFinite(Number(ex.startedAt))) { ex.startedAt = Date.now(); changed = true; }
    if (!Number.isFinite(Number(ex.endAt))) { ex.endAt = Date.now() + validIds.length * 90 * 1000; changed = true; }
    if (changed) save();
    return true;
  }

  function startNewExam() {
    if (!QUESTIONS_SAFE.length) {
      toast("Nenhuma questão carregada para iniciar o simulado.");
      return;
    }
    const pool = shuffle(QUESTIONS_SAFE).slice(0, Math.min(ui.examSize, QUESTIONS_SAFE.length));
    const limitSec = pool.length * 90;
    state.activeExam = {
      qIds: pool.map(q => q.id),
      idx: 0,
      answers: {},
      flags: [],
      optOrders: {},
      startedAt: Date.now(),
      endAt: Date.now() + limitSec * 1000
    };
    pool.forEach(q => {
      state.activeExam.optOrders[q.id] = q.tipo === "VF" ? q.opts.map((_, i) => i) : shuffle(q.opts.map((_, i) => i));
    });
    ui.examResult = null;
    save();
    renderExamArea();
  }

  function startExamClockLoop() {
    clearInterval(ui.examClockTick);
    ui.examClockTick = null;
    if (!sanitizeActiveExam()) return;
    const update = () => {
      const ex = state.activeExam;
      if (!ex) {
        clearInterval(ui.examClockTick);
        ui.examClockTick = null;
        return;
      }
      const left = Math.max(0, Math.ceil((ex.endAt - Date.now()) / 1000));
      $("examClock").textContent = formatSec(left);
      if (left <= 0) {
        clearInterval(ui.examClockTick);
        ui.examClockTick = null;
        finishExam(true);
      }
    };
    update();
    if (state.activeExam) {
      ui.examClockTick = setInterval(update, 1000);
    }
  }

  function renderActiveExamQ() {
    if (!sanitizeActiveExam()) {
      renderExamArea();
      return;
    }
    const ex = state.activeExam;
    const q = qById.get(ex.qIds[ex.idx]);
    if (!q) {
      renderExamArea();
      return;
    }
    const letters = ["A", "B", "C", "D", "E"];
    $("examDots").innerHTML = ex.qIds.map((id, i) => {
      const cls = ["q-dot"];
      if (i === ex.idx) cls.push("cur");
      if (ex.answers[id] && ex.answers[id].length) cls.push("answered");
      if (ex.flags.includes(id)) cls.push("flagged");
      return `<button type="button" class="${cls.join(" ")}" data-dot="${i}">${i + 1}</button>`;
    }).join("");
    $("examDots").querySelectorAll("[data-dot]").forEach(b => {
      b.addEventListener("click", () => { ex.idx = Number(b.dataset.dot); save(); renderActiveExamQ(); });
    });

    $("examQMeta").textContent = `Questão ${ex.idx + 1} de ${ex.qIds.length} • 2 Reis ${q.cap} • ${q.tipo}`;
    $("examQPos").textContent = ex.flags.includes(q.id) ? "⚑ Marcada" : "";
    $("btnExamFlag").textContent = ex.flags.includes(q.id) ? "Desmarcar revisão" : "Marcar p/ revisar";
    $("examMsBanner").classList.toggle("hidden", q.tipo !== "MS");
    $("examQText").textContent = q.q;

    const chosen = ex.answers[q.id] || [];
    const rawOrder = ex.optOrders[q.id];
    const order = Array.isArray(rawOrder) && rawOrder.length === q.opts.length && rawOrder.every(i => Number.isInteger(i) && i >= 0 && i < q.opts.length)
      ? rawOrder
      : q.opts.map((_, i) => i);
    $("examOpts").innerHTML = order.map((origIdx, dispIdx) => `
      <button type="button" class="opt-btn ${chosen.includes(origIdx) ? "selected" : ""}" data-eopt="${origIdx}">
        <span class="opt-key">${letters[dispIdx]}</span>
        <span>${escapeHtml(q.opts[origIdx])}</span>
      </button>
    `).join("");

    $("examOpts").querySelectorAll("[data-eopt]").forEach(b => {
      b.addEventListener("click", () => {
        const orig = Number(b.dataset.eopt);
        if (q.tipo === "MS") {
          const cur = ex.answers[q.id] ? [...ex.answers[q.id]] : [];
          const p = cur.indexOf(orig);
          if (p >= 0) cur.splice(p, 1);
          else cur.push(orig);
          ex.answers[q.id] = cur;
        } else {
          ex.answers[q.id] = [orig];
        }
        save();
        renderActiveExamQ();
      });
    });

    $("btnExamPrev").disabled = ex.idx <= 0;
    $("btnExamNext").disabled = ex.idx >= ex.qIds.length - 1;
  }

  function finishExam(auto = false) {
    const ex = state.activeExam;
    if (!ex) return;
    clearInterval(ui.examClockTick);
    const elapsed = Math.max(1, Math.round((Date.now() - ex.startedAt) / 1000));
    let hits = 0;
    const validQuestions = ex.qIds.map(id => qById.get(id)).filter(Boolean);
    const details = validQuestions.map((q, idx) => {
      const expected = Array.isArray(q.ans) ? [...q.ans].sort((a, b) => a - b) : [q.ans];
      const got = [...new Set((ex.answers[q.id] || []).filter(i => Number.isInteger(i) && i >= 0 && i < q.opts.length))].sort((a, b) => a - b);
      const ok = expected.length === got.length && expected.every((v, i) => v === got[i]);
      if (ok) hits++;
      recordOutcome(q, ok, true, true);
      return { origNum: idx + 1, q, got, ok };
    });
    const total = details.length;
    const grade = total > 0 ? Number(((hits / total) * 10).toFixed(1)) : 0;
    const bonusXp = Math.max(20, hits * 10);
    addXp(bonusXp);
    state.examHistory.unshift({
      date: todayKey(),
      hits,
      total,
      grade,
      sec: elapsed
    });
    state.examHistory = state.examHistory.slice(0, 15);
    state.activeExam = null;
    ui.examResult = { hits, wrong: total - hits, total, grade, sec: elapsed, bonusXp, details };
    ui.gabFilter = "all";
    save();
    renderHero();
    playChime(state.soundOn);
    toast(auto
      ? `Tempo esgotado! Nota ${grade.toFixed(1).replace(".", ",")} (+${bonusXp} XP)`
      : `Simulado corrigido! Nota ${grade.toFixed(1).replace(".", ",")} (+${bonusXp} XP)`);
    renderExamArea();
    renderChapterStats();
    renderTrilha();
  }

  function renderExamResult() {
    const r = ui.examResult;
    if (!r) return;
    $("resGrade").textContent = r.grade.toFixed(1).replace(".", ",");
    $("resSubtitle").textContent = r.grade >= 8
      ? `Excelente desempenho! (+${r.bonusXp} XP)`
      : `Hora de reforçar os capítulos com erro! (+${r.bonusXp} XP)`;
    $("resHits").textContent = String(r.hits);
    $("resWrong").textContent = String(r.wrong);
    $("resTime").textContent = formatSec(r.sec);
    $("resAvg").textContent = `${r.total ? Math.round(r.sec / r.total) : 0}s`;

    document.querySelectorAll("[data-gabfilter]").forEach(b => {
      b.classList.toggle("active", b.dataset.gabfilter === ui.gabFilter);
    });
    const shown = ui.gabFilter === "wrong" ? r.details.filter(d => !d.ok) : r.details;
    $("resGabarito").innerHTML = shown.length ? shown.map((d, i) => {
      const myAns = d.got.length ? d.got.map(x => d.q.opts[x]).join("; ") : "Em branco";
      const displayNum = Number.isInteger(d.origNum) ? d.origNum : i + 1;
      return `
        <div class="gabarito-item ${d.ok ? "ok" : "bad"}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
            <strong>${displayNum}. ${escapeHtml(d.q.q)}</strong>
            <span class="chip ${d.ok ? "ok" : "bad"}">${d.ok ? "✓ Acertou" : "✗ Errou"}</span>
          </div>
          <div style="font-size:0.86rem;margin-bottom:3px;"><strong>Sua resposta:</strong> ${escapeHtml(myAns)}</div>
          <div style="font-size:0.86rem;color:var(--ok);margin-bottom:4px;"><strong>Correta:</strong> ${escapeHtml(formatCorrectText(d.q))}</div>
          <div class="muted" style="font-size:0.84rem;">${refChipHtml(d.q.ref)} — ${escapeHtml(d.q.exp)}</div>
        </div>
      `;
    }).join("") : `<div class="muted">Nenhum erro neste simulado!</div>`;
  }

  // Cronômetro Livre
  function normalizeAndStartFreeTimer(allowPersist = true) {
    if (!state.freeTimer || typeof state.freeTimer !== "object") {
      state.freeTimer = { totalSec: 600, remainingSec: 600, endTime: null, running: false };
    }
    const ft = state.freeTimer;
    let normalized = false;
    if (!Number.isFinite(Number(ft.totalSec)) || Number(ft.totalSec) <= 0) {
      ft.totalSec = 600;
      normalized = true;
    } else {
      ft.totalSec = Math.floor(Number(ft.totalSec));
    }
    if (!Number.isFinite(Number(ft.remainingSec)) || Number(ft.remainingSec) < 0) {
      ft.remainingSec = ft.totalSec;
      normalized = true;
    }
    clearInterval(ui.freeTick);
    ui.freeTick = null;
    if (ft.running) {
      if (!Number.isFinite(Number(ft.endTime))) {
        ft.running = false;
        ft.endTime = null;
        normalized = true;
      } else {
        ft.endTime = Number(ft.endTime);
        syncFreeClockUi();
        if (ft.running) {
          ui.freeTick = setInterval(syncFreeClockUi, 500);
        }
        return;
      }
    } else if (ft.endTime !== null) {
      ft.endTime = null;
      normalized = true;
    }
    syncFreeClockUi();
    if (normalized && allowPersist) save();
  }

  function syncFreeClockUi() {
    const ft = state.freeTimer;
    if (!ft) return;
    if (ft.running) {
      if (!Number.isFinite(Number(ft.endTime))) {
        ft.running = false;
        ft.endTime = null;
        clearInterval(ui.freeTick);
        ui.freeTick = null;
      } else {
        ft.remainingSec = Math.max(0, Math.ceil((Number(ft.endTime) - Date.now()) / 1000));
        if (ft.remainingSec <= 0) {
          ft.running = false;
          ft.endTime = null;
          clearInterval(ui.freeTick);
          ui.freeTick = null;
          save();
          playChime(state.soundOn);
          toast("Cronômetro encerrado!");
        }
      }
    }
    const clockEl = $("freeClock");
    if (clockEl) clockEl.textContent = formatSec(Number(ft.remainingSec) || 0);
    const toggleBtn = $("btnFreeToggle");
    if (toggleBtn) toggleBtn.textContent = ft.running ? "Pausar" : "Iniciar";
    document.querySelectorAll("[data-preset]").forEach(b => {
      b.classList.toggle("active", Number(b.dataset.preset) === ft.totalSec);
    });
  }

  // Desempenho por Capítulo (trata empates no pior capítulo!)
  function renderChapterStats() {
    const rows = CHAPTERS_SAFE.map(c => {
      const st = state.chapterStats[c.cap] || { hits: 0, attempts: 0 };
      const pct = st.attempts ? Math.round((st.hits / st.attempts) * 100) : null;
      return { cap: c.cap, titulo: c.titulo, hits: st.hits, attempts: st.attempts, pct };
    });
    const active = rows.filter(r => r.attempts > 0);
    if (active.length) {
      const minPct = Math.min(...active.map(r => r.pct));
      const worst = active.filter(r => r.pct === minPct).map(r => `2 Reis ${r.cap}`);
      $("weakAdvice").textContent = minPct < 100
        ? `Prioridade de revisão (${minPct}%): ${joinCaps(worst)}.`
        : "Excelente! 100% de acerto nos capítulos respondidos até agora.";
    } else {
      $("weakAdvice").textContent = "Responda algumas questões ou faça um simulado para ver seus pontos de atenção.";
    }
    $("chapterStatsBox").innerHTML = rows.map(r => `
      <div style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:4px;">
          <span><strong>2 Reis ${r.cap}</strong> — ${escapeHtml(r.titulo)}</span>
          <span class="muted">${r.attempts ? `${r.hits}/${r.attempts} (${r.pct}%)` : "Sem dados"}</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${r.pct ?? 0}%"></div></div>
      </div>
    `).join("");
  }

  // ---------- Caderno de Erros ----------
  function renderErrors() {
    $("errorsCountChip").textContent = `${state.errors.length} ${state.errors.length === 1 ? "erro ativo" : "erros ativos"}`;
    const list = state.errors
      .map(id => qById.get(id))
      .filter(q => q && (ui.errCap === "all" || String(q.cap) === ui.errCap));

    $("btnTrainErrors").disabled = list.length === 0;
    if (!list.length) {
      $("errorsList").innerHTML = `<div class="muted" style="padding:14px 4px;">Nenhum erro registrado para este filtro. Continue praticando!</div>`;
      return;
    }

    $("errorsList").innerHTML = list.map(q => `
      <article class="chapter-card" style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
          <div class="btn-row">
            <span class="chip bad">${escapeHtml(q.id)}</span>
            <span class="chip">2 Reis ${q.cap}</span>
            ${refChipHtml(q.ref)}
          </div>
          <button type="button" class="btn btn-sm" data-clear-err="${escapeHtml(q.id)}">Remover</button>
        </div>
        <div style="font-weight:700;font-size:0.95rem;">${escapeHtml(q.q)}</div>
        <div style="font-size:0.86rem;color:var(--ok);"><strong>Correta:</strong> ${escapeHtml(formatCorrectText(q))}</div>
        <div class="muted" style="font-size:0.84rem;">${escapeHtml(q.exp)}</div>
        <label class="sr-only" for="note_${escapeHtml(q.id)}">Anotação pessoal para ${escapeHtml(q.id)}</label>
        <input type="text" id="note_${escapeHtml(q.id)}" data-note-id="${escapeHtml(q.id)}" placeholder="Sua anotação (ex.: confundi Jericó com Betel…)" value="${escapeHtml(state.errorNotes[q.id] || "")}">
      </article>
    `).join("");

    $("errorsList").querySelectorAll("[data-clear-err]").forEach(b => {
      b.addEventListener("click", () => {
        state.errors = state.errors.filter(id => id !== b.dataset.clearErr);
        save();
        renderHero();
        renderErrors();
        toast("Questão removida do caderno.");
      });
    });

    $("errorsList").querySelectorAll("[data-note-id]").forEach(inp => {
      inp.addEventListener("change", () => {
        const id = inp.dataset.noteId;
        const v = inp.value.trim();
        if (v) state.errorNotes[id] = v.slice(0, 400);
        else delete state.errorNotes[id];
        save();
        toast("Anotação salva.");
      });
    });
  }

  // ---------- Plano, Conquistas, Histórico, Backup & Diagnóstico ----------
  function renderPlano() {
    $("schedCountChip").textContent = `${state.doneSchedule.length}/${SCHED_SAFE.length}`;
    $("scheduleList").innerHTML = SCHED_SAFE.map((label, i) => {
      const done = state.doneSchedule.includes(i);
      return `
        <label class="check-item ${done ? "done" : ""}">
          <input type="checkbox" data-sched="${i}" ${done ? "checked" : ""}>
          <span>${escapeHtml(label)}</span>
        </label>
      `;
    }).join("");
    $("scheduleList").querySelectorAll("[data-sched]").forEach(chk => {
      chk.addEventListener("change", () => {
        const i = Number(chk.dataset.sched);
        if (chk.checked) {
          if (!state.doneSchedule.includes(i)) state.doneSchedule.push(i);
        } else {
          state.doneSchedule = state.doneSchedule.filter(x => x !== i);
        }
        save();
        renderHero();
        renderPlano();
      });
    });

    const medals = [
      { title: "Primeiros Passos", desc: "Responda 10 questões", ok: state.attempts >= 10 },
      { title: "Foco Total", desc: "Sequência de 10 acertos", ok: state.bestStreak >= 10 },
      { title: "Leitor de 2 Reis", desc: "Marque os 8 capítulos lidos", ok: state.readChapters.length >= CHAPTERS_SAFE.length },
      { title: "Mestre dos Pares", desc: "Vença 5 rodadas no Jogo", ok: state.gameWins >= 5 },
      { title: "Velocista", desc: "Feche o Jogo em até 25s", ok: state.bestGameSec !== null && state.bestGameSec <= 25 },
      { title: "Historiador", desc: "Vença a Ordem Cronológica", ok: state.chronoWins >= 1 },
      { title: "Constância", desc: "3 dias seguidos estudando", ok: state.dailyStreak >= 3 },
      { title: "Aprovado!", desc: "Nota ≥ 8,0 no Simulado", ok: state.examHistory.some(h => Number.isFinite(Number(h && h.grade)) && Number(h.grade) >= 8) },
      { title: "Porção Dobrada", desc: "Alcance 1.100 XP", ok: state.xp >= 1100 }
    ];
    $("medalsGrid").innerHTML = medals.map(m => `
      <div class="medal-card no-select ${m.ok ? "unlocked" : ""}">
        <div style="font-weight:700;font-size:0.9rem;color:${m.ok ? "var(--gold-bright)" : "var(--text-soft)"};">${m.ok ? "★" : "☆"} ${escapeHtml(m.title)}</div>
        <div class="muted" style="font-size:0.8rem;margin-top:2px;">${escapeHtml(m.desc)}</div>
      </div>
    `).join("");

    $("historyList").innerHTML = state.examHistory.length
      ? state.examHistory.map(h => {
          const safeGrade = Number.isFinite(Number(h && h.grade)) ? Number(h.grade) : 0;
          return `
            <div class="history-row">
              <span><strong>${escapeHtml(formatDateBR(h.date))}</strong> • ${h.hits}/${h.total} acertos (${formatSec(h.sec)})</span>
              <span class="chip ${safeGrade >= 8 ? "ok" : "warn"}">Nota ${safeGrade.toFixed(1).replace(".", ",")}</span>
            </div>
          `;
        }).join("")
      : `<div class="muted" style="font-size:0.88rem;">Nenhum simulado concluído ainda.</div>`;

    applyReadingPrefs();
    refreshDiag();
  }

  function refreshDiag() {
    const auth = window.ArenaAuthDB;
    const snap = auth && typeof auth.getState === "function" ? auth.getState() : null;
    const logged = Boolean(snap && snap.user);
    const syncLabel = snap ? formatSyncStatusLabel(snap.syncStatus) : "Local";
    const email = logged ? (snap.user.email || "Conectado") : "";

    const cloudEl = $("diagCloud");
    const authEl = $("diagAuth");
    const syncEl = $("diagSync");
    if (cloudEl) cloudEl.textContent = logged ? `${email} • ${syncLabel}` : "Modo local";
    if (authEl) authEl.textContent = logged ? `Conectado (${email})` : "Não conectado";
    if (syncEl) syncEl.textContent = logged ? syncLabel : "Local";

    const netEl = $("diagNet");
    if (netEl) {
      const onlineTxt = navigator.onLine ? "Online" : "Offline";
      if (!cloudEl && !authEl && !syncEl && logged) {
        netEl.textContent = `${onlineTxt} • Nuvem (${syncLabel})`;
        netEl.title = `Conta: ${email} • Sincronização: ${syncLabel}`;
      } else {
        netEl.textContent = onlineTxt;
        netEl.title = logged
          ? `Conta: ${email} • Sincronização: ${syncLabel}`
          : "Modo local (sem conta conectada)";
      }
    }

    const sizeEl = $("diagSize");
    if (sizeEl) sizeEl.textContent = `${(Store.byteSize() / 1024).toFixed(1)} KB`;

    const swEl = $("diagSw");
    if (swEl) {
      const seq = ++diagSwSeq;
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.getRegistration().then(async reg => {
          if (seq !== diagSwSeq) return;
          if (!reg) {
            swEl.textContent = "Aguardando";
            return;
          }
          if (reg.waiting) {
            swEl.textContent = "Atualização pronta";
            return;
          }
          if (reg.active) {
            let label = "Ativo";
            if ("caches" in window) {
              try {
                const keys = await caches.keys();
                const versions = keys
                  .filter(k => /arena|eliseu/i.test(k))
                  .map(k => (k.match(/v(\d+(?:\.\d+)*)/i) || [])[0])
                  .filter(Boolean)
                  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
                if (versions.length) label = `Ativo (${versions[versions.length - 1]})`;
              } catch (_) {}
            }
            if (seq === diagSwSeq) swEl.textContent = label;
            return;
          }
          if (reg.installing) {
            swEl.textContent = "Instalando…";
            return;
          }
          swEl.textContent = "Aguardando";
        }).catch(() => {
          if (seq === diagSwSeq) swEl.textContent = "Indisponível";
        });
      } else {
        swEl.textContent = "Não suportado";
      }
    }
  }

  // ---------- Backup Seguro ----------
  async function copyBackup() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(state));
      toast("Backup v8 copiado!");
    } catch (_) {
      toast("Não foi possível acessar a área de transferência.");
    }
  }

  async function pasteBackup() {
    try {
      const txt = await navigator.clipboard.readText();
      if (!txt) return toast("Área de transferência vazia.");
      importBackupJson(txt);
    } catch (_) {
      const raw = window.prompt("Cole aqui o texto JSON do backup:");
      if (raw) importBackupJson(raw);
    }
  }

  function importBackupJson(txt) {
    try {
      const parsed = JSON.parse(txt);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("invalid_backup");
      }
      const nextState = Store.sanitizeState(parsed, validQIds, validCaps, SCHED_SAFE.length);
      applyLoadedState(nextState, {
        persist: true,
        notify: true,
        toastMsg: "Backup importado e migrado para v8!"
      });
    } catch (_) {
      toast("Arquivo ou texto de backup inválido.");
    }
  }

  function exportBackupFile() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `arena-eliseu-backup-${todayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("Backup .JSON baixado!");
  }

  // ---------- Service Worker & Instalação PWA ----------
  function registerPwa() {
    const installBtn = $("btnInstallPwa");
    const updateBar = $("updateBar");

    window.addEventListener("beforeinstallprompt", e => {
      e.preventDefault();
      deferredInstall = e;
      if (installBtn) installBtn.classList.remove("hidden");
    });

    if (installBtn) {
      installBtn.addEventListener("click", async () => {
        if (!deferredInstall) return;
        deferredInstall.prompt();
        await deferredInstall.userChoice;
        deferredInstall = null;
        installBtn.classList.add("hidden");
      });
    }

    window.addEventListener("online", refreshDiag);
    window.addEventListener("offline", refreshDiag);

    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").then(reg => {
          if (reg.waiting) {
            waitingWorker = reg.waiting;
            if (updateBar) updateBar.classList.remove("hidden");
          }
          refreshDiag();
          reg.addEventListener("updatefound", () => {
            const nw = reg.installing;
            if (!nw) return;
            refreshDiag();
            nw.addEventListener("statechange", () => {
              if (nw.state === "installed" && navigator.serviceWorker.controller) {
                waitingWorker = nw;
                if (updateBar) updateBar.classList.remove("hidden");
              }
              refreshDiag();
            });
          });
        }).catch(() => { refreshDiag(); });

        let refreshing = false;
        navigator.serviceWorker.addEventListener("controllerchange", () => {
          if (!refreshing) {
            refreshing = true;
            window.location.reload();
          }
        });
      });
    }
  }

  // ---------- Bindings de Eventos Globais ----------
  function bindEvents() {
    // Delegation para referências bíblicas clicáveis em qualquer lugar do app
    document.addEventListener("click", e => {
      const refBtn = e.target.closest("[data-open-ref]");
      if (refBtn) {
        e.stopPropagation();
        openRefModal(refBtn.dataset.openRef);
      }
    });

    // Fechar modais com Escape ou clique no backdrop
    $("btnCloseMiracle").addEventListener("click", () => closeModal("modalMiracle"));
    $("btnCloseRef").addEventListener("click", () => closeModal("modalRef"));
    ["modalMiracle", "modalRef"].forEach(id => {
      $(id).addEventListener("click", e => { if (e.target === $(id)) closeModal(id); });
    });

    // Controles editoriais no topo
    const scales = [0.92, 1, 1.08, 1.16];
    const getScaleIdx = () => {
      const target = Number.isFinite(Number(state.fontScale)) ? Number(state.fontScale) : 1;
      const exact = scales.indexOf(target);
      if (exact >= 0) return exact;
      let best = 1;
      for (let i = 0; i < scales.length; i++) {
        if (Math.abs(scales[i] - target) < Math.abs(scales[best] - target)) best = i;
      }
      return best;
    };
    $("btnFontDec").addEventListener("click", () => {
      const i = Math.max(0, getScaleIdx() - 1);
      state.fontScale = scales[i]; save(); applyReadingPrefs();
    });
    $("btnFontInc").addEventListener("click", () => {
      const i = Math.min(scales.length - 1, getScaleIdx() + 1);
      state.fontScale = scales[i]; save(); applyReadingPrefs();
    });
    $("btnFontToggle").addEventListener("click", () => {
      state.readingFont = state.readingFont === "serif" ? "sans" : "serif";
      save(); applyReadingPrefs();
    });
    $("btnThemeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      save(); applyReadingPrefs();
    });

    const doShareApp = () => shareContent({
      title: "Arena Eliseu — Atlas Bíblico & Vestibular 2027",
      text: "Explore a vida e os milagres do profeta Eliseu (2 Reis 2–9) com mapa, linha do tempo, glossário hebraico, flashcards SRS e simulado offline!"
    }, toast);
    $("btnShareApp").addEventListener("click", doShareApp);
    $("btnShareFromDiag").addEventListener("click", doShareApp);
    $("btnShareComp").addEventListener("click", () => shareContent({
      title: "Elias × Eliseu | Arena Eliseu",
      text: "Comparação bíblica entre Elias e Eliseu — origem, chamado, milagres e o sentido de 'porção dobrada' (Dt 21:17)."
    }, toast));

    // Navegação principal
    document.querySelectorAll(".nav-btn").forEach(b => {
      b.addEventListener("click", () => switchTab(b.dataset.tab));
    });
    $("brandHome").addEventListener("click", e => {
      e.preventDefault();
      switchTab("trilha");
      switchAtlasPane("trilha");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Atlas sub-tabs
    document.querySelectorAll("[data-atlas]").forEach(b => {
      b.addEventListener("click", () => switchAtlasPane(b.dataset.atlas));
    });
    document.querySelectorAll("[data-tl-filter]").forEach(b => {
      b.addEventListener("click", () => { ui.tlFilter = b.dataset.tlFilter; renderTimeline(); });
    });

    // Pesquisas
    $("globalSearch").addEventListener("input", e => runGlobalSearch(e.target.value));
    $("btnClearSearch").addEventListener("click", clearSearch);
    $("glossarySearch").addEventListener("input", renderGlossario);

    // Quiz
    document.querySelectorAll("[data-qmode]").forEach(b => {
      b.addEventListener("click", () => { ui.qMode = b.dataset.qmode; renderQuizMode(); });
    });
    $("chapterFilter").addEventListener("change", e => {
      ui.chapterFilter = e.target.value;
      ui.mcCustomMode = false;
      ui.mcIdx = 0; ui.shortIdx = 0; ui.cardIdx = 0;
      rebuildQuizQueues();
      renderQuizMode();
    });
    $("typeFilter").addEventListener("change", e => {
      ui.typeFilter = e.target.value;
      ui.mcCustomMode = false;
      ui.mcIdx = 0;
      rebuildQuizQueues(false, { mcOnly: true });
      renderQuizMode();
    });
    $("chkShuffleOpts").addEventListener("change", e => {
      state.shuffleOpts = e.target.checked;
      ui.mcOptOrder = {};
      save();
      applyReadingPrefs();
      renderMc();
    });
    $("btnShuffleQueue").addEventListener("click", () => {
      if (ui.qMode === "mc") { ui.mcQueue = shuffle(ui.mcQueue); ui.mcIdx = 0; ui.mcPendingMs = []; renderMc(); }
      else if (ui.qMode === "short") { ui.shortQueue = shuffle(ui.shortQueue); ui.shortIdx = 0; renderShort(); }
      else { ui.cardQueue = shuffle(ui.cardQueue); ui.cardIdx = 0; renderCard(true); }
      toast("Ordem embaralhada!");
    });
    $("btnMcConfirmMs").addEventListener("click", () => {
      const q = ui.mcQueue[ui.mcIdx];
      if (q && ui.mcPendingMs.length) submitMcAnswer(q, ui.mcPendingMs);
    });
    $("btnMcPrev").addEventListener("click", () => { if (ui.mcIdx > 0) { ui.mcIdx--; ui.mcPendingMs = []; renderMc(); } });
    $("btnMcNext").addEventListener("click", () => { if (ui.mcIdx < ui.mcQueue.length - 1) { ui.mcIdx++; ui.mcPendingMs = []; renderMc(); } });

    // Resposta curta
    $("shortForm").addEventListener("submit", checkShortAnswer);
    $("btnShortHint").addEventListener("click", () => {
      const s = ui.shortQueue[ui.shortIdx];
      if (s) toast(`Dica: ${s.hint}`);
    });
    $("btnShortReveal").addEventListener("click", () => {
      const s = ui.shortQueue[ui.shortIdx];
      if (!s) return;
      ui.shortRevealed[s.id] = true;
      $("shortInput").value = "";
      renderShort();
    });
    $("btnShortPrev").addEventListener("click", () => { if (ui.shortIdx > 0) { ui.shortIdx--; renderShort(); } });
    $("btnShortNext").addEventListener("click", () => { if (ui.shortIdx < ui.shortQueue.length - 1) { ui.shortIdx++; renderShort(); } });

    // Flashcards
    document.querySelectorAll("[data-cardsrc]").forEach(b => {
      b.addEventListener("click", () => {
        ui.cardSrc = b.dataset.cardsrc;
        ui.cardIdx = 0;
        rebuildQuizQueues(false, { cardsOnly: true });
        renderCard(true);
      });
    });
    const toggleFlip = () => {
      ui.cardFlipped = !ui.cardFlipped;
      $("fcCard").classList.toggle("flipped", ui.cardFlipped);
    };
    $("fcCard").addEventListener("click", e => { if (!e.target.closest("[data-open-ref]")) toggleFlip(); });
    $("fcCard").addEventListener("keydown", e => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggleFlip(); }
    });
    $("btnCardAgain").addEventListener("click", () => gradeCard("again"));
    $("btnCardHard").addEventListener("click", () => gradeCard("hard"));
    $("btnCardGood").addEventListener("click", () => gradeCard("good"));
    $("btnCardPrev").addEventListener("click", () => { if (ui.cardIdx > 0) { ui.cardIdx--; renderCard(true); } });
    $("btnCardNext").addEventListener("click", () => { if (ui.cardIdx < ui.cardQueue.length - 1) { ui.cardIdx++; renderCard(true); } });

    // Jogos
    document.querySelectorAll("[data-gmode]").forEach(b => {
      b.addEventListener("click", () => {
        const nextMode = b.dataset.gmode;
        if (ui.gameMode === "pairs" && nextMode !== "pairs") pausePairClock();
        ui.gameMode = nextMode;
        document.querySelectorAll("[data-gmode]").forEach(x => x.classList.toggle("active", x === b));
        $("gamePairsPane").classList.toggle("hidden", ui.gameMode !== "pairs");
        $("gameChronoPane").classList.toggle("hidden", ui.gameMode !== "chrono");
        if (ui.gameMode === "pairs") {
          const expectedLen = (PAIRS_SAFE[ui.pairRound] || []).length;
          if (!expectedLen || ui.pairLeftOrder.length !== expectedLen) {
            initPairRound(ui.pairRound, false);
          } else {
            renderPairBoard();
            resumePairClockIfActive();
          }
        } else {
          if (!ui.chronoOrder.length) initChronoRound(ui.chronoRound);
          else renderChrono();
        }
      });
    });
    $("btnPairRestart").addEventListener("click", () => initPairRound(ui.pairRound, true));
    $("btnPairNext").addEventListener("click", () => initPairRound(ui.pairRound + 1, true));
    $("btnChronoShuffle").addEventListener("click", () => initChronoRound(ui.chronoRound));
    $("btnChronoCheck").addEventListener("click", checkChronoOrder);
    $("btnChronoNext").addEventListener("click", () => initChronoRound(ui.chronoRound + 1));

    // Prova
    document.querySelectorAll("[data-pmode]").forEach(b => {
      b.addEventListener("click", () => { ui.provaMode = b.dataset.pmode; renderExamArea(); });
    });
    document.querySelectorAll("[data-esize]").forEach(b => {
      b.addEventListener("click", () => {
        ui.examSize = Number(b.dataset.esize);
        document.querySelectorAll("[data-esize]").forEach(x => x.classList.toggle("active", x === b));
      });
    });
    $("btnStartExam").addEventListener("click", startNewExam);
    $("btnResumeExam").addEventListener("click", () => { ui.provaMode = "exam"; renderExamArea(); });
    $("btnExamFlag").addEventListener("click", () => {
      const ex = state.activeExam;
      if (!ex) return;
      const id = ex.qIds[ex.idx];
      const p = ex.flags.indexOf(id);
      if (p >= 0) ex.flags.splice(p, 1); else ex.flags.push(id);
      save(); renderActiveExamQ();
    });
    $("btnExamPrev").addEventListener("click", () => { const ex = state.activeExam; if (ex && ex.idx > 0) { ex.idx--; save(); renderActiveExamQ(); } });
    $("btnExamNext").addEventListener("click", () => { const ex = state.activeExam; if (ex && ex.idx < ex.qIds.length - 1) { ex.idx++; save(); renderActiveExamQ(); } });
    $("btnExamFinish").addEventListener("click", () => {
      if (!state.activeExam) return;
      if (window.confirm("Entregar e corrigir o simulado agora?")) finishExam(false);
    });
    $("btnNewExam").addEventListener("click", () => { ui.examResult = null; renderExamArea(); });
    $("btnPrintExam").addEventListener("click", () => window.print());
    $("btnShareExam").addEventListener("click", () => {
      if (!ui.examResult) return;
      shareContent({
        title: "Meu resultado no Simulado — Arena Eliseu",
        text: `Nota ${ui.examResult.grade.toFixed(1).replace(".", ",")} (${ui.examResult.hits}/${ui.examResult.total} acertos em ${formatSec(ui.examResult.sec)}) no Vestibular Bíblico 2027 (2 Reis 2–9)!`
      }, toast);
    });
    document.querySelectorAll("[data-gabfilter]").forEach(b => {
      b.addEventListener("click", () => { ui.gabFilter = b.dataset.gabfilter; renderExamResult(); });
    });

    // Cronômetro Livre
    document.querySelectorAll("[data-preset]").forEach(b => {
      b.addEventListener("click", () => {
        const sec = Number(b.dataset.preset);
        if (!Number.isFinite(sec) || sec <= 0) return;
        state.freeTimer = { totalSec: sec, remainingSec: sec, endTime: null, running: false };
        clearInterval(ui.freeTick);
        ui.freeTick = null;
        save(); syncFreeClockUi();
      });
    });
    $("btnFreeToggle").addEventListener("click", () => {
      const ft = state.freeTimer;
      if (ft.running) {
        ft.remainingSec = Number.isFinite(Number(ft.endTime))
          ? Math.max(0, Math.ceil((Number(ft.endTime) - Date.now()) / 1000))
          : Math.max(0, Number(ft.remainingSec) || ft.totalSec);
        ft.running = false; ft.endTime = null;
        clearInterval(ui.freeTick);
        ui.freeTick = null;
      } else {
        if ((Number(ft.remainingSec) || 0) <= 0) ft.remainingSec = ft.totalSec;
        ft.running = true;
        ft.endTime = Date.now() + Number(ft.remainingSec) * 1000;
        clearInterval(ui.freeTick);
        ui.freeTick = setInterval(syncFreeClockUi, 500);
      }
      save(); syncFreeClockUi();
    });
    $("btnFreeReset").addEventListener("click", () => {
      state.freeTimer.remainingSec = state.freeTimer.totalSec;
      state.freeTimer.running = false; state.freeTimer.endTime = null;
      clearInterval(ui.freeTick);
      ui.freeTick = null;
      save(); syncFreeClockUi();
    });

    // Erros
    $("errChapterFilter").addEventListener("change", e => { ui.errCap = e.target.value; renderErrors(); });
    $("btnTrainErrors").addEventListener("click", () => {
      const errQs = state.errors.map(id => qById.get(id)).filter(q => q && (ui.errCap === "all" || String(q.cap) === ui.errCap));
      if (!errQs.length) return;
      if (!ui.quizInitialized) rebuildQuizQueues(false, { skipMc: true });
      ui.qMode = "mc";
      ui.mcCustomMode = true;
      ui.mcQueue = shuffle(errQs);
      ui.mcIdx = 0;
      ui.mcAnswered = {};
      ui.mcPendingMs = [];
      ui.mcOptOrder = {};
      switchTab("quiz", { preserveQuizQueue: true });
      toast(`Treinando ${errQs.length} questão(ões) do Caderno de Erros!`);
    });

    // Preferências
    $("prefGoal").addEventListener("change", e => { state.dailyGoal = Number(e.target.value); save(); renderHero(); });
    $("prefTheme").addEventListener("change", e => { state.theme = e.target.value; save(); applyReadingPrefs(); });
    $("prefFont").addEventListener("change", e => { state.readingFont = e.target.value; save(); applyReadingPrefs(); });
    $("prefSound").addEventListener("change", e => { state.soundOn = e.target.checked; save(); });
    $("prefVibrate").addEventListener("change", e => { state.vibrateOn = e.target.checked; save(); });
    $("prefShuffle").addEventListener("change", e => {
      state.shuffleOpts = e.target.checked; ui.mcOptOrder = {}; save(); applyReadingPrefs();
      if (ui.tab === "quiz" && ui.qMode === "mc") renderMc();
    });

    // Backup
    $("btnCopyBackup").addEventListener("click", copyBackup);
    $("btnPasteBackup").addEventListener("click", pasteBackup);
    $("btnExportJson").addEventListener("click", exportBackupFile);
    $("importJsonInput").addEventListener("change", e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => importBackupJson(String(reader.result || ""));
      reader.readAsText(file);
      e.target.value = "";
    });
    $("btnResetAll").addEventListener("click", () => {
      if (!window.confirm("Apagar todo o progresso salvo neste dispositivo? Faça um backup antes se desejar.")) return;
      const auth = window.ArenaAuthDB;
      const snap = auth && typeof auth.getState === "function" ? auth.getState() : null;
      const syncResetToCloud = Boolean(snap && snap.user) && window.confirm(
        "Conta conectada à nuvem (Supabase). Deseja zerar também o progresso salvo na nuvem?\n\nOK = zerar neste dispositivo e na nuvem.\nCancelar = zerar apenas neste dispositivo agora."
      );
      stopAllTimers();
      Store.clear();
      state = Store.defaultState();
      resetVolatileUi({ clearDailyChrono: true });
      lastPersistedFp = stateFingerprint(state);
      applyReadingPrefs();
      normalizeAndStartFreeTimer(false);
      rebuildQuizQueues();
      renderHero(); renderTrilha(); renderPlano(); renderErrors(); renderChapterStats(); renderExamArea();
      if (ui.tab === "quiz") renderQuizMode();
      else if (ui.tab === "jogo") {
        if (ui.gameMode === "pairs") initPairRound(0, false);
        else initChronoRound(0);
      }
      if (syncResetToCloud) {
        save();
        toast("Progresso resetado neste dispositivo e enviado para a nuvem.");
      } else {
        refreshDiag();
        toast("Progresso resetado neste dispositivo.");
      }
    });

    // Atualização SW
    $("btnApplyUpdate").addEventListener("click", () => {
      if (waitingWorker) waitingWorker.postMessage({ type: "SKIP_WAITING" });
    });
    $("btnForceUpdate").addEventListener("click", async () => {
      if (!("serviceWorker" in navigator)) return toast("Service Worker indisponível.");
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        await reg.update();
        if (reg.waiting) reg.waiting.postMessage({ type: "SKIP_WAITING" });
        else toast("Você já está na versão mais recente!");
        refreshDiag();
      } else {
        window.location.reload();
      }
    });

    // Atalhos de teclado (acessibilidade + agilidade no desktop)
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        if (!$("modalMiracle").classList.contains("hidden")) closeModal("modalMiracle");
        if (!$("modalRef").classList.contains("hidden")) closeModal("modalRef");
        const accModal = $("modalAccount");
        if (accModal && !accModal.classList.contains("hidden")) closeModal("modalAccount");
        return;
      }
      const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
      if (typing) return;
      if (ui.tab === "quiz" && ui.qMode === "mc") {
        if (e.key === "ArrowRight") $("btnMcNext").click();
        if (e.key === "ArrowLeft") $("btnMcPrev").click();
      }
      if (ui.tab === "quiz" && ui.qMode === "cards") {
        if (e.key === "ArrowRight") $("btnCardNext").click();
        if (e.key === "ArrowLeft") $("btnCardPrev").click();
      }
    });
  }

  // ---------- Inicialização ----------
  function init() {
    applyReadingPrefs();
    populateChapterSelects();
    renderHero();
    renderTrilha();
    renderMap();
    renderTimeline();
    renderMiracles();
    renderComparativo();
    renderPersonagens();
    renderGlossario();
    renderContexto();
    updateCountdown();
    setInterval(updateCountdown, 30000);
    normalizeAndStartFreeTimer(false);
    capturePersistedFp();

    window.ArenaApp = {
      reloadFromStorage,
      refreshDiag
    };

    bindEvents();
    bindCloudAuthSync();
    registerPwa();

    // Deep-link ?tab=...
    try {
      const p = new URLSearchParams(window.location.search).get("tab");
      if (p) switchTab(p);
    } catch (_) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
