const KEY = "arena_eliseu_site_v2";
const state = JSON.parse(localStorage.getItem(KEY) || '{"xp":0,"hits":0,"errors":[],"doneSchedule":[]}');

function save() {
  localStorage.setItem(KEY, JSON.stringify(state));
  renderHUD();
  renderErrors();
}

function getRank(xp) {
  if (xp >= 700) return "Nível 4 • Mestre em 2 Reis";
  if (xp >= 400) return "Nível 3 • Atalaia de Dotã";
  if (xp >= 150) return "Nível 2 • Discípulo";
  return "Nível 1 • Iniciante";
}

function renderHUD() {
  const currentXp = Number(state.xp) || 0;
  const xpBar = Math.min(1000, Math.max(0, currentXp));
  document.getElementById("rankLabel").textContent = getRank(currentXp);
  document.getElementById("xpLabel").textContent = `${currentXp} / 1000 XP`;
  document.getElementById("xpFill").style.width = `${(xpBar / 1000) * 100}%`;
  document.getElementById("errCountTop").textContent = String((state.errors || []).length);
  document.getElementById("sessionSummary").textContent = `Acertos: ${Number(state.hits) || 0} • Erros registrados: ${(state.errors || []).length}`;
}

function updateCountdown() {
  const target = new Date("2027-01-23T14:00:00-03:00").getTime();
  const diff = Math.max(0, target - Date.now());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  document.getElementById("countdown").textContent = `${d}d ${h}h ${m}m`;
}

