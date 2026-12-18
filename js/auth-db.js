(() => {
  "use strict";

  const SESSION_KEY = "arena_eliseu_session_v8";
  const cfg = window.ARENA_CLOUD_CONFIG || {};
  const BASE = String(cfg.supabaseUrl || "").trim().replace(/\/+$/, "");
  const ANON = String(cfg.supabaseAnonKey || "").trim();

  let session = loadSession();
  let profile = null;
  let syncTimer = null;
  let syncStatus = isConfigured() ? "idle" : "unconfigured";
  let listeners = [];

  function isConfigured() {
    return /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(BASE) && ANON.length > 20;
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.access_token ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function saveSession(next) {
    session = next;
    try {
      if (next) localStorage.setItem(SESSION_KEY, JSON.stringify(next));
      else localStorage.removeItem(SESSION_KEY);
    } catch (_) {}
    emit();
  }

  function emit() {
    const snap = getSnapshot();
    listeners.forEach(fn => {
      try { fn(snap); } catch (_) {}
    });
  }

  function onChange(fn) {
    if (typeof fn === "function") listeners.push(fn);
  }

  function getSnapshot() {
    return {
      configured: isConfigured(),
      authenticated: Boolean(session && session.user),
      user: session ? session.user : null,
      profile,
      isAdmin: Boolean(profile && profile.role === "admin"),
      syncStatus
    };
  }

  function detectDeviceLabel() {
    const ua = navigator.userAgent || "";
    const os = /Android/i.test(ua) ? "Android"
      : /iPhone|iPad|iPod/i.test(ua) ? "iOS"
      : /Windows/i.test(ua) ? "Windows"
      : /Mac/i.test(ua) ? "macOS"
      : /Linux/i.test(ua) ? "Linux"
      : "Dispositivo";
    const br = /Edg\//i.test(ua) ? "Edge"
      : /Chrome\//i.test(ua) ? "Chrome"
      : /Firefox\//i.test(ua) ? "Firefox"
      : /Safari\//i.test(ua) ? "Safari"
      : "Navegador";
    return `${br} • ${os}`;
  }

  function translateError(msg) {
    const m = String(msg || "").toLowerCase();
    if (m.includes("invalid login credentials")) return "E-mail ou senha incorretos.";
    if (m.includes("user already registered") || m.includes("already been registered")) return "Este e-mail já está cadastrado.";
    if (m.includes("email not confirmed")) return "Confirme seu e-mail pelo link enviado antes de entrar.";
    if (m.includes("password should be at least")) return "A senha precisa ter pelo menos 6 caracteres.";
    if (m.includes("rate limit") || m.includes("too many requests")) return "Muitas tentativas. Aguarde um minuto e tente novamente.";
    if (m.includes("failed to fetch") || m.includes("network")) return "Sem conexão com o servidor no momento.";
    if (m.includes("acesso restrito")) return "Acesso restrito ao administrador.";
    return msg || "Não foi possível concluir a operação.";
  }

  async function rawFetch(path, opts = {}, useAuth = false) {
    if (!isConfigured()) {
      throw new Error("Banco na nuvem ainda não configurado em js/cloud-config.js.");
    }
    const headers = {
      apikey: ANON,
      "Content-Type": "application/json",
      ...(opts.headers || {})
    };
    if (useAuth) {
      await ensureFreshToken();
      if (!session || !session.access_token) {
        throw new Error("Faça login para continuar.");
      }
      headers.Authorization = `Bearer ${session.access_token}`;
    } else if (!headers.Authorization) {
      headers.Authorization = `Bearer ${ANON}`;
    }
    const res = await fetch(`${BASE}${path}`, { ...opts, headers });
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (_) { data = text; }

    if (!res.ok) {
      const errMsg = data && (data.error_description || data.msg || data.message || data.error) || `Erro ${res.status}`;
      throw new Error(translateError(errMsg));
    }
    return data;
  }

  async function ensureFreshToken() {
    if (!session || !session.refresh_token) return;
    const nowSec = Math.floor(Date.now() / 1000);
    if (session.expires_at && session.expires_at - nowSec > 90) return;

    const data = await rawFetch("/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      body: JSON.stringify({ refresh_token: session.refresh_token })
    }, false);
    if (data && data.access_token) {
      saveSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: data.expires_at || (nowSec + (data.expires_in || 3600)),
        user: data.user || session.user
      });
    } else {
      saveSession(null);
      profile = null;
    }
  }

  async function logEvent(eventType) {
    if (!session || !isConfigured()) return;
    try {
      await rawFetch("/rest/v1/rpc/record_login_event", {
        method: "POST",
        body: JSON.stringify({
          p_event_type: eventType,
          p_device_label: detectDeviceLabel(),
          p_user_agent: (navigator.userAgent || "").slice(0, 220)
        })
      }, true);
    } catch (_) {
      // Falha silenciosa de log nunca impede o estudo
    }
  }

  async function fetchProfile() {
    if (!session || !session.user) {
      profile = null;
      emit();
      return null;
    }
    const rows = await rawFetch(
      `/rest/v1/profiles?id=eq.${encodeURIComponent(session.user.id)}&select=id,email,display_name,church_area,role,daily_goal,login_count,last_login_at,created_at`,
      { method: "GET" },
      true
    );
    profile = Array.isArray(rows) && rows[0] ? rows[0] : null;
    emit();
    return profile;
  }

  async function signUp({ email, password, displayName, churchArea }) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanName = String(displayName || "").trim();
    if (cleanName.length < 2) throw new Error("Informe seu nome (mínimo 2 letras).");
    if (!cleanEmail.includes("@")) throw new Error("Informe um e-mail válido.");
    if (String(password || "").length < 6) throw new Error("A senha deve ter pelo menos 6 caracteres.");

    const data = await rawFetch("/auth/v1/signup", {
      method: "POST",
      body: JSON.stringify({
        email: cleanEmail,
        password,
        data: {
          display_name: cleanName.slice(0, 60),
          church_area: String(churchArea || "IEADPE Área 19").trim().slice(0, 60)
        }
      })
    }, false);

    if (data && data.access_token) {
      saveSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: data.expires_at || (Math.floor(Date.now() / 1000) + (data.expires_in || 3600)),
        user: data.user
      });
      await logEvent("signup");
      await fetchProfile();
      return { needsEmailConfirm: false };
    }
    return { needsEmailConfirm: true };
  }

  async function signIn({ email, password }) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const data = await rawFetch("/auth/v1/token?grant_type=password", {
      method: "POST",
      body: JSON.stringify({ email: cleanEmail, password })
    }, false);

    if (!data || !data.access_token) {
      throw new Error("Resposta inválida do servidor de autenticação.");
    }
    saveSession({
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: data.expires_at || (Math.floor(Date.now() / 1000) + (data.expires_in || 3600)),
      user: data.user
    });
    await logEvent("login");
    await fetchProfile();
    return profile;
  }

  async function sendPasswordReset(email) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!cleanEmail.includes("@")) throw new Error("Digite seu e-mail cadastrado.");
    await rawFetch("/auth/v1/recover", {
      method: "POST",
      body: JSON.stringify({ email: cleanEmail })
    }, false);
    return true;
  }

  async function signOut() {
    if (session && isConfigured()) {
      await logEvent("logout");
      try {
        await rawFetch("/auth/v1/logout", { method: "POST" }, true);
      } catch (_) {}
    }
    profile = null;
    syncStatus = isConfigured() ? "idle" : "unconfigured";
    saveSession(null);
  }

  async function updateProfile({ displayName, churchArea, dailyGoal }) {
    if (!session || !session.user) throw new Error("Faça login primeiro.");
    const patch = {
      display_name: String(displayName || "").trim().slice(0, 60),
      church_area: String(churchArea || "IEADPE Área 19").trim().slice(0, 60),
      daily_goal: [5, 10, 15, 20].includes(Number(dailyGoal)) ? Number(dailyGoal) : 10
    };
    const rows = await rawFetch(`/rest/v1/profiles?id=eq.${encodeURIComponent(session.user.id)}`, {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(patch)
    }, true);
    if (Array.isArray(rows) && rows[0]) profile = rows[0];
    emit();
    return profile;
  }

  async function pullProgress() {
    if (!session || !session.user) return null;
    const rows = await rawFetch(
      `/rest/v1/user_progress?user_id=eq.${encodeURIComponent(session.user.id)}&select=state_json,xp,updated_at`,
      { method: "GET" },
      true
    );
    return Array.isArray(rows) && rows[0] ? rows[0] : null;
  }

  async function pushProgress(state, summary) {
    if (!isConfigured() || !session || !session.user) return false;
    if (!navigator.onLine) {
      syncStatus = "offline";
      emit();
      return false;
    }
    syncStatus = "syncing";
    emit();
    try {
      await rawFetch("/rest/v1/user_progress?on_conflict=user_id", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify({
          user_id: session.user.id,
          schema_version: state.schema || 8,
          xp: Math.max(0, Math.floor(Number(state.xp) || 0)),
          level: Math.max(1, Math.floor(Number(summary.level) || 1)),
          hits: Math.max(0, Math.floor(Number(state.hits) || 0)),
          attempts: Math.max(0, Math.floor(Number(state.attempts) || 0)),
          best_streak: Math.max(0, Math.floor(Number(state.bestStreak) || 0)),
          read_chapters_count: Array.isArray(state.readChapters) ? state.readChapters.length : 0,
          readiness: Math.min(100, Math.max(0, Math.floor(Number(summary.readiness) || 0))),
          state_json: state,
          updated_at: new Date().toISOString()
        })
      }, true);
      syncStatus = "synced";
      emit();
      return true;
    } catch (_) {
      syncStatus = "pending";
      emit();
      return false;
    }
  }

  function scheduleSync(getPayload) {
    if (!isConfigured() || !session || !session.user) return;
    clearTimeout(syncTimer);
    syncStatus = "pending";
    emit();
    syncTimer = setTimeout(() => {
      const { state, summary } = getPayload();
      pushProgress(state, summary);
    }, 2500);
  }

  async function getMyLoginHistory(limit = 15) {
    return rawFetch(
      `/rest/v1/login_events?user_id=eq.${encodeURIComponent(session.user.id)}&order=created_at.desc&limit=${limit}&select=event_type,device_label,created_at`,
      { method: "GET" },
      true
    );
  }

  async function getLeaderboard(limit = 25) {
    return rawFetch("/rest/v1/rpc/get_leaderboard", {
      method: "POST",
      body: JSON.stringify({ p_limit: limit })
    }, true);
  }

  async function adminListUsers() {
    return rawFetch("/rest/v1/rpc/admin_list_users", {
      method: "POST",
      body: JSON.stringify({})
    }, true);
  }

  async function adminRecentLogins(limit = 40) {
    return rawFetch(
      `/rest/v1/login_events?order=created_at.desc&limit=${limit}&select=email,event_type,device_label,created_at`,
      { method: "GET" },
      true
    );
  }

  async function resumeSession() {
    if (!isConfigured() || !session) return null;
    try {
      await ensureFreshToken();
      await fetchProfile();
      await logEvent("session_resume");
      return profile;
    } catch (_) {
      // Se offline, mantém sessão local sem deslogar
      if (navigator.onLine) saveSession(null);
      return null;
    }
  }

  window.ArenaAuth = {
    isConfigured,
    getSnapshot,
    onChange,
    resumeSession,
    signUp,
    signIn,
    signOut,
    sendPasswordReset,
    updateProfile,
    pullProgress,
    pushProgress,
    scheduleSync,
    getMyLoginHistory,
    getLeaderboard,
    adminListUsers,
    adminRecentLogins
  };
})();
