(() => {
  const KEY = "arena_eliseu_site_v2";
  const $ = id => document.getElementById(id);

  function defaultState() {
    return {
      xp: 0,
      hits: 0,
      attempts: 0,
      streak: 0,
      bestStreak: 0,
      gameWins: 0,
      errors: [],
      readChapters: [],
      rewardedChapters: [],
      doneSchedule: []
    };
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
      const base = defaultState();
      const s = {
        xp: Math.max(0, Number(raw.xp) || 0),
        hits: Math.max(0, Number(raw.hits) || 0),
        attempts: Math.max(0, Number(raw.attempts) || 0),
        streak: Math.max(0, Number(raw.streak) || 0),
        bestStreak: Math.max(0, Number(raw.bestStreak) || 0),
        gameWins: Math.max(0, Number(raw.gameWins) || 0),
        errors: Array.isArray(raw.errors) ? [...new Set(raw.errors)] : base.errors,
        readChapters: Array.isArray(raw.readChapters) ? [...new Set(raw.readChapters.map(Number))] : base.readChapters,
        rewardedChapters: Array.isArray(raw.rewardedChapters) ? [...new Set(raw.rewardedChapters.map(Number))] : base.rewardedChapters,
        doneSchedule: Array.isArray(raw.doneSchedule) ? [...new Set(raw.doneSchedule.map(Number))] : base.doneSchedule
      };
      if (s.attempts < s.hits + s.errors.length) {
        s.attempts = s.hits + s.errors.length;
      }
      return s;
    } catch (_) {
      return defaultState();
    }
  }

  let state = loadState();

  function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (_) {}
    renderHUD();
    renderSummary();
    renderErrors();
  }

  function getRank(xp) {
    if (xp >= 1000) return "Nível 5 • Porção Dobrada";
    if (xp >= 700) return "Nível 4 • Mestre em 2 Reis";
    if (xp >= 400) return "Nível 3 • Atalaia de Dotã";
    if (xp >= 150) return "Nível 2 • Discípulo";
    return "Nível 1 • Iniciante";
  }

  function getAccuracy() {
    if (!state.attempts) return 0;
    return Math.min(100, Math.round((state.hits / state.attempts) * 100));
  }

  function renderHUD() {
    const xp = Math.max(0, Number(state.xp) || 0);
    const barPct = Math.min(100, (xp / 1000) * 100);
    $("rankLabel").textContent = getRank(xp);
    $("xpLabel").textContent = `${xp} / 1000 XP`;
    $("xpFill").style.width = `${barPct}%`;
    $("statHits").textContent = String(state.hits);
    $("statAccuracy").textContent = `${getAccuracy()}%`;
    $("statStreak").textContent = String(state.streak);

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
    $("sumWins").textContent = String(state.gameWins);
  }

  function updateCountdown() {
    const target = new Date("2027-01-23T14:00:00-03:00").getTime();
    const diff = target - Date.now();
    if (diff <= 0) {
      $("countdown").textContent = "Chegou o dia!";
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    $("countdown").textContent = `${d}d ${h}h ${m}m`;
  }

  // Navegação entre abas
  function goToTab(tabId) {
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    document.querySelectorAll(".tab-btn, .nav-item").forEach(b => {
      b.classList.toggle("active", b.dataset.tab === tabId);
    });
    const target = $("tab-" + tabId);
    if (target) target.classList.add("active");
    if (tabId === "erros") renderErrors();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".tab-btn, .nav-item").forEach(btn => {
    btn.addEventListener("click", () => goToTab(btn.dataset.tab));
  });

  // Trilha interativa
  function renderTrilha() {
    const done = state.readChapters;
    $("trilhaProgressLabel").textContent = `${done.length} / ${CHAPTERS.length} lidos`;
    $("trilhaProgressFill").style.width = `${(done.length / CHAPTERS.length) * 100}%`;

    const grid = $("trilhaGrid");
    grid.innerHTML = CHAPTERS.map(c => {
      const isRead = done.includes(c.cap);
      return `
        <div class="tile chapter-tile ${isRead ? "is-read" : ""}">
          <div>
            <strong>2 Reis ${c.cap} — ${c.title}</strong>
            <p class="muted">${c.resumo}</p>
          </div>
          <div class="tile-actions">
            <button type="button" class="btn-small ${isRead ? "btn-done" : ""}" data-read-cap="${c.cap}">
              ${isRead ? "Lido ✓" : "Marcar lido"}
            </button>
            <button type="button" class="btn-small primary" data-train-cap="${c.cap}">
              Treinar cap.
            </button>
          </div>
        </div>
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
          showToast(`2 Reis ${cap} marcado como lido! (+10 XP)`);
        }
      }
      renderTrilha();
      save();
      return;
    }

    const trainBtn = e.target.closest("[data-train-cap]");
    if (trainBtn) {
      const cap = trainBtn.dataset.trainCap;
      $("capFilter").value = cap;
      buildPool(false);
      goToTab("quiz");
    }
  });

  // Quiz
  let pool = [...QUESTIONS];
  let qIdx = 0;
  let msSet = new Set();
  const sessionAnswered = new Map();

  function buildPool(doShuffle) {
    const filter = $("capFilter").value;
    if (filter === "all") {
      pool = [...QUESTIONS];
    } else if (filter === "errors") {
      pool = QUESTIONS.filter(q => state.errors.includes(q.id));
    } else {
      pool = QUESTIONS.filter(q => String(q.cap) === filter);
    }
    if (doShuffle) pool = shuffle(pool);
    qIdx = 0;
    sessionAnswered.clear();
    renderQuiz();
  }

  function applyQuizStyles(item, chosen, optsEl) {
    const isMs = item.type === "ms";
    const ansList = isMs ? item.ans.map(Number) : [Number(item.ans)];
    const chosenList = Array.isArray(chosen) ? chosen.map(Number) : [Number(chosen)];

    [...optsEl.children].forEach((b, i) => {
      b.classList.remove("selected", "ok", "err", "missed");
      const isRight = ansList.includes(i);
      const isPicked = chosenList.includes(i);
      if (isPicked && isRight) {
        b.classList.add("ok");
      } else if (isPicked && !isRight) {
        b.classList.add("err");
      } else if (!isPicked && isRight) {
        b.classList.add(isMs ? "missed" : "ok");
      }
      b.disabled = true;
    });
  }

  function showFeedback(text, ok) {
    const fb = $("qFeedback");
    fb.textContent = text;
    fb.className = "feedback " + (ok ? "is-ok" : "is-err");
  }

  function renderQuiz() {
    const emptyBox = $("emptyQuizBox");
    const bodyBox = $("quizCardBody");

    if (!pool.length) {
      emptyBox.classList.remove("hidden");
      bodyBox.classList.add("hidden");
      return;
    }

    emptyBox.classList.add("hidden");
    bodyBox.classList.remove("hidden");

    const item = pool[qIdx];
    const typeLabel = item.type.toUpperCase();
    $("qBadge").textContent = `${item.id} • ${typeLabel}`;
    $("qChapter").textContent = `2 Reis ${item.cap}`;
    $("qCounter").textContent = `${qIdx + 1} / ${pool.length}`;
    $("qText").textContent = item.q;

    const streakPill = $("qStreak");
    if (state.streak >= 2) {
      streakPill.textContent = `${state.streak} seguidas`;
      streakPill.classList.remove("hidden");
    } else {
      streakPill.classList.add("hidden");
    }

    const qHint = $("qHint");
    qHint.classList.toggle("hidden", item.type !== "ms");

    const confirmBtn = $("confirmMsBtn");
    const fb = $("qFeedback");
    const optsEl = $("qOpts");
    optsEl.innerHTML = "";
    msSet = new Set();

    const previous = sessionAnswered.get(item.id);

    item.opts.forEach((label, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "opt";
      b.textContent = label;
      b.addEventListener("click", () => {
        if (sessionAnswered.has(item.id)) return;
        if (item.type === "ms") {
          if (msSet.has(i)) {
            msSet.delete(i);
            b.classList.remove("selected");
          } else {
            msSet.add(i);
            b.classList.add("selected");
          }
          confirmBtn.disabled = msSet.size === 0;
          return;
        }
        const ok = i === Number(item.ans);
        finishQ(item, ok, i, optsEl);
      });
      optsEl.appendChild(b);
    });

    if (previous) {
      confirmBtn.classList.add("hidden");
      applyQuizStyles(item, previous.chosen, optsEl);
      showFeedback(previous.msg, previous.ok);
    } else {
      fb.className = "feedback hidden";
      if (item.type === "ms") {
        confirmBtn.classList.remove("hidden");
        confirmBtn.disabled = true;
        confirmBtn.onclick = () => {
          if (sessionAnswered.has(item.id) || msSet.size === 0) return;
          const chosenList = [...msSet].sort((a, b) => a - b);
          const expectedList = item.ans.map(Number).sort((a, b) => a - b);
          const ok = chosenList.length === expectedList.length &&
            expectedList.every((v, idx) => v === chosenList[idx]);
          finishQ(item, ok, chosenList, optsEl);
        };
      } else {
        confirmBtn.classList.add("hidden");
        confirmBtn.onclick = null;
      }
    }

    $("prevQBtn").disabled = qIdx === 0;
  }

  function finishQ(item, ok, chosen, optsEl) {
    state.attempts += 1;
    let msg = "";

    if (ok) {
      state.hits += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;

      const clearedError = state.errors.includes(item.id);
      if (clearedError) {
        state.errors = state.errors.filter(id => id !== item.id);
        state.xp += 20;
        msg = `Erro vencido (+20 XP)! ${item.exp}`;
      } else {
        state.xp += 15;
        msg = `Acertou (+15 XP)! ${item.exp}`;
      }
    } else {
      state.streak = 0;
      if (!state.errors.includes(item.id)) {
        state.errors.push(item.id);
      }
      msg = `Registrado em Erros. ${item.exp}`;
    }

    sessionAnswered.set(item.id, { chosen, ok, msg });
    $("confirmMsBtn").classList.add("hidden");
    applyQuizStyles(item, chosen, optsEl);
    showFeedback(msg, ok);
    save();

    const streakPill = $("qStreak");
    if (state.streak >= 2) {
      streakPill.textContent = `${state.streak} seguidas`;
      streakPill.classList.remove("hidden");
    } else {
      streakPill.classList.add("hidden");
    }
  }

  $("capFilter").addEventListener("change", () => buildPool(false));
  $("shuffleQBtn").addEventListener("click", () => {
    buildPool(true);
    showToast("Questões embaralhadas!");
  });
  $("backToAllBtn").addEventListener("click", () => {
    $("capFilter").value = "all";
    buildPool(false);
  });
  $("prevQBtn").addEventListener("click", () => {
    if (qIdx > 0) {
      qIdx -= 1;
      renderQuiz();
    }
  });
  $("nextQBtn").addEventListener("click", () => {
    if (!pool.length) return;
    if (qIdx + 1 >= pool.length) {
      qIdx = 0;
      showToast("Fim da rodada! Voltando para a questão 1.");
    } else {
      qIdx += 1;
    }
    renderQuiz();
  });

  // Jogo Fato x Capítulo
  let roundIdx = 0;
  let selLeft = null;
  let selRight = null;
  let matched = 0;
  let misses = 0;
  let gameLocked = false;

  function updateGameStats(total) {
    $("gameRoundLabel").textContent = `Rodada ${roundIdx + 1} / ${PAIR_SETS.length}`;
    $("matchStatus").innerHTML = `Pares: <strong>${matched} / ${total}</strong>`;
    $("matchMisses").innerHTML = `Erros: <strong>${misses}</strong>`;
  }

  function tryMatch(total) {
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
      state.xp += 10;

      if (matched === total) {
        state.xp += 30;
        state.gameWins += 1;
        showToast("Rodada concluída! +30 XP de bônus!");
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
      updateGameStats(total);
      setTimeout(() => {
        a.classList.remove("wrong-shake");
        b.classList.remove("wrong-shake");
        selLeft = null;
        selRight = null;
        gameLocked = false;
      }, 420);
    }
  }

  function initGame() {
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
        leftCol.querySelectorAll(".match-btn").forEach(x => x.classList.remove("selected"));
        bl.classList.add("selected");
        selLeft = bl;
        tryMatch(pairs.length);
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
        rightCol.querySelectorAll(".match-btn").forEach(x => x.classList.remove("selected"));
        br.classList.add("selected");
        selRight = br;
        tryMatch(pairs.length);
      });
      rightCol.appendChild(br);
    });

    grid.append(leftCol, rightCol);
  }

  $("resetGameBtn").addEventListener("click", initGame);
  $("nextRoundBtn").addEventListener("click", () => {
    roundIdx = (roundIdx + 1) % PAIR_SETS.length;
    initGame();
  });

  // Simulador de Prova (baseado em relógio real)
  let totalSec = 3600;
  let remainingSec = 3600;
  let endTime = null;
  let timerId = null;

  function renderTimer() {
    const mins = String(Math.floor(remainingSec / 60)).padStart(2, "0");
    const secs = String(remainingSec % 60).padStart(2, "0");
    $("timerDisplay").textContent = `${mins}:${secs}`;

    const pct = totalSec > 0 ? Math.max(0, (remainingSec / totalSec) * 100) : 0;
    const fill = $("timerProgressFill");
    fill.style.width = `${pct}%`;
    fill.classList.toggle("is-err", remainingSec <= 300);
    fill.classList.toggle("is-warn", remainingSec > 300 && remainingSec <= 900);
  }

  function stopTimerInterval() {
    clearInterval(timerId);
    timerId = null;
  }

  function setTimerPreset(seconds) {
    stopTimerInterval();
    endTime = null;
    totalSec = seconds;
    remainingSec = seconds;
    $("preset60Btn").classList.toggle("active", seconds === 3600);
    $("preset15Btn").classList.toggle("active", seconds === 900);
    $("timerStatus").textContent = "Pronto para iniciar.";
    renderTimer();
  }

  $("preset60Btn").addEventListener("click", () => setTimerPreset(3600));
  $("preset15Btn").addEventListener("click", () => setTimerPreset(900));

  $("startTimerBtn").addEventListener("click", () => {
    if (timerId || remainingSec <= 0) return;
    endTime = Date.now() + remainingSec * 1000;
    $("timerStatus").textContent = "Tempo correndo...";
    timerId = setInterval(() => {
      remainingSec = Math.max(0, Math.round((endTime - Date.now()) / 1000));
      renderTimer();
      if (remainingSec <= 0) {
        stopTimerInterval();
        endTime = null;
        $("timerStatus").textContent = "Tempo esgotado!";
        showToast("Tempo esgotado! Confira suas respostas.");
        if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      }
    }, 500);
  });

  $("pauseTimerBtn").addEventListener("click", () => {
    if (!timerId) return;
    remainingSec = Math.max(0, Math.round((endTime - Date.now()) / 1000));
    stopTimerInterval();
    endTime = null;
    $("timerStatus").textContent = "Pausado.";
    renderTimer();
  });

  $("resetTimerBtn").addEventListener("click", () => setTimerPreset(totalSec));

  // Confirmação em dois toques (mais seguro no celular)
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

  // Caderno de Erros
  function formatCorrectAnswer(q) {
    if (Array.isArray(q.ans)) {
      return q.ans.map(idx => q.opts[Number(idx)]).join(", ");
    }
    return q.opts[Number(q.ans)] || "";
  }

  function renderErrors() {
    const errs = state.errors;
    const count = errs.length;
    $("errosCountLabel").textContent = count === 1
      ? "1 questão para revisar."
      : `${count} questões para revisar.`;
    $("practiceErrorsBtn").disabled = count === 0;
    $("clearErrorsBtn").disabled = count === 0;

    const el = $("errorsList");
    if (!count) {
      el.innerHTML = `<div class="empty-box" style="margin-top:12px;"><strong>Tudo limpo!</strong><p class="muted">As questões que você errar no Quiz aparecerão aqui.</p></div>`;
      return;
    }

    el.innerHTML = errs.map(id => {
      const q = QUESTIONS.find(x => x.id === id);
      if (!q) return "";
      return `
        <div class="tile error-tile">
          <div class="row">
            <span class="pill subtle">${q.id} • 2 Reis ${q.cap}</span>
            <button type="button" class="btn-small" data-remove-err="${q.id}">Remover</button>
          </div>
          <p style="margin-top:8px;"><strong>${q.q}</strong></p>
          <p class="error-answer">Correta: ${formatCorrectAnswer(q)}</p>
          <p class="muted">${q.exp}</p>
        </div>
      `;
    }).join("");
  }

  $("errorsList").addEventListener("click", e => {
    const btn = e.target.closest("[data-remove-err]");
    if (!btn) return;
    const id = btn.dataset.removeErr;
    state.errors = state.errors.filter(x => x !== id);
    save();
    showToast(`${id} removida do Caderno de Erros.`);
  });

  $("practiceErrorsBtn").addEventListener("click", () => {
    $("capFilter").value = "errors";
    buildPool(true);
    goToTab("quiz");
  });

  armConfirm($("clearErrorsBtn"), "Limpar todos", "Confirmar?", () => {
    state.errors = [];
    save();
    showToast("Caderno de Erros limpo.");
  });

  // Cronograma
  function renderSchedule() {
    const done = state.doneSchedule;
    $("schedProgressLabel").textContent = `${done.length} / ${SCHEDULE.length}`;
    $("schedProgressFill").style.width = `${(done.length / SCHEDULE.length) * 100}%`;

    $("scheduleList").innerHTML = SCHEDULE.map((s, i) => {
      const checked = done.includes(i);
      return `
        <label class="tile sched-item ${checked ? "is-done" : ""}">
          <input type="checkbox" data-sched="${i}" ${checked ? "checked" : ""} />
          <span>${s}</span>
        </label>
      `;
    }).join("");
  }

  $("scheduleList").addEventListener("change", e => {
    const input = e.target.closest("[data-sched]");
    if (!input) return;
    const idx = Number(input.dataset.sched);
    if (input.checked) {
      state.doneSchedule = [...new Set([...state.doneSchedule, idx])];
    } else {
      state.doneSchedule = state.doneSchedule.filter(x => x !== idx);
    }
    renderSchedule();
    save();
  });

  // Backup (Exportar / Importar / Resetar)
  $("exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "progresso-eliseu.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    showToast("Backup salvo em Downloads (progresso-eliseu.json).");
  });

  $("importInput").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (typeof data.xp !== "number" || !Array.isArray(data.errors)) {
          showToast("Arquivo inválido para importação.");
          return;
        }
        state = {
          xp: Math.max(0, Number(data.xp) || 0),
          hits: Math.max(0, Number(data.hits) || 0),
          attempts: Math.max(0, Number(data.attempts) || 0),
          streak: Math.max(0, Number(data.streak) || 0),
          bestStreak: Math.max(0, Number(data.bestStreak) || 0),
          gameWins: Math.max(0, Number(data.gameWins) || 0),
          errors: [...new Set(data.errors)],
          readChapters: Array.isArray(data.readChapters) ? [...new Set(data.readChapters.map(Number))] : [],
          rewardedChapters: Array.isArray(data.rewardedChapters) ? [...new Set(data.rewardedChapters.map(Number))] : [],
          doneSchedule: Array.isArray(data.doneSchedule) ? [...new Set(data.doneSchedule.map(Number))] : []
        };
        if (state.attempts < state.hits + state.errors.length) {
          state.attempts = state.hits + state.errors.length;
        }
        save();
        renderTrilha();
        renderSchedule();
        buildPool(false);
        showToast("Progresso importado com sucesso!");
      } catch (_) {
        showToast("Não foi possível ler este JSON.");
      } finally {
        e.target.value = "";
      }
    };
    reader.readAsText(file);
  });

  armConfirm($("resetBtn"), "Resetar tudo", "Confirmar?", () => {
    localStorage.removeItem(KEY);
    state = defaultState();
    sessionAnswered.clear();
    save();
    renderTrilha();
    renderSchedule();
    $("capFilter").value = "all";
    buildPool(false);
    initGame();
    setTimerPreset(3600);
    showToast("Todo o progresso foi zerado.");
  });

  // Inicialização
  renderHUD();
  renderSummary();
  renderTrilha();
  renderQuiz();
  renderErrors();
  renderSchedule();
  initGame();
  renderTimer();
  updateCountdown();
  setInterval(updateCountdown, 60000);
})();
