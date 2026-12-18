(() => {
  "use strict";

  const KEY = "arena_eliseu_site_v2"; // Mantém compatibilidade com v6.x e v7.x
  const SCHEMA_VER = 8;

  function toFiniteInt(v, fallback = 0, min = 0) {
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.floor(n));
  }

  function toFiniteFloat(v, fallback = 0, min = 0, max = 10) {
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function sanitizeExamEntry(entry) {
    if (!entry || typeof entry !== "object") return null;
    const rawTotal = entry.total ?? entry.count ?? entry.size ?? entry.qCount;
    const rawHits = entry.hits ?? entry.correct ?? entry.acertos;
    const total = toFiniteInt(rawTotal, 0, 0);
    if (total <= 0) return null; // Descarta registros corrompidos de versões antigas

    const hits = Math.min(total, toFiniteInt(rawHits, 0, 0));
    const rawGrade = entry.grade ?? entry.nota ?? entry.score;
    const calcGrade = Number(((hits / total) * 10).toFixed(1));
    const grade = Number.isFinite(Number(rawGrade))
      ? Number(toFiniteFloat(rawGrade, calcGrade, 0, 10).toFixed(1))
      : calcGrade;

    const rawSec = entry.sec ?? entry.elapsed ?? entry.timeSec ?? 0;
    const sec = toFiniteInt(rawSec, 0, 0);
    const date = typeof entry.date === "string" && /^\d{4}-\d{2}-\d{2}/.test(entry.date)
      ? entry.date.slice(0, 10)
      : window.ArenaUtils.todayKey();

    return { date, hits, total, grade, sec };
  }

  function defaultState() {
    return {
      schema: SCHEMA_VER,
      updatedAt: 0,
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
      readChapters: [],
      rewardedChapters: [],
      doneSchedule: [],
      gameRewardDay: {},
      examHistory: [],
      activeExam: null,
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
          const attempts = toFiniteInt(v.attempts, 0, 0);
          const hits = Math.min(attempts || toFiniteInt(v.hits, 0, 0), toFiniteInt(v.hits, 0, 0));
          chStats[cap] = { hits, attempts };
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
            box: Math.min(4, toFiniteInt(v.box, 1, 1)),
            nextDue: toFiniteInt(v.nextDue, 0, 0)
          };
        }
      });
    }

    const bestRoundSec = {};
    if (r.bestRoundSec && typeof r.bestRoundSec === "object") {
      Object.entries(r.bestRoundSec).forEach(([k, v]) => {
        const n = toFiniteInt(v, 0, 0);
        if (n > 0) bestRoundSec[k] = n;
      });
    }

    // Mantém apenas os últimos 14 dias de gameRewardDay (evita crescimento infinito)
    const gameRewardDay = {};
    const cutoff = todayKey(-14);
    if (r.gameRewardDay && typeof r.gameRewardDay === "object") {
      Object.entries(r.gameRewardDay).forEach(([k, v]) => {
        const dayPart = k.slice(0, 10);
        if (v && dayPart >= cutoff) gameRewardDay[k] = true;
      });
    }

    const examHistory = Array.isArray(r.examHistory)
      ? r.examHistory.map(sanitizeExamEntry).filter(Boolean).slice(0, 20)
      : [];

    const rawFt = r.freeTimer && typeof r.freeTimer === "object" ? r.freeTimer : {};
    const ftTotal = toFiniteInt(rawFt.totalSec, 3600, 60);
    const ftRemRaw = Number(rawFt.remainingSec);
    const ftRem = Number.isFinite(ftRemRaw) ? Math.min(ftTotal, Math.max(0, Math.floor(ftRemRaw))) : ftTotal;
    const ftEnd = Number.isFinite(Number(rawFt.endTime)) && Number(rawFt.endTime) > 0 ? Number(rawFt.endTime) : null;

    const validScales = [0.92, 1, 1.08, 1.16];
    const fScale = validScales.includes(Number(r.fontScale)) ? Number(r.fontScale) : 1;

    const bestGameRaw = Number(r.bestGameSec);
    const s = {
      schema: SCHEMA_VER,
      updatedAt: toFiniteInt(r.updatedAt, Date.now(), 0),
      xp: toFiniteInt(r.xp, 0, 0),
      hits: toFiniteInt(r.hits, 0, 0),
      attempts: toFiniteInt(r.attempts, 0, 0),
      streak: toFiniteInt(r.streak, 0, 0),
      bestStreak: toFiniteInt(r.bestStreak, 0, 0),
      gameWins: toFiniteInt(r.gameWins, 0, 0),
      chronoWins: toFiniteInt(r.chronoWins, 0, 0),
      bestGameSec: Number.isFinite(bestGameRaw) && bestGameRaw > 0 ? Math.floor(bestGameRaw) : null,
      bestRoundSec,
      dailyStreak: toFiniteInt(r.dailyStreak, 0, 0),
      lastStudyDay: typeof r.lastStudyDay === "string" ? r.lastStudyDay : "",
      todayAnswered: toFiniteInt(r.todayAnswered, 0, 0),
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
      readChapters: Array.isArray(r.readChapters)
        ? [...new Set(r.readChapters.map(Number).filter(c => validCaps.has(c)))]
        : base.readChapters,
      rewardedChapters: Array.isArray(r.rewardedChapters)
        ? [...new Set(r.rewardedChapters.map(Number).filter(c => validCaps.has(c)))]
        : base.rewardedChapters,
      doneSchedule: Array.isArray(r.doneSchedule)
        ? [...new Set(r.doneSchedule.map(Number).filter(i => i >= 0 && i < scheduleLen))]
        : base.doneSchedule,
      gameRewardDay,
      examHistory,
      activeExam: r.activeExam && Array.isArray(r.activeExam.qIds) ? r.activeExam : null,
      freeTimer: {
        totalSec: ftTotal,
        remainingSec: ftRem,
        endTime: ftEnd,
        running: Boolean(rawFt.running && ftEnd)
      }
    };

    if (s.hits > s.attempts) s.attempts = s.hits;

    if (s.activeExam) {
      s.activeExam.qIds = s.activeExam.qIds.filter(id => validQIds.has(id));
      if (!s.activeExam.qIds.length || !Number.isFinite(Number(s.activeExam.endAt))) {
        s.activeExam = null;
      } else {
        s.activeExam.idx = Math.min(s.activeExam.qIds.length - 1, toFiniteInt(s.activeExam.idx, 0, 0));
      }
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

  // Merge inteligente entre dispositivo e nuvem sem perder XP/estudo
  function mergeStates(localRaw, cloudRaw, validQIds, validCaps, scheduleLen) {
    const a = sanitizeState(localRaw, validQIds, validCaps, scheduleLen);
    const b = sanitizeState(cloudRaw, validQIds, validCaps, scheduleLen);
    const newer = (b.updatedAt || 0) >= (a.updatedAt || 0) ? b : a;
    const older = newer === b ? a : b;

    const chStats = {};
    const caps = new Set([...Object.keys(a.chapterStats), ...Object.keys(b.chapterStats)]);
    caps.forEach(cap => {
      const sa = a.chapterStats[cap] || { hits: 0, attempts: 0 };
      const sb = b.chapterStats[cap] || { hits: 0, attempts: 0 };
      chStats[cap] = {
        hits: Math.max(sa.hits, sb.hits),
        attempts: Math.max(sa.attempts, sb.attempts)
      };
    });

    const srs = { ...older.srs };
    Object.entries(newer.srs).forEach(([k, v]) => {
      if (!srs[k] || v.nextDue >= srs[k].nextDue) srs[k] = v;
    });

    const bestRoundSec = {};
    const rKeys = new Set([...Object.keys(a.bestRoundSec), ...Object.keys(b.bestRoundSec)]);
    rKeys.forEach(k => {
      const vals = [a.bestRoundSec[k], b.bestRoundSec[k]].filter(x => Number(x) > 0);
      if (vals.length) bestRoundSec[k] = Math.min(...vals);
    });

    const seenExam = new Set();
    const examHistory = [...a.examHistory, ...b.examHistory]
      .sort((x, y) => (y.date || "").localeCompare(x.date || ""))
      .filter(h => {
        const sig = `${h.date}|${h.hits}|${h.total}|${h.sec}`;
        if (seenExam.has(sig)) return false;
        seenExam.add(sig);
        return true;
      })
      .slice(0, 20);

    const bestGameVals = [a.bestGameSec, b.bestGameSec].filter(x => Number.isFinite(x) && x > 0);

    return sanitizeState({
      ...newer,
      updatedAt: Math.max(a.updatedAt || 0, b.updatedAt || 0, Date.now()),
      xp: Math.max(a.xp, b.xp),
      hits: Math.max(a.hits, b.hits),
      attempts: Math.max(a.attempts, b.attempts),
      streak: newer.streak,
      bestStreak: Math.max(a.bestStreak, b.bestStreak),
      gameWins: Math.max(a.gameWins, b.gameWins),
      chronoWins: Math.max(a.chronoWins, b.chronoWins),
      bestGameSec: bestGameVals.length ? Math.min(...bestGameVals) : null,
      bestRoundSec,
      dailyStreak: Math.max(a.dailyStreak, b.dailyStreak),
      todayAnswered: a.lastStudyDay === b.lastStudyDay
        ? Math.max(a.todayAnswered, b.todayAnswered)
        : newer.todayAnswered,
      errors: [...new Set([...newer.errors])],
      errorNotes: { ...older.errorNotes, ...newer.errorNotes },
      chapterStats: chStats,
      srs,
      readChapters: [...new Set([...a.readChapters, ...b.readChapters])],
      rewardedChapters: [...new Set([...a.rewardedChapters, ...b.rewardedChapters])],
      doneSchedule: [...new Set([...a.doneSchedule, ...b.doneSchedule])],
      gameRewardDay: { ...a.gameRewardDay, ...b.gameRewardDay },
      examHistory,
      activeExam: newer.activeExam || older.activeExam
    }, validQIds, validCaps, scheduleLen);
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
      state.updatedAt = Date.now();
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
    mergeStates,
    load,
    persist,
    clear,
    byteSize
  };
})();
