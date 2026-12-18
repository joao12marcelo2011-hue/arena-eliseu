(() => {
  const KEY = "arena_eliseu_site_v2";
  const SCHEMA_VER = 7;
  const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

  const isPlainObj = v => Boolean(v) && typeof v === "object" && !Array.isArray(v);
  const posInt = v => {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  };

  function normalizeExamRecord(raw) {
    if (!isPlainObj(raw)) return null;
    const hits = Number(raw.hits ?? raw.acertos);
    const total = Number(raw.total ?? raw.totalQuestoes ?? raw.size ?? raw.questionsCount);
    const sec = Number(raw.sec ?? raw.durationSec ?? raw.tempo ?? 0);
    if (!Number.isFinite(hits) || !Number.isFinite(total) || total <= 0) return null;

    const safeHits = Math.min(Math.floor(Math.max(0, hits)), Math.floor(total));
    const safeTotal = Math.floor(total);
    const safeSec = Number.isFinite(sec) && sec >= 0 ? Math.floor(sec) : 0;
    const grade = Number(((safeHits / safeTotal) * 10).toFixed(1));
    const rawDate = String(raw.date ?? raw.data ?? "");
    const date = rawDate.match(/^(\d{4}-\d{2}-\d{2})/)?.[1] || rawDate.slice(0, 10);

    return {
      date,
      hits: safeHits,
      total: safeTotal,
      sec: safeSec,
      grade
    };
  }

  function isValidBackupPayload(raw) {
    if (!isPlainObj(raw)) return false;
    const knownKeys = ["xp", "hits", "attempts", "srs", "errors", "chapterStats", "examHistory", "schema"];
    return knownKeys.some(k => Object.prototype.hasOwnProperty.call(raw, k));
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
      chronoWins: 0,
      bestGameSec: null,
      bestRoundSec: {},
      dailyStreak: 0,
      lastStudyDay: "",
      todayAnswered: 0,
      dailyGoal: 10,
      soundOn: true,
      vibrateOn: true,
      shuffleOpts: true,
      theme: "dark",
      readingFont: "sans",
      fontScale: 1,
      errors: [],
      errorNotes: {},
      chapterStats: {},
      srs: {},
      srsRewardDay: {}, // Novo: idempotência diária de XP por flashcard
      readChapters: [],
      rewardedChapters: [],
      doneSchedule: [],
      gameRewardDay: {},
      examHistory: [],
      activeExam: null,
      freeTimer: { totalSec: 3600, remainingSec: 3600, endTime: null, running: false }
    };
  }

  function sanitizeState(raw, validQIds, validCaps, scheduleLen, validCardIds = null) {
    const base = defaultState();
    const r = isPlainObj(raw) ? raw : {};
    const { todayKey } = window.ArenaUtils;

    const chStats = {};
    if (isPlainObj(r.chapterStats)) {
      Object.entries(r.chapterStats).forEach(([k, v]) => {
        const cap = Number(k);
        if (validCaps.has(cap) && isPlainObj(v)) {
          const attempts = posInt(v.attempts);
          const hits = Math.min(attempts, posInt(v.hits));
          chStats[cap] = { hits, attempts };
        }
      });
    }

    const errNotes = {};
    if (isPlainObj(r.errorNotes)) {
      Object.entries(r.errorNotes).forEach(([k, v]) => {
        if (validQIds.has(k) && typeof v === "string" && v.trim()) {
          errNotes[k] = v.slice(0, 400);
        }
      });
    }

    const srs = {};
    if (isPlainObj(r.srs)) {
      Object.entries(r.srs).forEach(([k, v]) => {
        const idOk = !validCardIds || validCardIds.has(k) || validQIds.has(k);
        if (idOk && isPlainObj(v)) {
          const nextDue = Number(v.nextDue);
          srs[k] = {
            box: Math.min(4, Math.max(1, Math.floor(Number(v.box) || 1))),
            nextDue: Number.isFinite(nextDue) && nextDue > 0 ? nextDue : 0
          };
        }
      });
    }

    const srsRewardDay = {};
    if (isPlainObj(r.srsRewardDay)) {
      Object.entries(r.srsRewardDay).forEach(([k, v]) => {
        if (typeof v === "string" && DAY_RE.test(v)) srsRewardDay[k] = v;
      });
    }

    const gameRewardDay = {};
    if (isPlainObj(r.gameRewardDay)) {
      Object.entries(r.gameRewardDay).forEach(([k, v]) => {
        if (typeof v === "string" && DAY_RE.test(v)) gameRewardDay[k] = v;
      });
    }

    const bestRoundSec = {};
    if (isPlainObj(r.bestRoundSec)) {
      Object.entries(r.bestRoundSec).forEach(([k, v]) => {
        const n = posInt(v);
        if (n > 0) bestRoundSec[k] = n;
      });
    }

    const rawTimer = isPlainObj(r.freeTimer) ? r.freeTimer : {};
    const totalSec = Math.max(60, posInt(rawTimer.totalSec) || 3600);
    const parsedRem = Number(rawTimer.remainingSec);
    const remainingSec = Number.isFinite(parsedRem)
      ? Math.min(totalSec, Math.max(0, Math.floor(parsedRem)))
      : totalSec;
    const endTime = typeof rawTimer.endTime === "number" && Number.isFinite(rawTimer.endTime)
      ? rawTimer.endTime
      : null;

    let activeExam = null;
    if (isPlainObj(r.activeExam) && Array.isArray(r.activeExam.qIds)) {
      const qIds = [...new Set(r.activeExam.qIds.filter(id => validQIds.has(id)))];
      if (qIds.length) {
        activeExam = {
          ...r.activeExam,
          qIds,
          answers: isPlainObj(r.activeExam.answers) ? r.activeExam.answers : {},
          flags: Array.isArray(r.activeExam.flags) ? r.activeExam.flags : [],
          idx: Math.min(qIds.length - 1, posInt(r.activeExam.idx)),
          endTime: typeof r.activeExam.endTime === "number" && Number.isFinite(r.activeExam.endTime)
            ? r.activeExam.endTime
            : Date.now() + qIds.length * 90 * 1000
        };
      }
    }

    const attempts = posInt(r.attempts);
    const hits = Math.min(attempts, posInt(r.hits));
    const streak = posInt(r.streak);
    const bestStreak = Math.max(streak, posInt(r.bestStreak));
    const validScales = [0.92, 1, 1.08, 1.16];
    const fScale = validScales.includes(Number(r.fontScale)) ? Number(r.fontScale) : 1;

    const s = {
      schema: SCHEMA_VER,
      xp: posInt(r.xp),
      hits,
      attempts,
      streak,
      bestStreak,
      gameWins: posInt(r.gameWins),
      chronoWins: posInt(r.chronoWins),
      bestGameSec: typeof r.bestGameSec === "number" && r.bestGameSec > 0 && Number.isFinite(r.bestGameSec)
        ? Math.floor(r.bestGameSec)
        : null,
      bestRoundSec,
      dailyStreak: posInt(r.dailyStreak),
      lastStudyDay: typeof r.lastStudyDay === "string" && DAY_RE.test(r.lastStudyDay) ? r.lastStudyDay : "",
      todayAnswered: posInt(r.todayAnswered),
      dailyGoal: [5, 10, 15, 20].includes(Number(r.dailyGoal)) ? Number(r.dailyGoal) : 10,
      soundOn: r.soundOn !== false,
      vibrateOn: r.vibrateOn !== false,
      shuffleOpts: r.shuffleOpts !== false,
      theme: r.theme === "light" ? "light" : "dark",
      readingFont: r.readingFont === "serif" ? "serif" : "sans",
      fontScale: fScale,
      errors: Array.isArray(r.errors) ? [...new Set(r.errors.filter(id => validQIds.has(id)))] : base.errors,
      errorNotes: errNotes,
      chapterStats: chStats,
      srs,
      srsRewardDay,
      readChapters: Array.isArray(r.readChapters) ? [...new Set(r.readChapters.map(Number).filter(c => validCaps.has(c)))] : base.readChapters,
      rewardedChapters: Array.isArray(r.rewardedChapters) ? [...new Set(r.rewardedChapters.map(Number).filter(c => validCaps.has(c)))] : base.rewardedChapters,
      doneSchedule: Array.isArray(r.doneSchedule) ? [...new Set(r.doneSchedule.map(Number).filter(i => i >= 0 && i < scheduleLen))] : base.doneSchedule,
      gameRewardDay,
      examHistory: Array.isArray(r.examHistory)
        ? r.examHistory.map(normalizeExamRecord).filter(Boolean).slice(0, 15)
        : [],
      activeExam,
      freeTimer: {
        totalSec,
        remainingSec,
        endTime,
        running: Boolean(rawTimer.running && endTime)
      }
    };

    const today = todayKey();
    if (s.lastStudyDay && s.lastStudyDay !== today && s.lastStudyDay !== todayKey(-1)) {
      s.dailyStreak = 0;
    }
    if (s.lastStudyDay !== today) {
      s.todayAnswered = 0;
    }
    return s;
  }

  function load(validQIds, validCaps, scheduleLen, validCardIds = null) {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      return sanitizeState(JSON.parse(raw), validQIds, validCaps, scheduleLen, validCardIds);
    } catch (_) {
      return defaultState();
    }
  }

  function persist(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (_) {
      return false;
    }
  }

  function clear() {
    try { localStorage.removeItem(KEY); } catch (_) {}
  }

  function byteSize() {
    try {
      return new Blob([localStorage.getItem(KEY) || ""]).size;
    } catch (_) {
      return 0;
    }
  }

  window.ArenaStorage = {
    KEY,
    SCHEMA_VER,
    defaultState,
    sanitizeState,
    normalizeExamRecord,
    isValidBackupPayload,
    load,
    persist,
    clear,
    byteSize
  };
})();
