(() => {
  const KEY = "arena_eliseu_site_v2"; // Mantém compatibilidade total com v6.x
  const SCHEMA_VER = 7;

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
      // Preferências editoriais (v7)
      theme: "dark",       // "dark" | "light" (pergaminho)
      readingFont: "sans", // "sans" | "serif"
      fontScale: 1,        // 0.92 | 1 | 1.08 | 1.16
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
      chronoWins: 0,
      freeTimer: { totalSec: 3600, remainingSec: 3600, endTime: null, running: false }
    };
  }

  function sanitizeState(raw, validQIds, validCaps, scheduleLen) {
    const base = defaultState();
    const r = raw && typeof raw === "object" ? raw : {};
    const { todayKey } = window.ArenaUtils;

    const chStats = {};
    if (r.chapterStats && typeof r.chapterStats === "object") {
      Object.entries(r.chapterStats).forEach(([k, v]) => {
        const cap = Number(k);
        if (validCaps.has(cap) && v && typeof v === "object") {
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
        if (validQIds.has(k) && typeof v === "string" && v.trim()) {
          errNotes[k] = v.slice(0, 400);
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

    const validScales = [0.92, 1, 1.08, 1.16];
    const fScale = validScales.includes(Number(r.fontScale)) ? Number(r.fontScale) : 1;

    const s = {
      schema: SCHEMA_VER,
      xp: Math.max(0, Math.floor(Number(r.xp) || 0)),
      hits: Math.max(0, Math.floor(Number(r.hits) || 0)),
      attempts: Math.max(0, Math.floor(Number(r.attempts) || 0)),
      streak: Math.max(0, Math.floor(Number(r.streak) || 0)),
      bestStreak: Math.max(0, Math.floor(Number(r.bestStreak) || 0)),
      gameWins: Math.max(0, Math.floor(Number(r.gameWins) || 0)),
      chronoWins: Math.max(0, Math.floor(Number(r.chronoWins) || 0)),
      bestGameSec: typeof r.bestGameSec === "number" && r.bestGameSec > 0 ? Math.floor(r.bestGameSec) : null,
      bestRoundSec,
      dailyStreak: Math.max(0, Math.floor(Number(r.dailyStreak) || 0)),
      lastStudyDay: typeof r.lastStudyDay === "string" ? r.lastStudyDay : "",
      todayAnswered: Math.max(0, Math.floor(Number(r.todayAnswered) || 0)),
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
      readChapters: Array.isArray(r.readChapters) ? [...new Set(r.readChapters.map(Number).filter(c => validCaps.has(c)))] : base.readChapters,
      rewardedChapters: Array.isArray(r.rewardedChapters) ? [...new Set(r.rewardedChapters.map(Number).filter(c => validCaps.has(c)))] : base.rewardedChapters,
      doneSchedule: Array.isArray(r.doneSchedule) ? [...new Set(r.doneSchedule.map(Number).filter(i => i >= 0 && i < scheduleLen))] : base.doneSchedule,
      gameRewardDay: r.gameRewardDay && typeof r.gameRewardDay === "object" ? r.gameRewardDay : {},
      examHistory: Array.isArray(r.examHistory) ? r.examHistory.slice(0, 15) : [],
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
      s.activeExam.qIds = s.activeExam.qIds.filter(id => validQIds.has(id));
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

  function load(validQIds, validCaps, scheduleLen) {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      return sanitizeState(JSON.parse(raw), validQIds, validCaps, scheduleLen);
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
    localStorage.removeItem(KEY);
  }

  function byteSize() {
    return new Blob([localStorage.getItem(KEY) || ""]).size;
  }

  window.ArenaStorage = {
    KEY,
    SCHEMA_VER,
    defaultState,
    sanitizeState,
    load,
    persist,
    clear,
    byteSize
  };
})();