function goToTab(tabId) {
  document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".tab-btn, .nav-item").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
  document.getElementById("tab-" + tabId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderTrilha() {
  const grid = document.getElementById("trilhaGrid");
  grid.innerHTML = CHAPTERS.map(c => `
    <div class="tile">
      <strong>2 Reis ${c.cap} — ${c.title}</strong>
      <p class="muted">${c.resumo}</p>
    </div>
  `).join("");
}

let pool = [...QUESTIONS], qIdx = 0, locked = false, msSet = new Set();
function renderQuiz() {
  const idx = qIdx % pool.length;
  const item = pool[idx];
  locked = false;
  msSet = new Set();
  document.getElementById("qBadge").textContent = `${item.id} • ${item.type.toUpperCase()}`;
  document.getElementById("qCounter").textContent = `${idx + 1} / ${pool.length}`;
  document.getElementById("qText").textContent = item.q;
  const fb = document.getElementById("qFeedback");
  fb.style.display = "none";
  const msBtn = document.getElementById("confirmMsBtn");
  msBtn.style.display = item.type === "ms" ? "inline-block" : "none";
  const opts = document.getElementById("qOpts");
  opts.innerHTML = "";

  item.opts.forEach((label, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "opt";
    b.textContent = label;
    b.onclick = () => {
      if (locked) return;
      if (item.type === "ms") {
        msSet.has(i) ? (msSet.delete(i), b.classList.remove("selected")) : (msSet.add(i), b.classList.add("selected"));
        return;
      }
      const expected = Number(item.ans);
      finishQ(item, i === expected, b, opts);
    };
    opts.appendChild(b);
  });

  msBtn.onclick = () => {
    if (locked) return;
    const expectedList = Array.isArray(item.ans) ? item.ans.map(Number).sort((a, b) => a - b) : [];
    const chosenList = [...msSet].map(Number).sort((a, b) => a - b);
    const ok = expectedList.length === chosenList.length && expectedList.every((v, idxVal) => v === chosenList[idxVal]);
    finishQ(item, ok, null, opts);
  };
}

function finishQ(item, ok, btn, opts) {
  locked = true;
  const fb = document.getElementById("qFeedback");
  fb.style.display = "block";
  state.errors = Array.isArray(state.errors) ? state.errors : [];

  if (ok) {
    if (btn) btn.classList.add("ok");
    state.xp = (Number(state.xp) || 0) + 15;
    state.hits = (Number(state.hits) || 0) + 1;
    state.errors = state.errors.filter(id => id !== item.id);
    fb.textContent = "Acertou (+15 XP)! " + item.exp;
  } else {
    if (btn) btn.classList.add("err");
    if (!Array.isArray(item.ans) && opts && opts.children[Number(item.ans)]) {
      opts.children[Number(item.ans)].classList.add("ok");
    }
    if (!state.errors.includes(item.id)) {
      state.errors.push(item.id);
    }
    fb.textContent = "Registrado em Erros. " + item.exp;
  }
  save();
}

document.getElementById("capFilter").onchange = e => {
  pool = e.target.value === "all" ? [...QUESTIONS] : QUESTIONS.filter(q => String(q.cap) === e.target.value);
  qIdx = 0;
  renderQuiz();
};
document.getElementById("nextQBtn").onclick = () => {
  qIdx++;
  renderQuiz();
};

function renderErrors() {
  const el = document.getElementById("errorsList");
  const errs = state.errors || [];
  if (!errs.length) {
    el.innerHTML = '<p class="muted">Nenhum erro registrado.</p>';
    return;
  }
  el.innerHTML = errs.map(id => {
    const q = QUESTIONS.find(x => x.id === id);
    return q ? `<div class="tile" style="margin-top:8px;"><strong>${q.id}</strong>: ${q.q}<br/><span class="muted">${q.exp}</span></div>` : "";
  }).join("");
}
document.getElementById("clearErrorsBtn").onclick = () => {
  state.errors = [];
  save();
};

function renderSchedule() {
  const el = document.getElementById("scheduleList");
  const done = state.doneSchedule || [];
  el.innerHTML = SCHEDULE.map((s, i) => `
    <label class="tile" style="display:flex;gap:8px;margin-top:8px;cursor:pointer;">
      <input type="checkbox" ${done.includes(i) ? "checked" : ""} onchange="toggleSched(${i}, this.checked)" />
      <span>${s}</span>
    </label>
  `).join("");
}
window.toggleSched = (i, checked) => {
  const current = state.doneSchedule || [];
  state.doneSchedule = checked ? [...new Set([...current, i])] : current.filter(x => x !== i);
  save();
};

// Jogo
let sel = null, matched = 0;
function initGame() {
  sel = null;
  matched = 0;
  document.getElementById("matchStatus").textContent = `Pares concluídos: 0 / ${PAIRS.length}`;
  const g = document.getElementById("matchGrid");
  g.innerHTML = "";
  const left = document.createElement("div"), right = document.createElement("div");
  left.style.display = right.style.display = "grid";
  left.style.gap = right.style.gap = "8px";
  const rightItems = [...PAIRS.map(p => p[1])].sort(() => Math.random() - 0.5);
  PAIRS.forEach(([l, r], idx) => {
    const bl = document.createElement("button");
    bl.type = "button";
    bl.textContent = l;
    bl.dataset.r = r;
    bl.onclick = () => {
      left.querySelectorAll("button").forEach(b => b.classList.remove("selected"));
      bl.classList.add("selected");
      sel = bl;
    };
    left.appendChild(bl);
    const br = document.createElement("button");
    br.type = "button";
    br.textContent = rightItems[idx];
    br.onclick = () => {
      if (sel && sel.dataset.r === br.textContent) {
        sel.disabled = br.disabled = true;
        sel.classList.remove("selected");
        sel = null;
        matched++;
        state.xp = (Number(state.xp) || 0) + 20;
        save();
        document.getElementById("matchStatus").textContent = `Pares concluídos: ${matched} / ${PAIRS.length}`;
      }
    };
    right.appendChild(br);
  });
  g.append(left, right);
}
document.getElementById("resetGameBtn").onclick = initGame;

// Timer
let sec = 3600, tid = null;
const fmt = () => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
document.getElementById("startTimerBtn").onclick = () => {
  if (!tid) tid = setInterval(() => {
    if (sec > 0) {
      sec--;
      document.getElementById("timerDisplay").textContent = fmt();
    }
  }, 1000);
};
document.getElementById("pauseTimerBtn").onclick = () => {
  clearInterval(tid);
  tid = null;
};
document.getElementById("resetTimerBtn").onclick = () => {
  clearInterval(tid);
  tid = null;
  sec = 3600;
  document.getElementById("timerDisplay").textContent = fmt();
};

// Export / Import / Reset
document.getElementById("exportBtn").onclick = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "progresso-eliseu.json";
  a.click();
};
document.getElementById("importInput").onchange = e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      if (typeof data.xp === "number" && Array.isArray(data.errors)) {
        state.xp = data.xp;
        state.hits = data.hits || 0;
        state.errors = data.errors;
        state.doneSchedule = Array.isArray(data.doneSchedule) ? data.doneSchedule : [];
        save();
        renderSchedule();
      }
    } catch (_) {}
  };
  reader.readAsText(file);
};
document.getElementById("resetBtn").onclick = () => {
  localStorage.removeItem(KEY);
  location.reload();
};

renderHUD();
renderTrilha();
renderQuiz();
renderErrors();
renderSchedule();
initGame();
updateCountdown();
setInterval(updateCountdown, 60000);

    opts.appendChild(b);
  });
  msBtn.onclick = () => {
    if (locked) return;
    const ok = [...msSet].sort().join(",") === [...item.ans].sort().join(",");
    finishQ(item, ok, null, opts);
  };
}

function finishQ(item, ok, btn, opts) {
  locked = true;
  const fb = document.getElementById("qFeedback"); fb.style.display = "block";
  if (ok) {
    if (btn) btn.classList.add("ok");
    state.xp += 15;
    state.hits = (state.hits || 0) + 1;
    fb.textContent = "Acertou (+15 XP)! " + item.exp;
  } else {
    if (btn) btn.classList.add("err");
    if (!Array.isArray(item.ans)) opts.children[item.ans].classList.add("ok");
    if (!state.errors.includes(item.id)) state.errors.push(item.id);
    fb.textContent = "Registrado em Erros. " + item.exp;
  }
  save();
}

