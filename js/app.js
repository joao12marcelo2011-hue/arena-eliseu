(() => {
  const KEY = "arena_eliseu_site_v2";
  const SCHEMA_VER = 6;
  const RING_CIRC = 2 * Math.PI * 25;
  const VALID_TABS = new Set(["trilha", "quiz", "jogo", "prova", "erros", "plano"]);
  const VALID_Q_IDS = new Set(QUESTIONS.map(q => q.id));
  const VALID_CAPS = new Set(CHAPTERS.map(c => c.cap));
  const DAY_MS = 86400000;
  const BOX_DAYS = [0, 0, 1, 3, 7];

  const LEVELS = [
    { level: 1, name: "Iniciante", min: 0 },
    { level: 2, name: "Discípulo", min: 150 },
    { level: 3, name: "Atalaia de Dotã", min: 400 },
    { level: 4, name: "Mestre em 2 Reis", min: 700 },
    { level: 5, name: "Porção Dobrada", min: 1100 },
    { level: 6, name: "Lenda do Jordão", min: 1600 },
    { level: 7, name: "Guardião de Samaria", min: 2200 }
  ];

  const $ = id => document.getElementById(id);

  function escapeHtml(str) {
    return String(str ?? "").replace(/[&<>"']/g, ch => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  function normText(str) {
    return String(str ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function editDistance(a, b) {
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[a.length][b.length];
  }

  function todayKey(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function defaultState() {
    return {
      schema: SCHEMA_VER,
      xp: 0,
      hits: 0,
      attempts: 0,
      streak: 0,
      bestStreak: 0,
      gameWins: 0,
      bestGameSec: null,
      bestRoundSec: {},
      dailyStreak: 0,
      lastStudyDay: "",
      todayAnswered: 0,
      dailyGoal: 10,
      soundOn: true,
      vibrateOn: true,
      shuffleOpts: true,
      errors: [],
      errorNotes: {},
      chapterStats: {},
      srs: {},
      readChapters: [],
      rewardedChapters: [],
      doneSchedule: [],
      gameRewardDay: {},
      examHistory: [],
      activeExam: null,
      freeTimer: { totalSec: 3600, remainingSec: 3600, endTime: null, running: false }
    };
  }

  function sanitizeState(raw) {
    const base = defaultState();
    const r = raw && typeof raw === "object" ? raw : {};

    const chStats = {};
    if (r.chapterStats && typeof r.chapterStats === "object") {
      Object.entries(r.chapterStats).forEach(([k, v]) => {
        const cap = Number(k);
        if (VALID_CAPS.has(cap) && v && typeof v === "object") {
          chStats[cap] = {
            hits: Math.max(0, Math.floor(Number(v.hits) || 0)),
            attempts: Math.max(0, Math.floor(Number(v.attempts) || 0))
          };
        }
      });
    }

    const errNotes = {};
    if (r.errorNotes && typeof r.errorNotes === "object") {
      Object.entries(r.errorNotes).forEach(([k, v]) => {
        if (VALID_Q_IDS.has(k) && typeof v === "string" && v.trim()) {
          errNotes[k] = v.slice(0, 300);
        }
      });
    }

    const srs = {};
    if (r.srs && typeof r.srs === "object") {
      Object.entries(r.srs).forEach(([k, v]) => {
        if (v && typeof v === "object") {
          srs[k] = {
            box: Math.min(4, Math.max(1, Math.floor(Number(v.box) || 1))),
            nextDue: Math.max(0, Number(v.nextDue) || 0)
          };
        }
      });
    }

    const bestRoundSec = {};
    if (r.bestRoundSec && typeof r.bestRoundSec === "object") {
      Object.entries(r.bestRoundSec).forEach(([k, v]) => {
        const n = Number(v);
        if (n > 0) bestRoundSec[k] = Math.floor(n);
      });
    }

    const s = {
      schema: SCHEMA_VER,
      xp: Math.max(0, Math.floor(Number(r.xp) || 0)),
      hits: Math.max(0, Math.floor(Number(r.hits) || 0)),
      attempts: Math.max(0, Math.floor(Number(r.attempts) || 0)),
      streak: Math.max(0, Math.floor(Number(r.streak) || 0)),
      bestStreak: Math.max(0, Math.floor(Number(r.bestStreak) || 0)),
      gameWins: Math.max(0, Math.floor(Number(r.gameWins) || 0)),
      bestGameSec: typeof r.bestGameSec === "number" && r.bestGameSec > 0 ? Math.floor(r.bestGameSec) : null,
      bestRoundSec,
      dailyStreak: Math.max(0, Math.floor(Number(r.dailyStreak) || 0)),
      lastStudyDay: typeof r.lastStudyDay === "string" ? r.lastStudyDay : "",
      todayAnswered: Math.max(0, Math.floor(Number(r.todayAnswered) || 0)),
      dailyGoal: [5, 10, 15, 20].includes(Number(r.dailyGoal)) ? Number(r.dailyGoal) : 10,
      soundOn: r.soundOn !== false,
      vibrateOn: r.vibrateOn !== false,
      shuffleOpts: r.shuffleOpts !== false,
      errors: Array.isArray(r.errors) ? [...new Set(r.errors.filter(id => VALID_Q_IDS.has(id)))] : base.errors,
      errorNotes: errNotes,
      chapterStats: chStats,
      srs,
      readChapters: Array.isArray(r.readChapters) ? [...new Set(r.readChapters.map(Number).filter(c => VALID_CAPS.has(c)))] : base.readChapters,
      rewardedChapters: Array.isArray(r.rewardedChapters) ? [...new Set(r.rewardedChapters.map(Number).filter(c => VALID_CAPS.has(c)))] : base.rewardedChapters,
      doneSchedule: Array.isArray(r.doneSchedule) ? [...new Set(r.doneSchedule.map(Number).filter(i => i >= 0 && i < SCHEDULE.length))] : base.doneSchedule,
      gameRewardDay: r.gameRewardDay && typeof r.gameRewardDay === "object" ? r.gameRewardDay : {},
      examHistory: Array.isArray(r.examHistory) ? r.examHistory.slice(0, 10) : [],
      activeExam: r.activeExam && Array.isArray(r.activeExam.qIds) ? r.activeExam : null,
      freeTimer: r.freeTimer && typeof r.freeTimer === "object"
        ? {
            totalSec: Math.max(60, Number(r.freeTimer.totalSec) || 3600),
            remainingSec: Math.max(0, Number(r.freeTimer.remainingSec) ?? 3600),
            endTime: typeof r.freeTimer.endTime === "number" ? r.freeTimer.endTime : null,
            running: Boolean(r.freeTimer.running)
          }
        : base.freeTimer
    };

    if (s.activeExam) {
      s.activeExam.qIds = s.activeExam.qIds.filter(id => VALID_Q_IDS.has(id));
      if (!s.activeExam.qIds.length) s.activeExam = null;
    }

    const today = todayKey();
    if (s.lastStudyDay && s.lastStudyDay !== today && s.lastStudyDay !== todayKey(-1)) {
      s.dailyStreak = 0;
    }
    if (s.lastStudyDay !== today) {
      s.todayAnswered = 0;
    }
    return s;
  }

  let state = (() => {
    try {
      return sanitizeState(JSON.parse(localStorage.getItem(KEY) || "{}"));
    } catch (_) {
      return defaultState();
    }
  })();

  function vibrate(pattern) {
    if (state.vibrateOn && navigator.vibrate) {
      try { navigator.vibrate(pattern); } catch (_) {}
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (_) {
      showToast("Armazenamento cheio — limpe dados antigos.");
    }
    renderHUD();
    renderSummary();
    renderBadges();
    renderDiag();
  }

  function bumpChapterStat(cap, ok) {
    if (!VALID_CAPS.has(cap)) return;
    if (!state.chapterStats[cap]) state.chapterStats[cap] = { hits: 0, attempts: 0 };
    state.chapterStats[cap].attempts += 1;
    if (ok) state.chapterStats[cap].hits += 1;
  }

  function recordStudyActivity(count = 1) {
    const today = todayKey();
    if (state.lastStudyDay !== today) {
      state.dailyStreak = state.lastStudyDay === todayKey(-1) ? state.dailyStreak + 1 : 1;
      state.lastStudyDay = today;
      state.todayAnswered = 0;
    }
    state.todayAnswered += count;
  }

  function getLevelInfo(xp) {
    let idx = 0;
    for (let i = 0; i < LEVELS.length; i++) {
      if (xp >= LEVELS[i].min) idx = i;
    }
    const curr = LEVELS[idx];
    const next = LEVELS[idx + 1] || null;
    if (!next) {
      return { level: curr.level, name: curr.name, pct: 100, sub: "Nível máximo alcançado!" };
    }
    const pct = Math.min(100, Math.round(((xp - curr.min) / (next.min - curr.min)) * 100));
    return { level: curr.level, name: curr.name, pct, sub: `Faltam ${next.min - xp} XP para Nível ${next.level}` };
  }

  function getAccuracy() {
    return state.attempts ? Math.min(100, Math.round((state.hits / state.attempts) * 100)) : 0;
  }

  function getReadiness() {
    const readScore = (state.readChapters.length / CHAPTERS.length) * 30;
    const accScore = (getAccuracy() / 100) * 35;
    const schedScore = (state.doneSchedule.length / SCHEDULE.length) * 15;
    const bestExam = state.examHistory.reduce((m, e) => Math.max(m, Number(e.score) || 0), 0);
    const examScore = (bestExam / 10) * 20;
    return Math.min(100, Math.round(readScore + accScore + schedScore + examScore));
  }

  function renderHUD() {
    const info = getLevelInfo(state.xp);
    $("levelNum").textContent = String(info.level);
    $("rankLabel").textContent = info.name;
    $("nextLevelLabel").textContent = info.sub;
    $("xpLabel").textContent = `${state.xp} XP`;
    $("xpFill").style.width = `${info.pct}%`;
    $("ringProgress").style.strokeDashoffset = String(RING_CIRC * (1 - info.pct / 100));
    $("readinessLabel").textContent = `Prontidão: ${getReadiness()}%`;

    $("statHits").textContent = String(state.hits);
    $("statAccuracy").textContent = `${getAccuracy()}%`;
    $("statStreak").textContent = String(state.streak);

    const gTarget = state.dailyGoal;
    const gDone = Math.min(gTarget, state.todayAnswered);
    $("dailyGoalText").textContent = state.todayAnswered >= gTarget
      ? `Meta feita! (${state.todayAnswered})`
      : `Meta: ${gDone}/${gTarget}`;
    $("dailyGoalFill").style.width = `${(gDone / gTarget) * 100}%`;

    const errCount = state.errors.length;
    document.querySelectorAll(".err-badge").forEach(b => {
      b.textContent = String(errCount);
      b.classList.toggle("hidden", errCount === 0);
    });
  }

  function renderSummary() {
    $("sumHits").textContent = String(state.hits);
    $("sumErrs").textContent = String(state.errors.length);
    $("sumAcc").textContent = `${getAccuracy()}%`;
    $("sumBestStreak").textContent = String(state.bestStreak);
    $("sumDailyStreak").textContent = `${state.dailyStreak}d`;
    $("sumWins").textContent = String(state.gameWins);
    $("sumBestTime").textContent = state.bestGameSec ? formatSec(state.bestGameSec) : "--";

    let weakest = null;
    const rows = CHAPTERS.map(c => {
      const st = state.chapterStats[c.cap] || { hits: 0, attempts: 0 };
      const pct = st.attempts ? Math.round((st.hits / st.attempts) * 100) : null;
      if (st.attempts >= 2 && (!weakest || pct < weakest.pct)) {
        weakest = { cap: c.cap, pct };
      }
      return `
        <div class="mastery-row">
          <span><strong>2 Rs ${c.cap}</strong></span>
          <div class="mastery-bar"><div style="width:${pct ?? 0}%"></div></div>
          <span class="counter-mono muted" style="text-align:right">${pct === null ? "--" : `${pct}%`}</span>
        </div>
      `;
    });
    $("chapterMasteryList").innerHTML = rows.join("");
    $("weakestCapHint").textContent = weakest
      ? `Foco recomendado: 2 Reis ${weakest.cap} (${weakest.pct}% de acerto).`
      : "Responda ao menos 2 questões por capítulo para ver onde focar.";
  }

  function updateCountdown() {
    const target = new Date("2027-01-23T14:00:00-03:00").getTime();
    const diff = target - Date.now();
    if (diff <= 0) {
      $("countdown").textContent = "Dia da prova!";
      return;
    }
    const d = Math.floor(diff / DAY_MS);
    const h = Math.floor((diff % DAY_MS) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    $("countdown").textContent = `${d}d ${h}h ${m}m`;
  }

  // Navegação
  let currentTab = "trilha";
  function goToTab(tabId) {
    if (!VALID_TABS.has(tabId)) return;
    currentTab = tabId;
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    document.querySelectorAll(".tab-btn, .nav-item").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
    $("tab-" + tabId).classList.add("active");
    if (tabId !== "jogo") pauseGameClock();
    if (tabId === "erros") renderErrors();
    if (tabId === "plano") { renderHistory(); renderDiag(); }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".tab-btn, .nav-item").forEach(btn => {
    btn.addEventListener("click", () => goToTab(btn.dataset.tab));
  });

  // Preenchimento dinâmico de filtros & rótulos (zero drift)
  function populateDynamicLabels() {
    $("modeQuizBtn").textContent = `Quiz (${QUESTIONS.length})`;
    $("modeShortBtn").textContent = `Curta (${SHORT_ANSWERS.length})`;
    $("modeFlashBtn").textContent = `Cards (${FAST_CARDS.length})`;
    $("fcSourceQuickBtn").textContent = `Cards rápidos (${FAST_CARDS.length})`;
    $("fcSourceQuizBtn").textContent = `Do Quiz (${QUESTIONS.length})`;

    const options = [
      `<option value="all">Todos os capítulos (${QUESTIONS.length})</option>`,
      `<option value="errors">Caderno de Erros</option>`
    ];
    CHAPTERS.forEach(c => {
      const n = QUESTIONS.filter(q => q.cap === c.cap).length;
      options.push(`<option value="${c.cap}">2 Reis ${c.cap} (${n})</option>`);
    });
    $("capFilter").innerHTML = options.join("");

    $("numbersRefBox").innerHTML = KEY_NUMBERS.map(item => `
      <div class="num-chip"><strong>${escapeHtml(item.num)}</strong><span>${escapeHtml(item.label)}</span></div>
    `).join("");
  }

  // Busca global na Trilha
  function renderGlobalSearch() {
    const qRaw = $("globalSearchInput").value.trim();
    const box = $("searchResultsBox");
    $("clearSearchBtn").classList.toggle("hidden", !qRaw);
    if (qRaw.length < 2) {
      box.classList.add("hidden");
      box.innerHTML = "";
      return;
    }
    const q = normText(qRaw);
    const hits = [];

    CHAPTERS.forEach(c => {
      if (normText(`${c.title} ${c.resumo} ${c.destaque} ${c.pegadinha} 2 reis ${c.cap}`).includes(q)) {
        hits.push({ type: "cap", cap: c.cap, title: `2 Reis ${c.cap} — ${c.title}`, sub: c.destaque });
      }
    });
    QUESTIONS.forEach(item => {
      if (normText(`${item.q} ${item.exp} ${item.opts.join(" ")}`).includes(q)) {
        hits.push({ type: "q", id: item.id, cap: item.cap, title: `${item.id} (2 Rs ${item.cap}): ${item.q}`, sub: item.exp });
      }
    });

    if (!hits.length) {
      box.innerHTML = `<p class="muted" style="padding:6px">Nenhum resultado para "${escapeHtml(qRaw)}".</p>`;
    } else {
      box.innerHTML = hits.slice(0, 14).map(h => `
        <button type="button" class="search-hit" data-search-type="${h.type}" data-search-id="${escapeHtml(h.id || "")}" data-search-cap="${h.cap}">
          <span>${escapeHtml(h.title)}</span>
          <small>${escapeHtml(h.sub)}</small>
        </button>
      `).join("");
    }
    box.classList.remove("hidden");
  }

  $("globalSearchInput").addEventListener("input", renderGlobalSearch);
  $("clearSearchBtn").addEventListener("click", () => {
    $("globalSearchInput").value = "";
    renderGlobalSearch();
  });
  $("searchResultsBox").addEventListener("click", e => {
    const btn = e.target.closest(".search-hit");
    if (!btn) return;
    const cap = btn.dataset.searchCap;
    const qId = btn.dataset.searchId;
    setStudyMode("quiz");
    $("typeFilter").value = "all";
    $("capFilter").value = btn.dataset.searchType === "q" ? "all" : cap;
    buildPool(false);
    if (qId) {
      const idx = pool.findIndex(x => x.id === qId);
      if (idx >= 0) {
        qIdx = idx;
        renderQuiz();
      }
    }
    goToTab("quiz");
  });

  // Trilha
  function renderTrilha() {
    const done = state.readChapters;
    $("trilhaProgressLabel").textContent = `${done.length} / ${CHAPTERS.length} lidos`;
    $("trilhaProgressFill").style.width = `${(done.length / CHAPTERS.length) * 100}%`;

    $("trilhaGrid").innerHTML = CHAPTERS.map(c => {
      const isRead = done.includes(c.cap);
      const st = state.chapterStats[c.cap];
      const acc = st && st.attempts ? Math.round((st.hits / st.attempts) * 100) : null;
      return `
        <article class="tile chapter-tile ${isRead ? "is-read" : ""}">
          <div>
            <div class="cap-head">
              <span class="cap-num">2 Reis ${c.cap}</span>
              <span class="pill subtle">${escapeHtml(c.versos)}</span>
            </div>
            <strong>${escapeHtml(c.title)}</strong>
            <p class="muted">${escapeHtml(c.resumo)}</p>
            <p class="cap-key">${escapeHtml(c.destaque)}</p>
            ${acc !== null ? `<div class="cap-acc-bar" title="Precisão: ${acc}%"><div style="width:${acc}%"></div></div><span class="muted" style="font-size:0.72rem">Domínio: ${acc}% (${st.hits}/${st.attempts})</span>` : ""}
          </div>

          <details class="trap-details">
            <summary>Ver pegadinha clássica ▾</summary>
            <p>${escapeHtml(c.pegadinha)}</p>
          </details>

          <div class="tile-actions">
            <button type="button" class="btn-small ${isRead ? "btn-done" : ""}" data-read-cap="${c.cap}">
              ${isRead ? "Lido ✓" : "Marcar lido"}
            </button>
            <button type="button" class="btn-small primary" data-train-cap="${c.cap}">
              Treinar cap.
            </button>
          </div>
        </article>
      `;
    }).join("");
  }

  $("trilhaGrid").addEventListener("click", e => {
    const readBtn = e.target.closest("[data-read-cap]");
    if (readBtn) {
      const cap = Number(readBtn.dataset.readCap);
      if (state.readChapters.includes(cap)) {
        state.readChapters = state.readChapters.filter(x => x !== cap);
      } else {
        state.readChapters.push(cap);
        if (!state.rewardedChapters.includes(cap)) {
          state.rewardedChapters.push(cap);
          state.xp += 10;
          showToast(`2 Reis ${cap} concluído! (+10 XP)`);
        }
      }
      renderTrilha();
      save();
      return;
    }

    const trainBtn = e.target.closest("[data-train-cap]");
    if (trainBtn) {
      setStudyMode("quiz");
      $("capFilter").value = trainBtn.dataset.trainCap;
      $("typeFilter").value = "all";
      buildPool(false);
      goToTab("quiz");
    }
  });

  // Submodo Quiz / Resposta Curta / Flashcards
  let studyMode = "quiz";
  function setStudyMode(mode) {
    studyMode = mode;
    $("modeQuizBtn").classList.toggle("active", mode === "quiz");
    $("modeQuizBtn").setAttribute("aria-selected", String(mode === "quiz"));
    $("modeShortBtn").classList.toggle("active", mode === "short");
    $("modeShortBtn").setAttribute("aria-selected", String(mode === "short"));
    $("modeFlashBtn").classList.toggle("active", mode === "flash");
    $("modeFlashBtn").setAttribute("aria-selected", String(mode === "flash"));

    $("quizPanelBody").classList.toggle("hidden", mode !== "quiz");
    $("shortPanelBody").classList.toggle("hidden", mode !== "short");
    $("flashPanelBody").classList.toggle("hidden", mode !== "flash");
    $("typeFilter").disabled = mode !== "quiz";

    if (mode === "short") buildShortPool(false);
    if (mode === "flash") buildFlashPool(false);
  }

  $("modeQuizBtn").addEventListener("click", () => setStudyMode("quiz"));
  $("modeShortBtn").addEventListener("click", () => setStudyMode("short"));
  $("modeFlashBtn").addEventListener("click", () => setStudyMode("flash"));

  // Quiz com permutação real das alternativas
  let pool = [...QUESTIONS];
  let qIdx = 0;
  let msSet = new Set();
  const sessionAnswered = new Map();
  const sessionOrders = new Map();
  let roundHits = 0;
  let roundXp = 0;
  let roundErrors = [];
  let showingResult = false;

  function getOptionOrder(item) {
    if (!sessionOrders.has(item.id)) {
      const base = item.opts.map((_, idx) => idx);
      sessionOrders.set(item.id, state.shuffleOpts && item.type !== "vf" ? shuffle(base) : base);
    }
    return sessionOrders.get(item.id);
  }

  function formatCorrectAnswer(q) {
    return Array.isArray(q.ans) ? q.ans.map(i => q.opts[Number(i)]).join(", ") : (q.opts[Number(q.ans)] || "");
  }

  function buildPool(doShuffle) {
    const capVal = $("capFilter").value;
    const typeVal = $("typeFilter").value;
    pool = QUESTIONS.filter(q => {
      const capOk = capVal === "all" ? true : capVal === "errors" ? state.errors.includes(q.id) : String(q.cap) === capVal;
      const typeOk = typeVal === "all" ? true : q.type === typeVal;
      return capOk && typeOk;
    });
    if (doShuffle) pool = shuffle(pool);
    qIdx = 0;
    showingResult = false;
    roundHits = 0;
    roundXp = 0;
    roundErrors = [];
    sessionAnswered.clear();
    sessionOrders.clear();
    renderQuiz();
  }

  function applyQuizStyles(item, chosenOrig, optsEl) {
    const isMs = item.type === "ms";
    const ansList = isMs ? item.ans.map(Number) : [Number(item.ans)];
    const chosenList = Array.isArray(chosenOrig) ? chosenOrig.map(Number) : [Number(chosenOrig)];

    [...optsEl.children].forEach(b => {
      const origIdx = Number(b.dataset.origIdx);
      b.classList.remove("selected", "ok", "err", "missed");
      const right = ansList.includes(origIdx);
      const picked = chosenList.includes(origIdx);
      if (picked && right) b.classList.add("ok");
      else if (picked && !right) b.classList.add("err");
      else if (!picked && right) b.classList.add(isMs ? "missed" : "ok");
      b.disabled = true;
    });
  }

  function showFeedback(el, text, cls) {
    el.textContent = text;
    el.className = "feedback " + cls;
  }

  function renderQuizResult() {
    showingResult = true;
    $("quizCardBody").classList.add("hidden");
    $("emptyQuizBox").classList.add("hidden");
    $("quizResultBox").classList.remove("hidden");

    const answeredCount = sessionAnswered.size;
    const errs = roundErrors.length;
    const acc = answeredCount ? Math.round((roundHits / answeredCount) * 100) : 0;

    $("resHits").textContent = String(roundHits);
    $("resErrs").textContent = String(errs);
    $("resAcc").textContent = `${acc}%`;
    $("resXp").textContent = `+${roundXp}`;
    $("resTitle").textContent = acc >= 85 ? "Excelente domínio!" : acc >= 60 ? "Ótimo avanço!" : "Boa revisão!";
    $("resSubtitle").textContent = `${answeredCount} de ${pool.length} questões respondidas nesta rodada.`;
    $("resPracticeErrBtn").classList.toggle("hidden", errs === 0);
  }

  function renderQuiz() {
    $("quizResultBox").classList.add("hidden");
    if (!pool.length) {
      $("emptyQuizBox").classList.remove("hidden");
      $("quizCardBody").classList.add("hidden");
      return;
    }

    $("emptyQuizBox").classList.add("hidden");
    $("quizCardBody").classList.remove("hidden");

    const item = pool[qIdx];
    $("qRoundFill").style.width = `${((qIdx + 1) / pool.length) * 100}%`;
    $("qBadge").textContent = `${item.id} • ${item.type.toUpperCase()}`;
    $("qChapter").textContent = `2 Reis ${item.cap}`;
    $("qCounter").textContent = `${qIdx + 1} / ${pool.length}`;
    $("qText").textContent = item.q;

    const streakPill = $("qStreak");
    streakPill.textContent = `${state.streak} seguidas`;
    streakPill.classList.toggle("hidden", state.streak < 2);

    $("qHint").classList.toggle("hidden", item.type !== "ms");

    const confirmBtn = $("confirmMsBtn");
    const optsEl = $("qOpts");
    optsEl.innerHTML = "";
    msSet = new Set();

    const prev = sessionAnswered.get(item.id);
    const keyLabels = item.type === "vf" ? ["V", "F"] : ["A", "B", "C", "D"];
    const order = getOptionOrder(item);

    order.forEach((origIdx, dispIdx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "opt";
      b.dataset.origIdx = String(origIdx);
      b.innerHTML = `<span class="opt-key">${keyLabels[dispIdx] || dispIdx + 1}</span><span class="opt-label">${escapeHtml(item.opts[origIdx])}</span>`;
      b.addEventListener("click", () => {
        if (sessionAnswered.has(item.id)) return;
        if (item.type === "ms") {
          if (msSet.has(origIdx)) {
            msSet.delete(origIdx);
            b.classList.remove("selected");
          } else {
            msSet.add(origIdx);
            b.classList.add("selected");
          }
          confirmBtn.disabled = msSet.size === 0;
          return;
        }
        finishQ(item, origIdx === Number(item.ans), origIdx, optsEl);
      });
      optsEl.appendChild(b);
    });

    if (prev) {
      confirmBtn.classList.add("hidden");
      applyQuizStyles(item, prev.chosenOrig, optsEl);
      showFeedback($("qFeedback"), prev.msg, prev.ok ? "is-ok" : "is-err");
    } else {
      $("qFeedback").className = "feedback hidden";
      if (item.type === "ms") {
        confirmBtn.classList.remove("hidden");
        confirmBtn.disabled = true;
        confirmBtn.onclick = () => {
          if (sessionAnswered.has(item.id) || msSet.size === 0) return;
          const chosenList = [...msSet].sort((a, b) => a - b);
          const expectedList = item.ans.map(Number).sort((a, b) => a - b);
          const ok = chosenList.length === expectedList.length && expectedList.every((v, idx) => v === chosenList[idx]);
          finishQ(item, ok, chosenList, optsEl);
        };
      } else {
        confirmBtn.classList.add("hidden");
        confirmBtn.onclick = null;
      }
    }

    $("prevQBtn").disabled = qIdx === 0;
    const isLast = qIdx + 1 >= pool.length;
    $("nextQBtn").textContent = isLast ? (sessionAnswered.size > 0 ? "Ver resultado" : "Voltar ao início") : "Próxima";
  }

  function finishQ(item, ok, chosenOrig, optsEl) {
    state.attempts += 1;
    bumpChapterStat(item.cap, ok);
    recordStudyActivity(1);

    let gained = 0;
    let msg = "";

    if (ok) {
      state.hits += 1;
      roundHits += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;

      const clearedErr = state.errors.includes(item.id);
      if (clearedErr) {
        state.errors = state.errors.filter(id => id !== item.id);
        gained = 20;
      } else {
        gained = 15;
      }
      if (state.streak > 0 && state.streak % 5 === 0) {
        gained += 5;
        msg = `Acertou (+${gained} XP • bônus 5 seguidas)! ${item.exp}`;
      } else if (clearedErr) {
        msg = `Erro vencido (+${gained} XP)! ${item.exp}`;
      } else {
        msg = `Acertou (+${gained} XP)! ${item.exp}`;
      }
      state.xp += gained;
      roundXp += gained;
    } else {
      state.streak = 0;
      if (!state.errors.includes(item.id)) state.errors.push(item.id);
      if (!roundErrors.includes(item.id)) roundErrors.push(item.id);
      msg = `Registrado em Erros. ${item.exp}`;
      vibrate(40);
    }

    sessionAnswered.set(item.id, { chosenOrig, ok, msg });
    $("confirmMsBtn").classList.add("hidden");
    applyQuizStyles(item, chosenOrig, optsEl);
    showFeedback($("qFeedback"), msg, ok ? "is-ok" : "is-err");
    renderTrilha();
    save();

    const streakPill = $("qStreak");
    streakPill.textContent = `${state.streak} seguidas`;
    streakPill.classList.toggle("hidden", state.streak < 2);
    if (qIdx + 1 >= pool.length && sessionAnswered.size > 0) $("nextQBtn").textContent = "Ver resultado";
  }

  $("shuffleOptsChk").addEventListener("change", e => {
    state.shuffleOpts = e.target.checked;
    $("settingShuffleOpts").checked = state.shuffleOpts;
    sessionOrders.clear();
    save();
    renderQuiz();
  });

  $("capFilter").addEventListener("change", () => {
    if (studyMode === "quiz") buildPool(false);
    else if (studyMode === "short") buildShortPool(false);
    else buildFlashPool(false);
  });
  $("typeFilter").addEventListener("change", () => buildPool(false));
  $("shuffleQBtn").addEventListener("click", () => {
    if (studyMode === "quiz") { buildPool(true); showToast("Questões embaralhadas!"); }
    else if (studyMode === "short") { buildShortPool(true); showToast("Desafios embaralhados!"); }
    else { buildFlashPool(true); showToast("Flashcards embaralhados!"); }
  });
  $("backToAllBtn").addEventListener("click", () => {
    $("capFilter").value = "all";
    $("typeFilter").value = "all";
    buildPool(false);
  });
  $("prevQBtn").addEventListener("click", () => { if (qIdx > 0) { qIdx -= 1; renderQuiz(); } });
  $("nextQBtn").addEventListener("click", () => {
    if (!pool.length) return;
    if (qIdx + 1 >= pool.length) {
      if (sessionAnswered.size > 0) renderQuizResult();
      else { qIdx = 0; renderQuiz(); }
      return;
    }
    qIdx += 1;
    renderQuiz();
  });

  $("resPracticeErrBtn").addEventListener("click", () => {
    pool = QUESTIONS.filter(q => roundErrors.includes(q.id));
    qIdx = 0;
    showingResult = false;
    roundHits = 0;
    roundXp = 0;
    roundErrors = [];
    sessionAnswered.clear();
    sessionOrders.clear();
    renderQuiz();
  });
  $("resRestartBtn").addEventListener("click", () => buildPool(true));
  $("resTrilhaBtn").addEventListener("click", () => goToTab("trilha"));

  // Resposta Curta (Recuperação Ativa)
  let saPool = [...SHORT_ANSWERS];
  let saIdx = 0;
  const saSolvedSession = new Set();

  function buildShortPool(doShuffle) {
    const capVal = $("capFilter").value;
    saPool = SHORT_ANSWERS.filter(s => (capVal === "all" || capVal === "errors") ? true : String(s.cap) === capVal);
    if (doShuffle) saPool = shuffle(saPool);
    saIdx = 0;
    renderShort();
  }

  function renderShort() {
    if (!saPool.length) {
      $("saCounter").textContent = "0 / 0";
      $("saChapter").textContent = "—";
      $("saPrompt").textContent = "Nenhum desafio para este capítulo.";
      $("saSubmitBtn").disabled = true;
      $("saRevealBtn").disabled = true;
      return;
    }
    $("saSubmitBtn").disabled = false;
    $("saRevealBtn").disabled = false;
    const item = saPool[saIdx];
    $("saCounter").textContent = `${saIdx + 1} / ${saPool.length}`;
    $("saChapter").textContent = `2 Reis ${item.cap}`;
    $("saPrompt").textContent = item.q;
    $("saInput").value = "";
    $("saFeedback").className = "feedback hidden";
    $("saPrevBtn").disabled = saIdx === 0;
  }

  $("saForm").addEventListener("submit", e => {
    e.preventDefault();
    if (!saPool.length) return;
    const item = saPool[saIdx];
    const userVal = normText($("saInput").value);
    if (!userVal) {
      showFeedback($("saFeedback"), "Digite uma palavra ou número antes de verificar.", "is-warn");
      return;
    }

    const targets = item.accepts.map(normText);
    const exact = targets.some(t => t === userVal);
    const near = !exact && targets.some(t => t.length >= 4 && Math.abs(t.length - userVal.length) <= 1 && editDistance(t, userVal) === 1);

    if (exact || near) {
      if (!saSolvedSession.has(item.id)) {
        saSolvedSession.add(item.id);
        state.xp += 18;
        recordStudyActivity(1);
        save();
        showFeedback($("saFeedback"), `${near ? "Quase exato! " : "Correto! "}(+18 XP) Resposta: ${item.a} • ${item.ref}`, "is-ok");
      } else {
        showFeedback($("saFeedback"), `Correto! Resposta: ${item.a} • ${item.ref}`, "is-ok");
      }
    } else {
      vibrate(35);
      showFeedback($("saFeedback"), `Não bateu. Tente novamente ou toque em "Revelar resposta".`, "is-err");
    }
  });

  $("saRevealBtn").addEventListener("click", () => {
    if (!saPool.length) return;
    const item = saPool[saIdx];
    showFeedback($("saFeedback"), `Resposta: ${item.a} • ${item.ref}`, "is-warn");
  });
  $("saPrevBtn").addEventListener("click", () => { if (saIdx > 0) { saIdx -= 1; renderShort(); } });
  $("saNextBtn").addEventListener("click", () => {
    if (!saPool.length) return;
    saIdx = (saIdx + 1) % saPool.length;
    renderShort();
  });

  // Flashcards com Leitner SRS real
  let fcSource = "quick";
  let fcPool = [];
  let fcIdx = 0;
  let fcFlipped = false;

  function buildFlashPool(doShuffle) {
    const capVal = $("capFilter").value;
    let items;
    if (fcSource === "quick") {
      items = FAST_CARDS.filter(c => {
        if (capVal === "all") return true;
        if (capVal === "errors") return (state.srs[c.id]?.box || 1) === 1;
        return String(c.cap) === capVal;
      }).map(c => ({ id: c.id, cap: c.cap, q: c.q, a: c.a, exp: c.exp, qRef: null }));
    } else {
      items = QUESTIONS.filter(q => {
        if (capVal === "all") return true;
        if (capVal === "errors") return state.errors.includes(q.id);
        return String(q.cap) === capVal;
      }).map(q => ({ id: q.id, cap: q.cap, q: q.q, a: formatCorrectAnswer(q), exp: q.exp, qRef: q.id }));
    }
    const now = Date.now();
    // Prioriza cards vencidos para revisão
    if (!doShuffle) {
      items.sort((a, b) => ((state.srs[a.id]?.nextDue || 0) <= now ? 0 : 1) - ((state.srs[b.id]?.nextDue || 0) <= now ? 0 : 1));
    }
    fcPool = doShuffle ? shuffle(items) : items;
    fcIdx = 0;
    fcFlipped = false;
    renderFlashcard();
  }

  function renderFlashcard() {
    $("fcCard").classList.remove("is-flipped");
    fcFlipped = false;

    const now = Date.now();
    const dueCount = fcPool.filter(item => (state.srs[item.id]?.nextDue || 0) <= now).length;
    $("fcDuePill").textContent = `${dueCount} p/ hoje`;

    if (!fcPool.length) {
      $("fcCounter").textContent = "0 / 0";
      $("fcChapter").textContent = "—";
      $("fcBoxPill").textContent = "—";
      $("fcFrontText").textContent = "Nenhum card neste filtro.";
      $("fcBackAnswer").textContent = "—";
      $("fcBackExp").textContent = "";
      $("fcMissBtn").disabled = true;
      $("fcHardBtn").disabled = true;
      $("fcHitBtn").disabled = true;
      return;
    }

    $("fcMissBtn").disabled = false;
    $("fcHardBtn").disabled = false;
    $("fcHitBtn").disabled = false;
    const item = fcPool[fcIdx];
    const box = state.srs[item.id]?.box || 1;
    $("fcCounter").textContent = `${fcIdx + 1} / ${fcPool.length}`;
    $("fcChapter").textContent = `2 Reis ${item.cap}`;
    $("fcBoxPill").textContent = `Caixa ${box}`;
    $("fcFrontText").textContent = item.q;
    $("fcBackAnswer").textContent = item.a;
    $("fcBackExp").textContent = item.exp;
  }

  function toggleFlip() {
    if (!fcPool.length) return;
    fcFlipped = !fcFlipped;
    $("fcCard").classList.toggle("is-flipped", fcFlipped);
  }

  function rateFlashcard(rating) {
    if (!fcPool.length) return;
    const item = fcPool[fcIdx];
    const prev = state.srs[item.id] || { box: 1, nextDue: 0 };
    const wasDue = prev.nextDue <= Date.now();

    if (rating === "miss") {
      state.srs[item.id] = { box: 1, nextDue: 0 };
      if (item.qRef && !state.errors.includes(item.qRef)) {
        state.errors.push(item.qRef);
      }
      showToast("Voltou para a Caixa 1 (revisar logo).");
    } else if (rating === "hard") {
      state.srs[item.id] = { box: prev.box, nextDue: Date.now() + 6 * 3600000 };
      showToast("Agendado para revisar em breve.");
    } else {
      const nextBox = Math.min(4, prev.box + 1);
      state.srs[item.id] = { box: nextBox, nextDue: Date.now() + BOX_DAYS[nextBox] * DAY_MS };
      if (wasDue) {
        state.xp += 5;
        recordStudyActivity(1);
        showToast(`Subiu p/ Caixa ${nextBox}! (+5 XP)`);
      } else {
        showToast(`Revisado! (Caixa ${nextBox})`);
      }
    }
    save();
    fcIdx = (fcIdx + 1) % fcPool.length;
    renderFlashcard();
  }

  $("fcCard").addEventListener("click", toggleFlip);
  $("fcCard").addEventListener("keydown", e => {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggleFlip(); }
  });
  $("fcSourceQuickBtn").addEventListener("click", () => {
    fcSource = "quick";
    $("fcSourceQuickBtn").classList.add("active");
    $("fcSourceQuizBtn").classList.remove("active");
    buildFlashPool(false);
  });
  $("fcSourceQuizBtn").addEventListener("click", () => {
    fcSource = "quiz";
    $("fcSourceQuizBtn").classList.add("active");
    $("fcSourceQuickBtn").classList.remove("active");
    buildFlashPool(false);
  });
  $("fcMissBtn").addEventListener("click", () => rateFlashcard("miss"));
  $("fcHardBtn").addEventListener("click", () => rateFlashcard("hard"));
  $("fcHitBtn").addEventListener("click", () => rateFlashcard("hit"));
  $("fcPrevBtn").addEventListener("click", () => {
    if (!fcPool.length) return;
    fcIdx = (fcIdx - 1 + fcPool.length) % fcPool.length;
    renderFlashcard();
  });
  $("fcNextBtn").addEventListener("click", () => {
    if (!fcPool.length) return;
    fcIdx = (fcIdx + 1) % fcPool.length;
    renderFlashcard();
  });

  // Atalhos de teclado globais para Quiz/Flashcards
  document.addEventListener("keydown", e => {
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    if (currentTab === "quiz" && studyMode === "flash") {
      if (e.key === " ") { e.preventDefault(); toggleFlip(); }
      else if (e.key === "ArrowRight") $("fcNextBtn").click();
      else if (e.key === "ArrowLeft") $("fcPrevBtn").click();
      return;
    }
    if (currentTab !== "quiz" || studyMode !== "quiz" || showingResult) return;
    const item = pool[qIdx];
    if (!item) return;
    if (["1", "2", "3", "4"].includes(e.key)) {
      const btn = $("qOpts").children[Number(e.key) - 1];
      if (btn && !btn.disabled) btn.click();
    } else if (e.key === "ArrowRight") $("nextQBtn").click();
    else if (e.key === "ArrowLeft" && !$("prevQBtn").disabled) $("prevQBtn").click();
    else if (e.key === "Enter") {
      if (sessionAnswered.has(item.id)) $("nextQBtn").click();
      else if (item.type === "ms" && !$("confirmMsBtn").disabled) $("confirmMsBtn").click();
    }
  });

  // Jogo Fato x Capítulo (blindado contra race condition & pausa fora da aba)
  let roundIdx = 0;
  let gameSessionId = 0;
  let selLeft = null;
  let selRight = null;
  let matched = 0;
  let misses = 0;
  let gameLocked = false;
  let gameElapsedMs = 0;
  let gameRunStart = null;
  let gameTickId = null;

  function pauseGameClock() {
    if (gameRunStart !== null) {
      gameElapsedMs += Date.now() - gameRunStart;
      gameRunStart = null;
    }
    clearInterval(gameTickId);
    gameTickId = null;
  }

  function startGameClock() {
    if (gameRunStart !== null || matched === PAIR_SETS[roundIdx].length) return;
    gameRunStart = Date.now();
    gameTickId = setInterval(() => {
      const sec = Math.floor((gameElapsedMs + (Date.now() - gameRunStart)) / 1000);
      $("gameTimer").textContent = formatSec(sec);
    }, 500);
  }

  function updateGameStats(total) {
    $("gameRoundLabel").textContent = `Rodada ${roundIdx + 1} / ${PAIR_SETS.length}`;
    $("matchStatus").innerHTML = `Pares: <strong>${matched} / ${total}</strong>`;
    $("matchMisses").innerHTML = `Erros: <strong>${misses}</strong>`;
    const rBest = state.bestRoundSec[roundIdx];
    const bestEl = $("gameBestLabel");
    if (rBest) {
      bestEl.textContent = `Recorde: ${formatSec(rBest)}`;
      bestEl.classList.remove("hidden");
    } else {
      bestEl.classList.add("hidden");
    }
  }

  function tryMatch(total, mySession) {
    if (!selLeft || !selRight) return;
    if (selLeft.dataset.answer === selRight.dataset.value) {
      selLeft.classList.remove("selected");
      selRight.classList.remove("selected");
      selLeft.classList.add("matched");
      selRight.classList.add("matched");
      selLeft.disabled = true;
      selRight.disabled = true;
      selLeft = null;
      selRight = null;
      matched += 1;

      const today = todayKey();
      const roundKey = `${today}:${roundIdx}`;
      const alreadyRewarded = Boolean(state.gameRewardDay[roundKey]);

      if (!alreadyRewarded) state.xp += 10;

      if (matched === total) {
        pauseGameClock();
        const elapsed = Math.max(1, Math.floor(gameElapsedMs / 1000));
        $("gameTimer").textContent = formatSec(elapsed);
        const stars = misses === 0 ? "★★★" : misses <= 2 ? "★★☆" : "★☆☆";

        const isRoundRecord = !state.bestRoundSec[roundIdx] || elapsed < state.bestRoundSec[roundIdx];
        if (isRoundRecord) state.bestRoundSec[roundIdx] = elapsed;
        if (!state.bestGameSec || elapsed < state.bestGameSec) state.bestGameSec = elapsed;

        let bonus = 5;
        if (!alreadyRewarded) {
          bonus = 30;
          state.gameRewardDay[roundKey] = true;
        }
        state.xp += bonus;
        state.gameWins += 1;
        recordStudyActivity(1);

        $("gameCompleteTitle").textContent = `Concluída ${stars}`;
        $("gameCompleteText").textContent = `${formatSec(elapsed)} • ${misses} erro(s) • +${bonus} XP${isRoundRecord ? " • Novo recorde!" : ""}`;
        $("gameCompleteBox").classList.remove("hidden");
        showToast(isRoundRecord ? `Recorde (${formatSec(elapsed)})! +${bonus} XP` : `Rodada vencida! +${bonus} XP`);
      }
      save();
      updateGameStats(total);
    } else {
      gameLocked = true;
      const a = selLeft;
      const b = selRight;
      a.classList.remove("selected");
      b.classList.remove("selected");
      a.classList.add("wrong-shake");
      b.classList.add("wrong-shake");
      misses += 1;
      vibrate(35);
      updateGameStats(total);
      setTimeout(() => {
        if (mySession !== gameSessionId) return;
        a.classList.remove("wrong-shake");
        b.classList.remove("wrong-shake");
        selLeft = null;
        selRight = null;
        gameLocked = false;
      }, 380);
    }
  }

  function initGame() {
    gameSessionId += 1;
    const mySession = gameSessionId;
    pauseGameClock();
    gameElapsedMs = 0;
    $("gameTimer").textContent = "00:00";
    $("gameCompleteBox").classList.add("hidden");

    const pairs = PAIR_SETS[roundIdx];
    selLeft = null;
    selRight = null;
    matched = 0;
    misses = 0;
    gameLocked = false;
    updateGameStats(pairs.length);

    const grid = $("matchGrid");
    grid.innerHTML = "";
    const leftCol = document.createElement("div");
    const rightCol = document.createElement("div");
    leftCol.className = "match-col";
    rightCol.className = "match-col";

    shuffle(pairs).forEach(([fact, capLabel]) => {
      const bl = document.createElement("button");
      bl.type = "button";
      bl.className = "match-btn";
      bl.textContent = fact;
      bl.dataset.answer = capLabel;
      bl.addEventListener("click", () => {
        if (gameLocked || bl.disabled) return;
        startGameClock();
        if (selLeft === bl) { bl.classList.remove("selected"); selLeft = null; return; }
        leftCol.querySelectorAll(".match-btn").forEach(x => x.classList.remove("selected"));
        bl.classList.add("selected");
        selLeft = bl;
        tryMatch(pairs.length, mySession);
      });
      leftCol.appendChild(bl);
    });

    shuffle(pairs.map(p => p[1])).forEach(capLabel => {
      const br = document.createElement("button");
      br.type = "button";
      br.className = "match-btn";
      br.textContent = capLabel;
      br.dataset.value = capLabel;
      br.addEventListener("click", () => {
        if (gameLocked || br.disabled) return;
        startGameClock();
        if (selRight === br) { br.classList.remove("selected"); selRight = null; return; }
        rightCol.querySelectorAll(".match-btn").forEach(x => x.classList.remove("selected"));
        br.classList.add("selected");
        selRight = br;
        tryMatch(pairs.length, mySession);
      });
      rightCol.appendChild(br);
    });

    grid.append(leftCol, rightCol);
  }

  $("resetGameBtn").addEventListener("click", initGame);
  const advanceRound = () => { roundIdx = (roundIdx + 1) % PAIR_SETS.length; initGame(); };
  $("nextRoundBtn").addEventListener("click", advanceRound);
  $("gameNextAfterWinBtn").addEventListener("click", advanceRound);

  // Prova: Submodos (Simulado Real com Nota vs Cronômetro Livre)
  function setExamSubMode(mode) {
    const isSim = mode === "sim";
    $("examSubModeSimBtn").classList.toggle("active", isSim);
    $("examSubModeSimBtn").setAttribute("aria-selected", String(isSim));
    $("examSubModeTimerBtn").classList.toggle("active", !isSim);
    $("examSubModeTimerBtn").setAttribute("aria-selected", String(!isSim));
    $("examSimPanel").classList.toggle("hidden", !isSim);
    $("examFreeTimerPanel").classList.toggle("hidden", isSim);
  }
  $("examSubModeSimBtn").addEventListener("click", () => setExamSubMode("sim"));
  $("examSubModeTimerBtn").addEventListener("click", () => setExamSubMode("timer"));

  let selectedExamSize = 10;
  let examIdx = 0;
  let examTickId = null;

  function setExamSize(n) {
    selectedExamSize = n;
    $("examSize10").classList.toggle("active", n === 10);
    $("examSize20").classList.toggle("active", n === 20);
    $("examSize30").classList.toggle("active", n === 30);
    const mins = n === 10 ? 15 : n === 20 ? 30 : 45;
    $("examTimeLabel").textContent = `Tempo limite sugerido: ${mins} minutos.`;
  }
  $("examSize10").addEventListener("click", () => setExamSize(10));
  $("examSize20").addEventListener("click", () => setExamSize(20));
  $("examSize30").addEventListener("click", () => setExamSize(30));

  function stopExamClock() {
    clearInterval(examTickId);
    examTickId = null;
  }

  function tickExamClock() {
    if (!state.activeExam) return stopExamClock();
    const rem = Math.max(0, Math.round((state.activeExam.endTime - Date.now()) / 1000));
    const total = Math.max(1, Math.round((state.activeExam.endTime - state.activeExam.startedAt) / 1000));
    $("examTimerDisplay").textContent = formatSec(rem);
    const fill = $("examTimerFill");
    fill.style.width = `${(rem / total) * 100}%`;
    fill.classList.toggle("is-err", rem <= 120);
    fill.classList.toggle("is-warn", rem > 120 && rem <= 300);
    if (rem <= 0) {
      finishExam(true);
    }
  }

  function startNewExam() {
    const picked = shuffle(QUESTIONS).slice(0, Math.min(selectedExamSize, QUESTIONS.length));
    const mins = selectedExamSize === 10 ? 15 : selectedExamSize === 20 ? 30 : 45;
    const now = Date.now();
    const orders = {};
    picked.forEach(q => {
      orders[q.id] = q.type === "vf" ? q.opts.map((_, i) => i) : shuffle(q.opts.map((_, i) => i));
    });
    state.activeExam = {
      size: picked.length,
      qIds: picked.map(q => q.id),
      orders,
      answers: {},
      flags: [],
      startedAt: now,
      endTime: now + mins * 60000
    };
    examIdx = 0;
    save();
    renderExamActive();
  }

  function renderExamActive() {
    const ex = state.activeExam;
    if (!ex) {
      $("examSetupView").classList.remove("hidden");
      $("examActiveView").classList.add("hidden");
      return;
    }
    $("examSetupView").classList.add("hidden");
    $("examResultView").classList.add("hidden");
    $("examActiveView").classList.remove("hidden");

    const q = QUESTIONS.find(x => x.id === ex.qIds[examIdx]);
    if (!q) return;

    $("examPalette").innerHTML = ex.qIds.map((id, i) => {
      const cls = [
        "pal-btn",
        i === examIdx ? "current" : "",
        ex.flags.includes(id) ? "flagged" : "",
        ex.answers[id] !== undefined ? "answered" : ""
      ].filter(Boolean).join(" ");
      return `<button type="button" class="${cls}" data-exam-jump="${i}">${i + 1}</button>`;
    }).join("");

    const isFlagged = ex.flags.includes(q.id);
    $("examFlagBtn").textContent = isFlagged ? "Desmarcar revisão" : "Marcar p/ revisar";
    $("examFlagBtn").classList.toggle("btn-warn-outline", isFlagged);
    $("examQMeta").textContent = `Questão ${examIdx + 1} de ${ex.qIds.length} • 2 Reis ${q.cap} • ${q.type.toUpperCase()}`;
    $("examQText").textContent = q.q;

    const order = ex.orders[q.id] || q.opts.map((_, i) => i);
    const keyLabels = q.type === "vf" ? ["V", "F"] : ["A", "B", "C", "D"];
    const currAns = ex.answers[q.id];
    const optsEl = $("examQOpts");
    optsEl.innerHTML = "";

    order.forEach((origIdx, dispIdx) => {
      const selected = q.type === "ms"
        ? Array.isArray(currAns) && currAns.includes(origIdx)
        : currAns === origIdx;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "opt" + (selected ? " selected" : "");
      b.innerHTML = `<span class="opt-key">${keyLabels[dispIdx] || dispIdx + 1}</span><span class="opt-label">${escapeHtml(q.opts[origIdx])}</span>`;
      b.addEventListener("click", () => {
        if (q.type === "ms") {
          const list = Array.isArray(ex.answers[q.id]) ? [...ex.answers[q.id]] : [];
          const p = list.indexOf(origIdx);
          if (p >= 0) list.splice(p, 1); else list.push(origIdx);
          if (list.length) ex.answers[q.id] = list; else delete ex.answers[q.id];
        } else {
          ex.answers[q.id] = origIdx;
        }
        save();
        renderExamActive();
      });
      optsEl.appendChild(b);
    });

    $("examPrevBtn").disabled = examIdx === 0;
    $("examNextBtn").disabled = examIdx + 1 >= ex.qIds.length;
    tickExamClock();
    if (!examTickId) examTickId = setInterval(tickExamClock, 500);
  }

  function finishExam(timedOut = false) {
    const ex = state.activeExam;
    if (!ex) return;
    stopExamClock();

    const total = ex.qIds.length;
    const elapsedSec = Math.max(1, Math.min(Math.round((ex.endTime - ex.startedAt) / 1000), Math.round((Date.now() - ex.startedAt) / 1000)));
    let hits = 0;
    const reviewRows = [];

    ex.qIds.forEach(id => {
      const q = QUESTIONS.find(x => x.id === id);
      if (!q) return;
      const chosen = ex.answers[id];
      let ok = false;
      if (q.type === "ms") {
        const exp = q.ans.map(Number).sort((a, b) => a - b);
        const got = Array.isArray(chosen) ? [...chosen].map(Number).sort((a, b) => a - b) : [];
        ok = exp.length === got.length && exp.every((v, i) => v === got[i]);
      } else {
        ok = chosen !== undefined && Number(chosen) === Number(q.ans);
      }

      state.attempts += 1;
      bumpChapterStat(q.cap, ok);
      if (ok) {
        hits += 1;
        state.hits += 1;
      } else if (!state.errors.includes(q.id)) {
        state.errors.push(q.id);
      }

      const gotText = chosen === undefined
        ? "Em branco"
        : Array.isArray(chosen) ? chosen.map(i => q.opts[i]).join(", ") : q.opts[chosen];
      reviewRows.push({ q, ok, gotText });
    });

    const errs = total - hits;
    const score = Number(((hits / total) * 10).toFixed(1));
    const xpGain = hits * 10 + (score >= 7 ? 25 : 0);
    state.xp += xpGain;
    recordStudyActivity(total);

    state.examHistory.unshift({
      date: todayKey(),
      size: total,
      hits,
      score,
      sec: elapsedSec
    });
    state.examHistory = state.examHistory.slice(0, 10);
    state.activeExam = null;
    save();
    renderTrilha();
    renderHistory();

    if (timedOut) {
      playChime();
      vibrate([200, 100, 200]);
      showToast("Tempo do simulado encerrado! Prova corrigida.");
    } else {
      showToast(`Simulado corrigido! Nota ${score.toFixed(1).replace(".", ",")} (+${xpGain} XP)`);
    }

    $("examActiveView").classList.add("hidden");
    $("examSetupView").classList.add("hidden");
    $("examResultView").classList.remove("hidden");

    const scoreEl = $("examScoreVal");
    scoreEl.textContent = score.toFixed(1).replace(".", ",");
    scoreEl.classList.toggle("is-ok", score >= 7);
    scoreEl.classList.toggle("is-err", score < 5);
    $("examScoreMsg").textContent = `${score >= 8 ? "Excelente desempenho!" : score >= 6 ? "Bom caminho — revise os erros!" : "Hora de reforçar os capítulos!"} (+${xpGain} XP)`;
    $("examResHits").textContent = String(hits);
    $("examResErrs").textContent = String(errs);
    $("examResTime").textContent = formatSec(elapsedSec);
    $("examResAvg").textContent = `${Math.round(elapsedSec / total)}s`;

    $("examReviewList").innerHTML = reviewRows.map((r, i) => `
      <div class="tile review-item ${r.ok ? "" : "is-wrong"}">
        <strong>${i + 1}. ${escapeHtml(r.q.q)}</strong>
        <p class="muted">Sua resposta: ${escapeHtml(r.gotText)}</p>
        <p class="error-answer">Correta: ${escapeHtml(formatCorrectAnswer(r.q))}</p>
        <p class="muted">${escapeHtml(r.q.exp)}</p>
      </div>
    `).join("");
  }

  $("startExamBtn").addEventListener("click", startNewExam);
  $("examPalette").addEventListener("click", e => {
    const b = e.target.closest("[data-exam-jump]");
    if (!b) return;
    examIdx = Number(b.dataset.examJump);
    renderExamActive();
  });
  $("examFlagBtn").addEventListener("click", () => {
    const ex = state.activeExam;
    if (!ex) return;
    const id = ex.qIds[examIdx];
    ex.flags = ex.flags.includes(id) ? ex.flags.filter(x => x !== id) : [...ex.flags, id];
    save();
    renderExamActive();
  });
  $("examPrevBtn").addEventListener("click", () => { if (examIdx > 0) { examIdx -= 1; renderExamActive(); } });
  $("examNextBtn").addEventListener("click", () => {
    if (state.activeExam && examIdx + 1 < state.activeExam.qIds.length) {
      examIdx += 1;
      renderExamActive();
    }
  });
  $("examNewBtn").addEventListener("click", () => {
    $("examResultView").classList.add("hidden");
    $("examSetupView").classList.remove("hidden");
  });

  // Confirmação em dois toques
  function armConfirm(btn, normalText, confirmText, action) {
    let armed = false;
    let resetTo = null;
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      if (!armed) {
        armed = true;
        btn.textContent = confirmText;
        btn.classList.add("danger-armed");
        resetTo = setTimeout(() => {
          armed = false;
          btn.textContent = normalText;
          btn.classList.remove("danger-armed");
        }, 4000);
      } else {
        clearTimeout(resetTo);
        armed = false;
        btn.textContent = normalText;
        btn.classList.remove("danger-armed");
        action();
      }
    });
  }
  armConfirm($("examFinishBtn"), "Entregar e corrigir prova", "Confirmar entrega?", () => finishExam(false));

  // Cronômetro Livre persistido
  let freeTimerId = null;

  function playChime() {
    if (!state.soundOn) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.16 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.16);
        osc.stop(ctx.currentTime + i * 0.16 + 0.5);
      });
    } catch (_) {}
  }

  function renderFreeTimer() {
    const ft = state.freeTimer;
    $("timerDisplay").textContent = formatSec(ft.remainingSec);
    const pct = ft.totalSec > 0 ? Math.max(0, (ft.remainingSec / ft.totalSec) * 100) : 0;
    const fill = $("timerProgressFill");
    fill.style.width = `${pct}%`;
    fill.classList.toggle("is-err", ft.remainingSec <= 300);
    fill.classList.toggle("is-warn", ft.remainingSec > 300 && ft.remainingSec <= 900);
    $("preset60Btn").classList.toggle("active", ft.totalSec === 3600);
    $("preset30Btn").classList.toggle("active", ft.totalSec === 1800);
    $("preset15Btn").classList.toggle("active", ft.totalSec === 900);
  }

  function tickFreeTimer() {
    const ft = state.freeTimer;
    if (!ft.running || !ft.endTime) return;
    ft.remainingSec = Math.max(0, Math.round((ft.endTime - Date.now()) / 1000));
    renderFreeTimer();
    if (ft.remainingSec <= 0) {
      ft.running = false;
      ft.endTime = null;
      clearInterval(freeTimerId);
      freeTimerId = null;
      $("timerStatus").textContent = "Tempo esgotado!";
      showToast("Tempo esgotado! Confira suas respostas.");
      playChime();
      vibrate([220, 100, 220]);
      save();
    }
  }

  function setFreePreset(sec) {
    clearInterval(freeTimerId);
    freeTimerId = null;
    state.freeTimer = { totalSec: sec, remainingSec: sec, endTime: null, running: false };
    $("timerStatus").textContent = "Pronto para iniciar.";
    renderFreeTimer();
    save();
  }

  $("preset60Btn").addEventListener("click", () => setFreePreset(3600));
  $("preset30Btn").addEventListener("click", () => setFreePreset(1800));
  $("preset15Btn").addEventListener("click", () => setFreePreset(900));
  $("startTimerBtn").addEventListener("click", () => {
    const ft = state.freeTimer;
    if (ft.running || ft.remainingSec <= 0) return;
    ft.running = true;
    ft.endTime = Date.now() + ft.remainingSec * 1000;
    $("timerStatus").textContent = "Tempo correndo...";
    freeTimerId = setInterval(tickFreeTimer, 500);
    save();
  });
  $("pauseTimerBtn").addEventListener("click", () => {
    const ft = state.freeTimer;
    if (!ft.running) return;
    ft.remainingSec = Math.max(0, Math.round((ft.endTime - Date.now()) / 1000));
    ft.running = false;
    ft.endTime = null;
    clearInterval(freeTimerId);
    freeTimerId = null;
    $("timerStatus").textContent = "Pausado.";
    renderFreeTimer();
    save();
  });
  $("resetTimerBtn").addEventListener("click", () => setFreePreset(state.freeTimer.totalSec));

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pauseGameClock();
    } else {
      if (state.freeTimer.running) tickFreeTimer();
      if (state.activeExam) tickExamClock();
    }
  });

  function renderSoundBtn() {
    $("soundToggleBtn").textContent = state.soundOn ? "Som: Ligado" : "Som: Mudo";
    $("soundToggleBtn").setAttribute("aria-pressed", String(state.soundOn));
    $("settingSound").checked = state.soundOn;
  }
  $("soundToggleBtn").addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    renderSoundBtn();
    save();
  });

  // Caderno de Erros com busca, filtro e nota pessoal
  function renderErrors() {
    const capVal = $("errCapFilter").value;
    const search = normText($("errSearchInput").value);
    const total = state.errors.length;
    $("errosCountLabel").textContent = total === 1 ? "1 questão para revisar." : `${total} questões para revisar.`;
    $("practiceErrorsBtn").disabled = total === 0;
    $("clearErrorsBtn").disabled = total === 0;

    const list = state.errors.map(id => QUESTIONS.find(x => x.id === id)).filter(q => {
      if (!q) return false;
      const capOk = capVal === "all" || String(q.cap) === capVal;
      const txtOk = !search || normText(`${q.id} ${q.q} ${q.exp} ${state.errorNotes[q.id] || ""}`).includes(search);
      return capOk && txtOk;
    });

    const el = $("errorsList");
    if (!list.length) {
      el.innerHTML = `<div class="empty-box" style="margin-top:12px;"><strong>${total ? "Nada encontrado nesse filtro" : "Tudo limpo!"}</strong><p class="muted">${total ? "Limpe a busca ou troque o capítulo." : "As questões que você errar aparecerão aqui."}</p></div>`;
      return;
    }

    el.innerHTML = list.map(q => `
      <article class="tile error-tile">
        <div class="row">
          <span class="pill subtle">${escapeHtml(q.id)} • 2 Reis ${q.cap}</span>
          <button type="button" class="btn-small" data-remove-err="${escapeHtml(q.id)}">Remover</button>
        </div>
        <p style="margin-top:8px;"><strong>${escapeHtml(q.q)}</strong></p>
        <p class="error-answer">Correta: ${escapeHtml(formatCorrectAnswer(q))}</p>
        <p class="muted">${escapeHtml(q.exp)}</p>
        <div class="note-box">
          <textarea data-note-id="${escapeHtml(q.id)}" placeholder="Sua anotação para não cair mais nesta pegadinha...">${escapeHtml(state.errorNotes[q.id] || "")}</textarea>
        </div>
      </article>
    `).join("");
  }

  $("errSearchInput").addEventListener("input", renderErrors);
  $("errCapFilter").addEventListener("change", renderErrors);
  $("errorsList").addEventListener("click", e => {
    const btn = e.target.closest("[data-remove-err]");
    if (!btn) return;
    state.errors = state.errors.filter(x => x !== btn.dataset.removeErr);
    renderErrors();
    save();
    showToast(`${btn.dataset.removeErr} removida.`);
  });
  $("errorsList").addEventListener("change", e => {
    const ta = e.target.closest("[data-note-id]");
    if (!ta) return;
    const id = ta.dataset.noteId;
    if (ta.value.trim()) state.errorNotes[id] = ta.value.trim().slice(0, 300);
    else delete state.errorNotes[id];
    save();
    showToast("Anotação salva!");
  });
  $("practiceErrorsBtn").addEventListener("click", () => {
    setStudyMode("quiz");
    $("capFilter").value = "errors";
    $("typeFilter").value = "all";
    buildPool(true);
    goToTab("quiz");
  });
  armConfirm($("clearErrorsBtn"), "Limpar todos", "Confirmar?", () => {
    state.errors = [];
    renderErrors();
    save();
    showToast("Caderno de Erros limpo.");
  });

  // Cronograma, Conquistas, Histórico & Preferências
  function renderSchedule() {
    const done = state.doneSchedule;
    $("schedProgressLabel").textContent = `${done.length} / ${SCHEDULE.length}`;
    $("schedProgressFill").style.width = `${(done.length / SCHEDULE.length) * 100}%`;
    $("scheduleList").innerHTML = SCHEDULE.map((s, i) => `
      <label class="tile sched-item ${done.includes(i) ? "is-done" : ""}">
        <input type="checkbox" data-sched="${i}" ${done.includes(i) ? "checked" : ""} />
        <span>${escapeHtml(s)}</span>
      </label>
    `).join("");
  }
  $("scheduleList").addEventListener("change", e => {
    const input = e.target.closest("[data-sched]");
    if (!input) return;
    const idx = Number(input.dataset.sched);
    state.doneSchedule = input.checked
      ? [...new Set([...state.doneSchedule, idx])]
      : state.doneSchedule.filter(x => x !== idx);
    renderSchedule();
    save();
  });

  function renderBadges() {
    const bestExam = state.examHistory.reduce((m, e) => Math.max(m, Number(e.score) || 0), 0);
    const medals = [
      { title: "Primeiros Passos", desc: "Responda 10 questões", ok: state.attempts >= 10 },
      { title: "Foco Total", desc: "Sequência de 10 acertos", ok: state.bestStreak >= 10 },
      { title: "Leitor de 2 Reis", desc: "Marque os 8 capítulos lidos", ok: state.readChapters.length === CHAPTERS.length },
      { title: "Mestre dos Pares", desc: "Vença 5 rodadas no Jogo", ok: state.gameWins >= 5 },
      { title: "Velocista", desc: "Feche o Jogo em até 25s", ok: Boolean(state.bestGameSec && state.bestGameSec <= 25) },
      { title: "Constância", desc: "3 dias seguidos estudando", ok: state.dailyStreak >= 3 },
      { title: "Aprovado!", desc: "Nota ≥ 8,0 no Simulado", ok: bestExam >= 8 },
      { title: "Porção Dobrada", desc: "Alcance 1.100 XP", ok: state.xp >= 1100 }
    ];
    $("badgesGrid").innerHTML = medals.map(m => `
      <div class="medal ${m.ok ? "unlocked" : ""}">
        <strong>${m.ok ? "★ " : "○ "}${escapeHtml(m.title)}</strong>
        <span class="muted">${escapeHtml(m.desc)}</span>
      </div>
    `).join("");
  }

  function renderHistory() {
    const el = $("examHistoryList");
    if (!state.examHistory.length) {
      el.innerHTML = `<p class="muted" style="margin-top:6px">Nenhum simulado entregue ainda. Faça um na aba <strong>Prova</strong>.</p>`;
      return;
    }
    el.innerHTML = state.examHistory.map(h => `
      <div class="tile hist-item">
        <span><strong>${escapeHtml(h.date)}</strong> • ${h.hits}/${h.size} acertos (${formatSec(h.sec || 0)})</span>
        <span class="pill ${h.score >= 7 ? "" : "warn-pill"}">Nota ${Number(h.score).toFixed(1).replace(".", ",")}</span>
      </div>
    `).join("");
  }

  function syncSettingsUI() {
    $("goalSelect").value = String(state.dailyGoal);
    $("settingSound").checked = state.soundOn;
    $("settingVibrate").checked = state.vibrateOn;
    $("settingShuffleOpts").checked = state.shuffleOpts;
    $("shuffleOptsChk").checked = state.shuffleOpts;
  }

  $("goalSelect").addEventListener("change", e => { state.dailyGoal = Number(e.target.value); save(); });
  $("settingSound").addEventListener("change", e => { state.soundOn = e.target.checked; renderSoundBtn(); save(); });
  $("settingVibrate").addEventListener("change", e => { state.vibrateOn = e.target.checked; save(); });
  $("settingShuffleOpts").addEventListener("change", e => {
    state.shuffleOpts = e.target.checked;
    $("shuffleOptsChk").checked = state.shuffleOpts;
    sessionOrders.clear();
    save();
    renderQuiz();
  });

  // Diagnóstico PWA
  function renderDiag() {
    $("diagStatus").textContent = navigator.onLine ? "Online" : "Offline";
    const bytes = new Blob([localStorage.getItem(KEY) || ""]).size;
    $("diagStorage").textContent = `${(bytes / 1024).toFixed(1)} KB`;
    if ("serviceWorker" in navigator) {
      $("diagSw").textContent = navigator.serviceWorker.controller ? "Ativo (v6)" : "Instalando...";
    } else {
      $("diagSw").textContent = "Não suportado";
    }
  }
  window.addEventListener("online", renderDiag);
  window.addEventListener("offline", renderDiag);

  let deferredInstall = null;
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferredInstall = e;
    $("installAppBtn").classList.remove("hidden");
  });
  $("installAppBtn").addEventListener("click", async () => {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    await deferredInstall.userChoice.catch(() => {});
    deferredInstall = null;
    $("installAppBtn").classList.add("hidden");
  });

  $("forceUpdateBtn").addEventListener("click", async () => {
    try {
      if ("serviceWorker" in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map(r => r.unregister()));
      }
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
      }
      showToast("Cache limpo! Recarregando...");
      setTimeout(() => window.location.reload(), 500);
    } catch (_) {
      window.location.reload();
    }
  });

  // Backup (Copiar/Colar + Arquivo .JSON + Reset)
  function applyBackupText(rawText) {
    try {
      const data = JSON.parse(rawText);
      if (typeof data !== "object" || data === null || typeof data.xp !== "number" || !Array.isArray(data.errors)) {
        showToast("Backup inválido.");
        return false;
      }
      state = sanitizeState(data);
      save();
      syncSettingsUI();
      renderSoundBtn();
      renderTrilha();
      renderSchedule();
      renderHistory();
      renderErrors();
      buildPool(false);
      initGame();
      renderFreeTimer();
      showToast("Progresso restaurado com sucesso!");
      return true;
    } catch (_) {
      showToast("Texto/JSON inválido.");
      return false;
    }
  }

  $("copyBackupBtn").addEventListener("click", async () => {
    const text = JSON.stringify(state);
    try {
      await navigator.clipboard.writeText(text);
      showToast("Backup copiado! Cole no WhatsApp/Notas.");
    } catch (_) {
      $("pasteBackupInput").value = text;
      $("pasteBackupBox").classList.remove("hidden");
      $("pasteBackupInput").select();
      showToast("Selecione e copie o texto abaixo.");
    }
  });
  $("pasteBackupBtn").addEventListener("click", () => {
    $("pasteBackupInput").value = "";
    $("pasteBackupBox").classList.toggle("hidden");
  });
  $("cancelBackupBtn").addEventListener("click", () => $("pasteBackupBox").classList.add("hidden"));
  $("applyBackupBtn").addEventListener("click", () => {
    if (applyBackupText($("pasteBackupInput").value.trim())) {
      $("pasteBackupBox").classList.add("hidden");
      $("pasteBackupInput").value = "";
    }
  });
  $("exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "progresso-eliseu-v6.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    showToast("Backup salvo em Downloads.");
  });
  $("importInput").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => { applyBackupText(String(reader.result)); e.target.value = ""; };
    reader.readAsText(file);
  });

  armConfirm($("resetBtn"), "Resetar tudo", "Confirmar?", () => {
    localStorage.removeItem(KEY);
    stopExamClock();
    clearInterval(freeTimerId);
    freeTimerId = null;
    state = defaultState();
    sessionAnswered.clear();
    sessionOrders.clear();
    saSolvedSession.clear();
    save();
    syncSettingsUI();
    renderSoundBtn();
    renderTrilha();
    renderSchedule();
    renderHistory();
    renderErrors();
    $("capFilter").value = "all";
    $("typeFilter").value = "all";
    buildPool(false);
    buildShortPool(false);
    buildFlashPool(false);
    initGame();
    renderFreeTimer();
    $("examSetupView").classList.remove("hidden");
    $("examActiveView").classList.add("hidden");
    $("examResultView").classList.add("hidden");
    showToast("Todo o progresso foi zerado.");
  });

  // Service Worker + banner de atualização
  if ("serviceWorker" in navigator) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").then(reg => {
        const promptUpdate = worker => {
          $("updateBanner").classList.remove("hidden");
          $("updateNowBtn").onclick = () => worker.postMessage({ type: "SKIP_WAITING" });
        };
        if (reg.waiting) promptUpdate(reg.waiting);
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", () => {
            if (nw.state === "installed" && navigator.serviceWorker.controller) promptUpdate(nw);
          });
        });
        renderDiag();
      }).catch(() => {});
    });
  }

  // Inicialização
  populateDynamicLabels();
  syncSettingsUI();
  renderSoundBtn();
  renderHUD();
  renderSummary();
  renderTrilha();
  renderQuiz();
  renderShort();
  renderErrors();
  renderSchedule();
  renderBadges();
  renderHistory();
  renderDiag();
  initGame();
  renderFreeTimer();
  if (state.freeTimer.running && state.freeTimer.endTime) {
    $("timerStatus").textContent = "Tempo correndo...";
    tickFreeTimer();
    if (state.freeTimer.running) freeTimerId = setInterval(tickFreeTimer, 500);
  }
  if (state.activeExam) renderExamActive();
  updateCountdown();
  setInterval(updateCountdown, 60000);

  const initialTab = new URLSearchParams(window.location.search).get("tab");
  if (initialTab && VALID_TABS.has(initialTab)) goToTab(initialTab);
})();
