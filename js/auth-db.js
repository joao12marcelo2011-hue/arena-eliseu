/* =====================================================================
   Arena Eliseu v8.1 — Conta e sincronização (Supabase)
   Corrigido: eventos do modal ligados ao elemento já existente no HTML;
   pull com mesclagem (sem apagar o progresso local); abas removidas.
   ===================================================================== */
(() => {
  "use strict";

  const SESSION_KEY = "arena_eliseu_session_v8";
  const LOCAL_PROGRESS_KEY = "arena_eliseu_site_v2";
  const cfg = window.ARENA_CLOUD_CONFIG || {};
  const BASE = String(cfg.supabaseUrl || "").trim().replace(/\/+$/, "");
  const ANON = String(cfg.supabaseAnonKey || "").trim();

  const $ = id => document.getElementById(id);

  let session = loadSession();
  let profile = null;
  let syncTimer = null;
  let syncStatus = isConfigured() ? "idle" : "unconfigured";
  let listeners = [];
  let merger = null;      // definido pelo app.js: (localRaw, remoteRaw) => progresso mesclado
  let modalBound = false;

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
    const snapshot = getState();
    listeners.forEach(fn => {
      try { fn(snapshot); } catch (_) {}
    });
  }

  function getState() {
    return {
      configured: isConfigured(),
      user: session && session.user ? session.user : null,
      profile,
      syncStatus
    };
  }

  function subscribe(fn) {
    listeners.push(fn);
    fn(getState());
    return () => { listeners = listeners.filter(item => item !== fn); };
  }

  function authHeaders(useUserToken = true) {
    const token = useUserToken && session && session.access_token ? session.access_token : ANON;
    return {
      "Content-Type": "application/json",
      "apikey": ANON,
      "Authorization": `Bearer ${token}`
    };
  }

  async function requestAuth(path, payload) {
    if (!isConfigured()) throw new Error("Supabase não configurado em js/cloud-config.js.");
    const res = await fetch(`${BASE}/auth/v1${path}`, {
      method: "POST",
      headers: authHeaders(false),
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(traduzirErro(data.msg || data.error_description || data.message));
    }
    return data;
  }

  function traduzirErro(msg) {
    const m = String(msg || "");
    if (/invalid login credentials/i.test(m)) return "E-mail ou senha incorretos.";
    if (/already registered|already been registered/i.test(m)) return "Este e-mail já tem uma conta. Tente entrar.";
    if (/password.*(6|six)/i.test(m)) return "A senha precisa ter pelo menos 6 caracteres.";
    if (/email not confirmed/i.test(m)) return "Confirme seu e-mail antes de entrar.";
    return m || "Falha na autenticação.";
  }

  async function refreshSessionIfNeeded() {
    if (!session || !session.refresh_token) return session;
    const nowSec = Math.floor(Date.now() / 1000);
    if (session.expires_at && session.expires_at - nowSec > 60) return session;
    try {
      const data = await requestAuth("/token?grant_type=refresh_token", {
        refresh_token: session.refresh_token
      });
      const next = {
        access_token: data.access_token,
        refresh_token: data.refresh_token || session.refresh_token,
        expires_at: data.expires_at || (nowSec + (data.expires_in || 3600)),
        user: data.user || session.user
      };
      saveSession(next);
      return next;
    } catch (err) {
      saveSession(null);   // refresh expirado: encerra a sessão com segurança
      throw err;
    }
  }

  async function signIn(email, password) {
    const data = await requestAuth("/token?grant_type=password", { email, password });
    const nowSec = Math.floor(Date.now() / 1000);
    saveSession({
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: data.expires_at || (nowSec + (data.expires_in || 3600)),
      user: data.user
    });
    await recordLoginEvent();
    await loadProfile();
    await pullAndMerge();
    return getState();
  }

  async function signUp(email, password, fullName = "") {
    const data = await requestAuth("/signup", {
      email,
      password,
      data: fullName ? { full_name: fullName } : {}
    });
    if (data.access_token) {
      const nowSec = Math.floor(Date.now() / 1000);
      saveSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: data.expires_at || (nowSec + (data.expires_in || 3600)),
        user: data.user
      });
      await recordLoginEvent();
      await loadProfile();
      await pullAndMerge();
    }
    return data;
  }

  async function signOut() {
    try {
      if (session && session.access_token) {
        await fetch(`${BASE}/auth/v1/logout`, { method: "POST", headers: authHeaders(true) });
      }
    } catch (_) {}
    profile = null;
    syncStatus = isConfigured() ? "idle" : "unconfigured";
    saveSession(null);
  }

  async function recordLoginEvent() {
    if (!session || !session.user) return;
    try {
      await fetch(`${BASE}/rest/v1/login_events`, {
        method: "POST",
        headers: { ...authHeaders(true), "Prefer": "return=minimal" },
        body: JSON.stringify({
          user_id: session.user.id,
          user_agent: navigator.userAgent.slice(0, 240)
        })
      });
    } catch (_) {}
  }

  async function loadProfile() {
    if (!session || !session.user) return null;
    try {
      await refreshSessionIfNeeded();
      const url = `${BASE}/rest/v1/profiles?id=eq.${encodeURIComponent(session.user.id)}&select=*`;
      const res = await fetch(url, { headers: authHeaders(true) });
      if (!res.ok) return null;
      const rows = await res.json().catch(() => []);
      profile = rows[0] || null;
      emit();
      return profile;
    } catch (_) {
      return null;
    }
  }

  function readLocalProgress() {
    try {
      const raw = localStorage.getItem(LOCAL_PROGRESS_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  async function pushProgressNow() {
    if (!session || !session.user || !isConfigured()) return false;
    const payloadData = readLocalProgress();
    if (!payloadData) return false;

    syncStatus = "syncing";
    emit();
    try {
      await refreshSessionIfNeeded();
      const res = await fetch(`${BASE}/rest/v1/user_progress?on_conflict=user_id`, {
        method: "POST",
        headers: { ...authHeaders(true), "Prefer": "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify({
          user_id: session.user.id,
          progress_json: payloadData,
          updated_at: new Date().toISOString()
        })
      });
      syncStatus = res.ok ? "synced" : "error";
      emit();
      return res.ok;
    } catch (_) {
      syncStatus = "offline";
      emit();
      return false;
    }
  }

  function scheduleSync(delayMs = 1500) {
    if (!session || !session.user || !isConfigured()) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => { pushProgressNow(); }, delayMs);
  }

  async function fetchRemoteProgress() {
    await refreshSessionIfNeeded();
    const url = `${BASE}/rest/v1/user_progress?user_id=eq.${encodeURIComponent(session.user.id)}&select=progress_json,updated_at`;
    const res = await fetch(url, { headers: authHeaders(true) });
    if (!res.ok) throw new Error("Falha ao baixar o progresso da nuvem.");
    const rows = await res.json().catch(() => []);
    const remote = rows[0] && rows[0].progress_json;
    return remote && typeof remote === "object" ? remote : null;
  }

  /* Baixa o progresso da nuvem e MESCLA com o local (nunca sobrescreve às cegas). */
  async function pullAndMerge() {
    syncStatus = "syncing";
    emit();
    let remote = null;
    try {
      remote = await fetchRemoteProgress();
    } catch (_) {
      syncStatus = "error";
      emit();
      return false;
    }

    const local = readLocalProgress();
    let merged;
    if (remote && typeof merger === "function") {
      merged = merger(local || {}, remote);
    } else {
      merged = remote || local;
    }
    if (merged) {
      try { localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(merged)); } catch (_) {}
    }
    if (window.ArenaApp && typeof window.ArenaApp.reloadFromStorage === "function") {
      window.ArenaApp.reloadFromStorage();
    }
    return pushProgressNow();
  }

  /* O app.js informa como mesclar (usa Store.mergeStates). */
  function setMerger(fn) {
    merger = typeof fn === "function" ? fn : null;
  }

  /* ---------- Modal ---------- */
  function bindModal() {
    if (modalBound) return;
    const modal = $("modalAccount");
    if (!modal) return;
    modalBound = true;

    const setFeedback = msg => { const el = $("accountFeedback"); if (el) el.textContent = msg; };
    const close = () => modal.classList.add("hidden");

    $("btnCloseAccountModal").addEventListener("click", close);
    modal.addEventListener("click", e => { if (e.target === modal) close(); });

    $("accountAuthForm").addEventListener("submit", async e => {
      e.preventDefault();
      setFeedback("Entrando…");
      try {
        await signIn($("accEmail").value.trim(), $("accPassword").value);
        setFeedback("Sessão iniciada e progresso sincronizado.");
        $("accPassword").value = "";
        renderModalState();
      } catch (err) {
        setFeedback(err.message || "Não foi possível entrar.");
      }
    });

    $("btnAccSignUp").addEventListener("click", async () => {
      const email = $("accEmail").value.trim();
      const password = $("accPassword").value;
      const name = $("accName").value.trim();
      if (!email || password.length < 6) {
        setFeedback("Informe um e-mail e uma senha com pelo menos 6 caracteres.");
        return;
      }
      setFeedback("Criando conta…");
      try {
        const res = await signUp(email, password, name);
        setFeedback(res.access_token
          ? "Conta criada e conectada."
          : "Conta criada. Confirme o e-mail antes de entrar.");
        renderModalState();
      } catch (err) {
        setFeedback(err.message || "Não foi possível criar a conta.");
      }
    });

    $("btnAccSyncNow").addEventListener("click", async () => {
      setFeedback("Sincronizando…");
      await pullAndMerge();
      setFeedback(`Estado da nuvem: ${syncStatus}.`);
      renderModalState();
    });

    $("btnAccSignOut").addEventListener("click", async () => {
      await signOut();
      setFeedback("Sessão encerrada. O progresso continua salvo neste dispositivo.");
      renderModalState();
    });
  }

  function renderModalState() {
    bindModal();
    const box = $("accountStatusBox");
    const form = $("accountAuthForm");
    const logged = $("accountLoggedBox");
    const info = $("accountProfileInfo");
    if (!box || !form || !logged) return;

    const isLogged = Boolean(session && session.user);
    if (!isConfigured()) {
      box.textContent = "Configure supabaseUrl e supabaseAnonKey em js/cloud-config.js.";
    } else if (isLogged) {
      box.textContent = `Conectado como ${session.user.email || session.user.id} • Nuvem: ${syncStatus}`;
    } else {
      box.textContent = `Modo local ativo • Nuvem: ${syncStatus}`;
    }
    form.classList.toggle("hidden", isLogged);
    logged.classList.toggle("hidden", !isLogged);
    if (info) {
      info.textContent = isLogged && profile && profile.full_name ? `Nome: ${profile.full_name}` : "";
    }
  }

  function openAccountModal() {
    bindModal();
    renderModalState();
    const modal = $("modalAccount");
    if (modal) modal.classList.remove("hidden");
    const email = $("accEmail");
    if (email && !(session && session.user)) email.focus();
  }

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(() => {
    const btn = $("btnAccount");
    if (btn) btn.addEventListener("click", openAccountModal);
    bindModal();
    if (session && session.user && isConfigured()) loadProfile().catch(() => {});
  });

  window.ArenaAuthDB = {
    isConfigured,
    getState,
    subscribe,
    signIn,
    signUp,
    signOut,
    loadProfile,
    pushProgressNow,
    pullAndMerge,
    scheduleSync,
    setMerger,
    openAccountModal
  };
})();
