/**
 * Arena Eliseu — Camada central de configuração, índices e ponte de dados (v8.0)
 * Posição de carga: após ./js/dados-eliseu.js e ./js/questoes.js, antes de ./js/storage.js e ./js/app.js
 * Compatível com CSP estrita (script-src 'self'), sem bundler e 100% offline-ready.
 */
(function (global) {
  'use strict';

  const CONFIG = Object.freeze({
    app: Object.freeze({
      name: 'Arena Eliseu',
      subtitle: 'Atlas Bíblico • 2 Reis 2–9',
      version: '8.0',
      edition: 'Editorial',
      schemaVersion: 7,
      compatSchemas: Object.freeze([6, 7, 8]),
      language: 'pt-BR',
      url: 'https://joao12marcelo2011-hue.github.io/arena-eliseu/',
    }),

    exam: Object.freeze({
      title: 'Vestibular Bíblico 2027',
      org: 'IEADPE Área 19',
      scope: '2 Reis 2–9',
      dateISO: '2027-01-23T14:00:00-03:00',
      dateLabel: '23/01/2027 às 14h',
      toleranceMinutes: 20,
      durationMinutes: 60,
      location: 'Rio Doce Cohab • IEADPE Área 19',
      material: 'Caneta esferográfica preta ou azul',
      minutesPerQuestion: 1.5,
    }),

    gamification: Object.freeze({
      baseLevelXp: 150,
      xpRewards: Object.freeze({
        quizHit: 15,
        shortHit: 20,
        cardGood: 5,
        chapterRead: 25,
        pairRoundComplete: 30,
        chronoRoundComplete: 30,
        examFinished: 50,
      }),
      ranks: Object.freeze([
        Object.freeze({ minLevel: 1, title: 'Iniciante' }),
        Object.freeze({ minLevel: 2, title: 'Ouvinte Atento' }),
        Object.freeze({ minLevel: 3, title: 'Discípulo' }),
        Object.freeze({ minLevel: 5, title: 'Filho dos Profetas' }),
        Object.freeze({ minLevel: 7, title: 'Mensageiro de Israel' }),
        Object.freeze({ minLevel: 9, title: 'Atalaia de Dotã' }),
        Object.freeze({ minLevel: 12, title: 'Guardião do Manto' }),
        Object.freeze({ minLevel: 15, title: 'Mestre de 2 Reis' }),
      ]),
    }),

    srs: Object.freeze({
      /** Intervalos (em dias) das caixas Leitner: índice 0 = revisão imediata */
      leitnerIntervalsDays: Object.freeze([0, 1, 3, 7, 14, 30]),
    }),

    ui: Object.freeze({
      dailyGoalOptions: Object.freeze([5, 10, 15, 20]),
      examSizes: Object.freeze([
        Object.freeze({ size: 10, minutes: 15 }),
        Object.freeze({ size: 20, minutes: 30 }),
        Object.freeze({ size: 30, minutes: 45 }),
      ]),
      timerPresetsSeconds: Object.freeze([1800, 2700, 3600, 5400]),
      defaultPrefs: Object.freeze({
        dailyGoal: 10,
        theme: 'dark',
        font: 'sans',
        fontScale: 1,
        sound: true,
        vibrate: true,
        shuffleOpts: true,
      }),
    }),
  });

  /** Índice estrutural dos 8 capítulos no escopo do Vestibular (2 Reis 2–9) */
  const CHAPTERS_INDEX = Object.freeze([
    { id: 2, ref: '2 Rs 2', short: 'Cap. 2', title: 'O manto e a porção dobrada', focus: 'Rota Gilgal → Betel → Jericó → Jordão, águas curadas com sal e Betel.' },
    { id: 3, ref: '2 Rs 3', short: 'Cap. 3', title: 'Guerra contra Moabe', focus: 'Aliança de Israel, Judá e Edom; tangedor e valas cheias de água.' },
    { id: 4, ref: '2 Rs 4', short: 'Cap. 4', title: 'Azeite, Sunamita, panela e pães', focus: 'Quatro sinais de provisão e restauração da vida.' },
    { id: 5, ref: '2 Rs 5', short: 'Cap. 5', title: 'Naamã e Geazi', focus: 'Cura da lepra após 7 mergulhos no Jordão e o juízo sobre a ganância.' },
    { id: 6, ref: '2 Rs 6', short: 'Cap. 6', title: 'Machado, Dotã e cerco', focus: 'Ferro flutuante, carros de fogo invisíveis e início do cerco a Samaria.' },
    { id: 7, ref: '2 Rs 7', short: 'Cap. 7', title: 'Fartura e os quatro leprosos', focus: 'Profecia dos preços na porta de Samaria e arraial arameu abandonado.' },
    { id: 8, ref: '2 Rs 8', short: 'Cap. 8', title: 'Restituição e Hazael', focus: 'Sete anos de fome, bens da sunamita e transição em Damasco e Judá.' },
    { id: 9, ref: '2 Rs 9', short: 'Cap. 9', title: 'Unção de Jeú', focus: 'Juízo sobre Jorão, Acazias e Jezabel no campo de Nabote.' },
  ]);

  /** Consulta rápida de rotas e números recorrentes em provas */
  const ROUTES = Object.freeze({
    eliasEliseuFinal: Object.freeze({
      ref: '2 Rs 2:1–14',
      label: 'Rota final de Elias e Eliseu',
      stops: Object.freeze(['Gilgal', 'Betel', 'Jericó', 'Rio Jordão']),
    }),
  });

  const KEY_NUMBERS = Object.freeze([
    { value: '8', label: 'Capítulos na prova', ref: '2 Rs 2–9' },
    { value: '50', label: 'Filhos dos profetas ao longe', ref: '2 Rs 2:7' },
    { value: '3 dias', label: 'Busca pelo corpo de Elias', ref: '2 Rs 2:17' },
    { value: '42', label: 'Rapazes julgados em Betel', ref: '2 Rs 2:24' },
    { value: '20', label: 'Pães de cevada (100 homens)', ref: '2 Rs 4:42–43' },
    { value: '7×', label: 'Mergulhos de Naamã no Jordão', ref: '2 Rs 5:14' },
    { value: '2 / 2', label: 'Talentos de prata / mudas de roupa', ref: '2 Rs 5:22–23' },
    { value: '4', label: 'Leprosos à porta de Samaria', ref: '2 Rs 7:3' },
    { value: '7 anos', label: 'Fome anunciada à sunamita', ref: '2 Rs 8:1' },
  ]);

  /** Cronograma de 6 etapas (18/12/2026 até 23/01/2027) */
  const SCHEDULE = Object.freeze([
    { id: 's1', window: '18/12 – 23/12', title: 'Base: 2 Reis 2–3', desc: 'Leia os capítulos 2 e 3, revise a rota Gilgal–Jordão e o episódio de Moabe.' },
    { id: 's2', window: '24/12 – 29/12', title: 'Milagres: 2 Reis 4–5', desc: 'Estude a Sunamita, os sinais de provisão, a cura de Naamã e a queda de Geazi.' },
    { id: 's3', window: '30/12 – 04/01', title: 'Guerra e livramento: 2 Reis 6–7', desc: 'Domine Dotã, o cerco de Samaria, as medidas antigas (seá/siclo) e os 4 leprosos.' },
    { id: 's4', window: '05/01 – 10/01', title: 'Transição política: 2 Reis 8–9', desc: 'Revise restituição à sunamita, Hazael, Jeú e o fim de Jorão, Acazias e Jezabel.' },
    { id: 's5', window: '11/01 – 17/01', title: 'Consolidação ativa', desc: 'Zere flashcards SRS atrasados, revise o glossário hebraico e limpe o Caderno de Erros.' },
    { id: 's6', window: '18/01 – 23/01', title: 'Reta final e Dia D', desc: 'Faça simulados de 60 min (caneta preta ou azul) e chegue antes das 14h em Rio Doce Cohab.' },
  ]);

  /** Catálogo base de medalhas / conquistas */
  const MEDALS = Object.freeze([
    { id: 'first_read', icon: '📘', title: 'Primeiro Passo', desc: 'Concluir a leitura de 1 capítulo no Atlas.' },
    { id: 'all_read', icon: '🗺️', title: 'Cartógrafo de 2 Reis', desc: 'Concluir os 8 capítulos (2 Rs 2–9).' },
    { id: 'quiz_10', icon: '🎯', title: 'Olho Vivo', desc: 'Acertar 10 questões no Quiz ou Resposta Curta.' },
    { id: 'streak_5', icon: '🔥', title: 'Em Sequência', desc: 'Acertar 5 questões seguidas sem errar.' },
    { id: 'cards_20', icon: '🃏', title: 'Mente Espaçada', desc: 'Avaliar 20 revisões nos Flashcards SRS.' },
    { id: 'pairs_win', icon: '🧩', title: 'Ligação Perfeita', desc: 'Finalizar uma rodada de Fato × Capítulo.' },
    { id: 'chrono_win', icon: '⏳', title: 'Linha Firme', desc: 'Acertar uma sequência em Ordem Cronológica.' },
    { id: 'exam_first', icon: '📝', title: 'Prova de Fogo', desc: 'Concluir o primeiro simulado cronometrado.' },
    { id: 'exam_8', icon: '🏆', title: 'Prontidão Ouro', desc: 'Tirar nota 8,0 ou mais em um simulado.' },
  ]);

  /** Registro interno de módulos plugáveis (para dados-eliseu.js e questoes.js) */
  const _modules = Object.create(null);

  /** Utilitários de texto para busca e resposta curta */
  function normalizeText(value) {
    return String(value == null ? '' : value)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function levenshtein(a, b) {
    const s = normalizeText(a);
    const t = normalizeText(b);
    if (s === t) return 0;
    if (!s.length) return t.length;
    if (!t.length) return s.length;

    const prev = new Array(t.length + 1);
    const curr = new Array(t.length + 1);
    for (let j = 0; j <= t.length; j += 1) prev[j] = j;

    for (let i = 1; i <= s.length; i += 1) {
      curr[0] = i;
      for (let j = 1; j <= t.length; j += 1) {
        const cost = s[i - 1] === t[j - 1] ? 0 : 1;
        curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
      }
      for (let j = 0; j <= t.length; j += 1) prev[j] = curr[j];
    }
    return prev[t.length];
  }

  function matchesShortAnswer(input, accepted, maxDistance) {
    const normIn = normalizeText(input);
    if (!normIn) return false;
    const list = Array.isArray(accepted) ? accepted : [accepted];
    return list.some((candidate) => {
      const normCand = normalizeText(candidate);
      if (!normCand) return false;
      if (normIn === normCand) return true;
      const limit = typeof maxDistance === 'number'
        ? maxDistance
        : (normCand.length <= 4 ? 0 : normCand.length <= 8 ? 1 : 2);
      return levenshtein(normIn, normCand) <= limit;
    });
  }

  function getExamCountdown(now) {
    const refNow = now instanceof Date ? now : new Date();
    const target = new Date(CONFIG.exam.dateISO);
    const diffMs = target.getTime() - refNow.getTime();
    const expired = diffMs <= 0;
    const absMs = Math.abs(diffMs);
    const days = Math.floor(absMs / 86400000);
    const hours = Math.floor((absMs % 86400000) / 3600000);
    const label = expired
      ? 'Dia D chegou!'
      : days === 0
        ? `Hoje • faltam ${hours}h`
        : days === 1
          ? `Amanhã • ${CONFIG.exam.dateLabel}`
          : `Faltam ${days} dias • 23/01/2027`;
    return { target, diffMs, expired, days, hours, label };
  }

  function getLevelInfo(xp) {
    const safeXp = Math.max(0, Math.floor(Number(xp) || 0));
    const step = CONFIG.gamification.baseLevelXp;
    const level = Math.floor(safeXp / step) + 1;
    const xpInLevel = safeXp % step;
    const remainingXp = step - xpInLevel;
    const progressPct = Math.round((xpInLevel / step) * 100);
    let rank = CONFIG.gamification.ranks[0].title;
    for (let i = 0; i < CONFIG.gamification.ranks.length; i += 1) {
      const tier = CONFIG.gamification.ranks[i];
      if (level >= tier.minLevel) rank = tier.title;
    }
    return { xp: safeXp, level, rank, xpInLevel, remainingXp, progressPct, nextLevel: level + 1 };
  }

  function pickFirstGlobal(names) {
    for (let i = 0; i < names.length; i += 1) {
      const key = names[i];
      if (key in global && global[key] != null) {
        return { name: key, value: global[key] };
      }
    }
    return { name: null, value: null };
  }

  function registerModule(name, payload) {
    if (!name || typeof name !== 'string') return false;
    _modules[name] = payload;
    return true;
  }

  /** Detecta automaticamente os dados já carregados por dados-eliseu.js e questoes.js */
  function resolveSources() {
    const editorialHit = _modules.editorial
      ? { name: 'registry:editorial', value: _modules.editorial }
      : pickFirstGlobal(['DADOS_ELISEU', 'ELISEU_DATA', 'ATLAS_DATA', 'EDITORIAL_DATA', 'CHAPTERS']);

    const questionsHit = _modules.questions
      ? { name: 'registry:questions', value: _modules.questions }
      : pickFirstGlobal(['QUESTOES', 'QUESTIONS', 'QUESTION_BANK', 'QUIZ_DATA', 'BANCO_QUESTOES']);

    return {
      editorial: editorialHit,
      questions: questionsHit,
      hasStorage: Boolean(global.localStorage),
      hasCloudConfig: Boolean(global.CLOUD_CONFIG || global.SUPABASE_CONFIG || global.ARENA_CLOUD_CONFIG),
      hasAuth: Boolean(global.AuthDB || global.ARENA_AUTH),
    };
  }

  function getUnifiedData() {
    const sources = resolveSources();
    return {
      config: CONFIG,
      chaptersIndex: CHAPTERS_INDEX,
      routes: ROUTES,
      keyNumbers: KEY_NUMBERS,
      schedule: SCHEDULE,
      medals: MEDALS,
      editorial: sources.editorial.value,
      questions: sources.questions.value,
      modules: Object.assign({}, _modules),
    };
  }

  function getDiagnostics() {
    const sources = resolveSources();
    return {
      version: CONFIG.app.version,
      schemaVersion: CONFIG.app.schemaVersion,
      editorialLoaded: Boolean(sources.editorial.value),
      editorialSource: sources.editorial.name,
      questionsLoaded: Boolean(sources.questions.value),
      questionsSource: sources.questions.name,
      registeredModules: Object.keys(_modules),
      hasCloudConfig: sources.hasCloudConfig,
      hasAuth: sources.hasAuth,
      countdown: getExamCountdown(),
    };
  }

  /** Busca básica sem acentos nos dados-base + módulos registrados */
  function search(query) {
    const q = normalizeText(query);
    if (!q) return [];
    const results = [];

    CHAPTERS_INDEX.forEach((ch) => {
      const hay = normalizeText(`${ch.ref} ${ch.title} ${ch.focus}`);
      if (hay.includes(q)) {
        results.push({ type: 'chapter', id: ch.id, ref: ch.ref, title: ch.title, snippet: ch.focus });
      }
    });

    KEY_NUMBERS.forEach((kn) => {
      const hay = normalizeText(`${kn.value} ${kn.label} ${kn.ref}`);
      if (hay.includes(q)) {
        results.push({ type: 'number', ref: kn.ref, title: `${kn.value} — ${kn.label}`, snippet: kn.ref });
      }
    });

    SCHEDULE.forEach((sc) => {
      const hay = normalizeText(`${sc.window} ${sc.title} ${sc.desc}`);
      if (hay.includes(q)) {
        results.push({ type: 'schedule', id: sc.id, ref: sc.window, title: sc.title, snippet: sc.desc });
      }
    });

    return results;
  }

  const ArenaData = Object.freeze({
    CONFIG,
    CHAPTERS_INDEX,
    ROUTES,
    KEY_NUMBERS,
    SCHEDULE,
    MEDALS,
    registerModule,
    resolveSources,
    getUnifiedData,
    getDiagnostics,
    getExamCountdown,
    getLevelInfo,
    normalizeText,
    levenshtein,
    matchesShortAnswer,
    search,
  });

  global.ARENA_DATA = ArenaData;
})(window);