document.getElementById("capFilter").onchange = e => {
  pool = e.target.value === "all" ? [...QUESTIONS] : QUESTIONS.filter(q => String(q.cap) === e.target.value);
  qIdx = 0; renderQuiz();
};
document.getElementById("nextQBtn").onclick = () => { qIdx++; renderQuiz(); };

function renderErrors() {
  const el = document.getElementById("errorsList");
  if (!state.errors.length) { el.innerHTML = '<p class="muted">Nenhum erro registrado.</p>'; return; }
  el.innerHTML = state.errors.map(id => {
    const q = QUESTIONS.find(x => x.id === id);
    return q ? `<div class="tile" style="margin-top:8px;"><strong>${q.id}</strong>: ${q.q}<br/><span class="muted">${q.exp}</span></div>` : "";
  }).join("");
}
document.getElementById("clearErrorsBtn").onclick = () => { state.errors = []; save(); };

function renderSchedule() {
  const el = document.getElementById("scheduleList");
  el.innerHTML = SCHEDULE.map((s, i) => `
    <label class="tile" style="display:flex;gap:8px;margin-top:8px;cursor:pointer;">
      <input type="checkbox" ${state.doneSchedule.includes(i) ? "checked" : ""} onchange="toggleSched(${i}, this.checked)" />
      <span>${s}</span>
    </label>
  `).join("");
}
window.toggleSched = (i, checked) => {
  state.doneSchedule = checked ? [...new Set([...state.doneSchedule, i])] : state.doneSchedule.filter(x => x !== i);
  save();
};

// Jogo
let sel = null, matched = 0;
function initGame() {
  sel = null; matched = 0;
  document.getElementById("matchStatus").textContent = `Pares concluídos: 0 / ${PAIRS.length}`;
  const g = document.getElementById("matchGrid"); g.innerHTML = "";
  const left = document.createElement("div"), right = document.createElement("div");
  left.style.display = right.style.display = "grid"; left.style.gap = right.style.gap = "8px";
  const rightItems = [...PAIRS.map(p => p[1])].sort(() => Math.random() - 0.5);
  PAIRS.forEach(([l, r], idx) => {
    const bl = document.createElement("button"); bl.type = "button"; bl.textContent = l; bl.dataset.r = r;
    bl.onclick = () => {
      left.querySelectorAll("button").forEach(b => b.classList.remove("selected"));
      bl.classList.add("selected");
      sel = bl;
    };
    left.appendChild(bl);
    const br = document.createElement("button"); br.type = "button"; br.textContent = rightItems[idx];
    br.onclick = () => {
      if (sel && sel.dataset.r === br.textContent) {
        sel.disabled = br.disabled = true;
        sel.classList.remove("selected");
        sel = null; matched++; state.xp += 20; save();
        document.getElementById("matchStatus").textContent = `Pares concluídos: ${matched} / ${PAIRS.length}`;
      }
    };
    right.appendChild(br);
  });
  g.append(left, right);
}
document.getElementById("resetGameBtn").onclick = initGame;

// Timer
let sec = 3600, tid = null;
const fmt = () => `${String(Math.floor(sec/60)).padStart(2,"0")}:${String(sec%60).padStart(2,"0")}`;
document.getElementById("startTimerBtn").onclick = () => { if (!tid) tid = setInterval(() => { if (sec > 0) { sec--; document.getElementById("timerDisplay").textContent = fmt(); } }, 1000); };
document.getElementById("pauseTimerBtn").onclick = () => { clearInterval(tid); tid = null; };
document.getElementById("resetTimerBtn").onclick = () => { clearInterval(tid); tid = null; sec = 3600; document.getElementById("timerDisplay").textContent = fmt(); };

// Export / Import / Reset
document.getElementById("exportBtn").onclick = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "progresso-eliseu.json"; a.click();
};
document.getElementById("importInput").onchange = e => {
  const file = e.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      if (typeof data.xp === "number" && Array.isArray(data.errors)) {
        state.xp = data.xp;
        state.hits = data.hits || 0;
        state.errors = data.errors;
        state.doneSchedule = Array.isArray(data.doneSchedule) ? data.doneSchedule : [];
        save();
        renderSchedule();
      }
    } catch (_) {}
  };
  reader.readAsText(file);
};
document.getElementById("resetBtn").onclick = () => { localStorage.removeItem(KEY); location.reload(); };

renderHUD(); renderTrilha(); renderQuiz(); renderErrors(); renderSchedule(); initGame(); updateCountdown();
setInterval(updateCountdown, 60000);
