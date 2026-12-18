(() => {
  "use strict";

  const SESSION_KEY = "arena_eliseu_session_v8";
  const LOCAL_PROGRESS_KEY = "arena_eliseu_site_v2";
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
    const snapshot = getState();
    listeners.forEach((fn) => {
      try {
        fn(snapshot);
      } catch (_) {}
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
    return () => {
      listeners = listeners.filter((item) => item !== fn);
    };
  }

  function authHeaders(useUserToken = true) {
    const headers = {
      "Content-Type": "application/json",
      "apikey": ANON
    };
    const token = useUserToken && session && session.access_token ? session.access_token : ANON;
    headers["Authorization"] = `Bearer ${token}`;
    return headers;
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
      throw new Error(data.msg || data.error_description || data.message || "Falha na autenticação.");
    }
    return data;
  }

  async function refreshSessionIfNeeded() {
    if (!session || !session.refresh_token) return session;
    const nowSec = Math.floor(Date.now() / 1000);
    if (session.expires_at && session.expires_at - nowSec > 60) return session;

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
  }

  async function signIn(email, password) {
    const data = await requestAuth("/token?grant_type=password", { email, password });
    const nowSec = Math.floor(Date.now() / 1000);
    const next = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: data.expires_at || (nowSec + (data.expires_in || 3600)),
      user: data.user
    };
    saveSession(next);
    await recordLoginEvent();
    await loadProfile();
    await pullProgressToLocal();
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
    }
    return data;
  }

  async function signOut() {
    try {
      if (session && session.access_token) {
        await fetch(`${BASE}/auth/v1/logout`, {
          method: "POST",
          headers: authHeaders(true)
        });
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
    await refreshSessionIfNeeded();
    const url = `${BASE}/rest/v1/profiles?id=eq.${encodeURIComponent(session.user.id)}&select=*`;
    const res = await fetch(url, { headers: authHeaders(true) });
    if (!res.ok) return null;
    const rows = await res.json().catch(() => []);
    profile = rows[0] || null;
    emit();
    return profile;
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
    if (!session || !session.user || !isConfigured()) return;
    const payloadData = readLocalProgress();
    if (!payloadData) return;

    syncStatus = "syncing";
    emit();
    try {
      await refreshSessionIfNeeded();
      const res = await fetch(`${BASE}/rest/v1/user_progress?on_conflict=user_id`, {
        method: "POST",
        headers: {
          ...authHeaders(true),
          "Prefer": "resolution=merge-duplicates,return=minimal"
        },
        body: JSON.stringify({
          user_id: session.user.id,
          progress_json: payloadData,
          updated_at: new Date().toISOString()
        })
      });
      syncStatus = res.ok ? "synced" : "error";
    } catch (_) {
      syncStatus = "offline";
    }
    emit();
  }

  function scheduleSync(delayMs = 1500) {
    if (!session || !session.user || !isConfigured()) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      pushProgressNow();
    }, delayMs);
  }

  async function pullProgressToLocal() {
    if (!session || !session.user || !isConfigured()) return null;
    await refreshSessionIfNeeded();
    const url = `${BASE}/rest/v1/user_progress?user_id=eq.${encodeURIComponent(session.user.id)}&select=progress_json,updated_at`;
    const res = await fetch(url, { headers: authHeaders(true) });
    if (!res.ok) return null;
    const rows = await res.json().catch(() => []);
    const remote = rows[0] && rows[0].progress_json;
    if (remote && typeof remote === "object") {
      localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(remote));
      syncStatus = "synced";
      emit();
      return remote;
    }
    return null;
  }

  function ensureModal() {
    let backdrop = document.getElementById("modalAccount");
    if (backdrop) return backdrop;

    backdrop = document.createElement("div");
    backdrop.id = "modalAccount";
    backdrop.className = "modal-backdrop hidden";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.innerHTML = `
      <div class="modal-sheet" style="max-width:440px;">
        <div class="card-head">
          <div>
            <span class="kicker">Supabase • v8.0</span>
            <h2 style="margin-top:6px;">Conta &amp; Nuvem</h2>
          </div>
          <button type="button" class="icon-btn" id="btnCloseAccountModal" aria-label="Fechar">✕</button>
        </div>
        <div id="accountStatusBox" class="hebrew-inline" style="margin-bottom:12px;"></div>
        <form id="accountAuthForm">
          <div style="display:grid;gap:10px;">
            <input type="text" id="accName" placeholder="Seu nome (opcional no cadastro)">
            <input type="email" id="accEmail" placeholder="E-mail" required>
            <input type="password" id="accPassword" placeholder="Senha (mín. 6 caracteres)" required>
            <div class="btn-row">
              <button type="submit" class="btn btn-primary" id="btnAccSignIn">Entrar</button>
              <button type="button" class="btn" id="btnAccSignUp">Criar conta</button>
            </div>
          </div>
        </form>
        <div id="accountLoggedBox" class="hidden" style="display:grid;gap:10px;">
          <button type="button" class="btn btn-teal" id="btnAccSyncNow">Sincronizar agora</button>
          <button type="button" class="btn btn-danger" id="btnAccSignOut">Sair da conta</button>
        </div>
        <p id="accountFeedback" class="muted" style="margin-top:10px;font-size:0.86rem;"></p>
      </div>
    `;
    document.body.appendChild(backdrop);

    const close = () => backdrop.classList.add("hidden");
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    backdrop.querySelector("#btnCloseAccountModal").addEventListener("click", close);

    const feedback = backdrop.querySelector("#accountFeedback");
    const form = backdrop.querySelector("#accountAuthForm");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      feedback.textContent = "Entrando…";
      try {
        await signIn(
          backdrop.querySelector("#accEmail").value.trim(),
          backdrop.querySelector("#accPassword").value
        );
        feedback.textContent = "Sessão iniciada e progresso sincronizado.";
        renderModalState();
      } catch (err) {
        feedback.textContent = err.message;
      }
    });

    backdrop.querySelector("#btnAccSignUp").addEventListener("click", async () => {
      const email = backdrop.querySelector("#accEmail").value.trim();
      const password = backdrop.querySelector("#accPassword").value;
      const name = backdrop.querySelector("#accName").value.trim();
      if (!email || password.length < 6) {
        feedback.textContent = "Informe e-mail e senha com pelo menos 6 caracteres.";
        return;
      }
      feedback.textContent = "Criando conta…";
      try {
        const res = await signUp(email, password, name);
        feedback.textContent = res.access_token
          ? "Conta criada e conectada."
          : "Conta criada. Verifique seu e-mail para confirmar o acesso.";
        renderModalState();
      } catch (err) {
        feedback.textContent = err.message;
      }
    });

    backdrop.querySelector("#btnAccSyncNow").addEventListener("click", async () => {
      feedback.textContent = "Sincronizando…";
      await pushProgressNow();
      feedback.textContent = `Estado da nuvem: ${syncStatus}.`;
      renderModalState();
    });

    backdrop.querySelector("#btnAccSignOut").addEventListener("click", async () => {
      await signOut();
      feedback.textContent = "Sessão encerrada.";
      renderModalState();
    });

    return backdrop;
  }

  function renderModalState() {
    const backdrop = ensureModal();
    const statusBox = backdrop.querySelector("#accountStatusBox");
    const form = backdrop.querySelector("#accountAuthForm");
    const loggedBox = backdrop.querySelector("#accountLoggedBox");

    if (!isConfigured()) {
      statusBox.textContent = "Configure supabaseUrl e supabaseAnonKey em js/cloud-config.js.";
    } else if (session && session.user) {
      statusBox.textContent = `Conectado como ${session.user.email || session.user.id} • Status: ${syncStatus}`;
    } else {
      statusBox.textContent = `Modo local ativo • Nuvem: ${syncStatus}`;
    }

    const isLogged = Boolean(session && session.user);
    form.classList.toggle("hidden", isLogged);
    loggedBox.classList.toggle("hidden", !isLogged);
  }

  function openAccountModal() {
    renderModalState();
    ensureModal().classList.remove("hidden");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btnAccount");
    if (btn) btn.addEventListener("click", openAccountModal);

    if (session && session.user && isConfigured()) {
      loadProfile().catch(() => {});
    }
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
    pullProgressToLocal,
    scheduleSync,
    openAccountModal
  };
})();
