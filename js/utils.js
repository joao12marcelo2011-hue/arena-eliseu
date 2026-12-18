(() => {
  const DAY_MS = 86400000;
  let sharedAudioCtx = null;

  function escapeHtml(str) {
    return String(str ?? "").replace(/[&<>"']/g, ch => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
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

  function formatDateBR(iso) {
    const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})(?!\d)/);
    return m ? `${m[3]}/${m[2]}/${m[1]}` : String(iso || "");
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function joinCaps(list) {
    if (!Array.isArray(list) || !list.length) return "";
    if (list.length === 1) return String(list[0]);
    return `${list.slice(0, -1).join(", ")} e ${list[list.length - 1]}`;
  }

  function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function scheduleChime(ctx) {
    try {
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + i * 0.16;
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.16, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.5);
      });
    } catch (_) {}
  }

  function playChime(soundOn = true) {
    if (!soundOn) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sharedAudioCtx || sharedAudioCtx.state === "closed") {
        sharedAudioCtx = new AudioCtx();
      }
      const ctx = sharedAudioCtx;
      if (ctx.state === "suspended" && typeof ctx.resume === "function") {
        Promise.resolve(ctx.resume())
          .then(() => {
            if (ctx.state === "running") scheduleChime(ctx);
          })
          .catch(() => {});
      } else {
        scheduleChime(ctx);
      }
    } catch (_) {}
  }

  function vibrate(pattern, enabled = true) {
    if (enabled && navigator.vibrate) {
      try { navigator.vibrate(pattern); } catch (_) {}
    }
  }

  async function shareContent({ title, text, url }, onFallbackMsg) {
    const cleanUrl = url || window.location.href;
    const payload = { title: title || "Arena Eliseu", text: text || "", url: cleanUrl };
    if (navigator.share) {
      try {
        await navigator.share(payload);
        return true;
      } catch (err) {
        if (err && err.name === "AbortError") return false;
      }
    }
    const copyStr = [title, text, cleanUrl].filter(Boolean).join("\n");
    try {
      await navigator.clipboard.writeText(copyStr);
      if (typeof onFallbackMsg === "function") onFallbackMsg("Conteúdo copiado para compartilhar!");
      return true;
    } catch (_) {
      if (typeof onFallbackMsg === "function") onFallbackMsg("Copie o link manualmente na barra do navegador.");
      return false;
    }
  }

  function refChipHtml(refLabel) {
    const safe = escapeHtml(refLabel);
    return `<button type="button" class="ref-chip" data-open-ref="${safe}" title="Abrir resumo bíblico de ${safe}">${safe}</button>`;
  }

  window.ArenaUtils = {
    DAY_MS,
    escapeHtml,
    normText,
    editDistance,
    todayKey,
    formatDateBR,
    formatSec,
    joinCaps,
    shuffle,
    playChime,
    vibrate,
    shareContent,
    refChipHtml
  };
})();
