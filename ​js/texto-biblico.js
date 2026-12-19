/* =====================================================================
   Arena Eliseu — Módulo de Leitura Bíblica & Roteiro Guiado (2 Reis 2–9)
   Armazenamento isolado: localStorage["arena_eliseu_leitura_v1"]
   (não altera arena_eliseu_site_v2 / storage.js nem interfere no backup)
   Seguro para CSP: sem handlers inline, sem eval e sem montagem de HTML bruto.
   ===================================================================== */

(() => {
  "use strict";

  const STORE_KEY = "arena_eliseu_leitura_v1";
  const VALID_SCALES = [0.95, 1, 1.1, 1.22, 1.35];
  const VALID_MODES = ["guia", "texto", "midia"];

  const SUPERSCRIPT_MAP = {
    "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4",
    "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9"
  };

  function getData() {
    const d = window.BIBLIA_2REIS;
    if (!d || !Array.isArray(d.chapters) || !d.chapters.length) return null;
    return d;
  }

  function validCapsSet(data) {
    return new Set(data.chapters.map((c) => Number(c.cap)));
  }

  function defaultState(data) {
    const firstCap = data && data.chapters.length ? Number(data.chapters[0].cap) : 2;
    return {
      cap: firstCap,
      mode: "guia",
      readCaps: [],
      bookmarks: {},
      fontScale: 1,
      focusMode: false
    };
  }

  function loadState(data) {
    const base = defaultState(data);
    const caps = validCapsSet(data);
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return base;

      const cap = caps.has(Number(parsed.cap)) ? Number(parsed.cap) : base.cap;
      const mode = VALID_MODES.includes(parsed.mode) ? parsed.mode : "guia";
      const readCaps = Array.isArray(parsed.readCaps)
        ? [...new Set(parsed.readCaps.map(Number).filter((c) => caps.has(c)))]
        : [];
      const fontScale = VALID_SCALES.includes(Number(parsed.fontScale))
        ? Number(parsed.fontScale)
        : 1;
      const focusMode = Boolean(parsed.focusMode);

      const bookmarks = {};
      if (parsed.bookmarks && typeof parsed.bookmarks === "object") {
        Object.entries(parsed.bookmarks).forEach(([k, v]) => {
          const ch = data.chapters.find((c) => String(c.cap) === String(k));
          const vn = Math.floor(Number(v));
          if (ch && Number.isFinite(vn) && vn >= 1 && vn <= ch.totalVersos) {
            bookmarks[ch.cap] = vn;
          }
        });
      }

      return { cap, mode, readCaps, bookmarks, fontScale, focusMode };
    } catch (_) {
      return base;
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      return true;
    } catch (_) {
      return false;
    }
  }

  function normalizeSuperscriptPrefix(line) {
    return line.replace(/^[⁰¹²³⁴⁵⁶⁷⁸⁹]+/, (m) =>
      m.split("").map((ch) => SUPERSCRIPT_MAP[ch] || ch).join("")
    );
  }

  function parseRawVerses(rawText, expectedTotal, capLabel) {
    if (typeof rawText !== "string") return [];
    const normalized = rawText.normalize("NFC").replace(/\r\n?/g, "\n");
    const lines = normalized.split("\n");
    const verses = [];
    let lastNum = 0;
    const maxV = Number.isFinite(Number(expectedTotal)) && expectedTotal > 0
      ? Number(expectedTotal)
      : 200;

    for (let i = 0; i < lines.length; i += 1) {
      const cleaned = normalizeSuperscriptPrefix(lines[i].trim());
      if (!cleaned || cleaned.startsWith("#")) continue;

      const match = cleaned.match(/^(\d{1,3})(?:\s*[.)\-–—:]\s*|\s+)(.+)$/);
      if (match) {
        const candidate = Number(match[1]);
        const body = match[2].trim();
        const isPlausible =
          candidate >= 1 &&
          candidate <= maxV &&
          candidate > lastNum &&
          (lastNum === 0 || candidate <= lastNum + 5);

        if (isPlausible && body) {
          if (lastNum > 0 && candidate !== lastNum + 1) {
            console.warn(
              `[ArenaTextoBiblico] ${capLabel || "Capítulo"}: salto de versículo v.${lastNum} -> v.${candidate}`
            );
          }
          verses.push({ n: candidate, texto: body, nota: "" });
          lastNum = candidate;
          continue;
        }
      }

      if (verses.length > 0) {
        verses[verses.length - 1].texto += ` ${cleaned}`;
      }
    }

    if (expectedTotal && verses.length > 0 && verses.length !== expectedTotal) {
      console.warn(
        `[ArenaTextoBiblico] ${capLabel || "Capítulo"}: ${verses.length} versículos lidos (esperado: ${expectedTotal}).`
      );
    }

    return verses;
  }

  function getChapterVerses(ch) {
    if (Array.isArray(ch.versos) && ch.versos.length > 0) {
      return ch.versos
        .filter((v) => v && Number.isFinite(Number(v.n)) && typeof v.texto === "string" && v.texto.trim())
        .map((v) => ({
          n: Math.floor(Number(v.n)),
          texto: v.texto.normalize("NFC").trim(),
          nota: typeof v.nota === "string" ? v.nota.normalize("NFC").trim() : ""
        }))
        .sort((a, b) => a.n - b.n);
    }
    return parseRawVerses(ch.textoBruto || "", ch.totalVersos, ch.ref);
  }

  function normalizeWithMap(str) {
    let norm = "";
    const map = [];
    for (let i = 0; i < str.length; i += 1) {
      const base = str[i].normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      for (let j = 0; j < base.length; j += 1) {
        norm += base[j];
        map.push(i);
      }
    }
    return { norm, map };
  }

  function appendHighlightedText(parent, original, query) {
    const q = (query || "").trim();
    if (!q) {
      parent.appendChild(document.createTextNode(original));
      return false;
    }
    const qNorm = q.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    if (!qNorm) {
      parent.appendChild(document.createTextNode(original));
      return false;
    }

    const { norm, map } = normalizeWithMap(original);
    let cursor = 0;
    let origCursor = 0;
    let found = false;

    while (cursor <= norm.length - qNorm.length) {
      const idx = norm.indexOf(qNorm, cursor);
      if (idx === -1) break;
      found = true;

      const startOrig = map[idx];
      const endNorm = idx + qNorm.length - 1;
      const endOrig = (map[endNorm] ?? startOrig) + 1;

      if (startOrig > origCursor) {
        parent.appendChild(document.createTextNode(original.slice(origCursor, startOrig)));
      }
      const mark = document.createElement("mark");
      mark.textContent = original.slice(startOrig, endOrig);
      parent.appendChild(mark);

      origCursor = endOrig;
      cursor = idx + qNorm.length;
    }

    if (origCursor < original.length) {
      parent.appendChild(document.createTextNode(original.slice(origCursor)));
    }
    return found;
  }

  function sanitizeMediaUrl(rawUrl) {
    if (typeof rawUrl !== "string") return "";
    const trimmed = rawUrl.trim();
    if (!trimmed) return "";
    if (/[\u0000-\u001f\\]/.test(trimmed)) return "";

    if (/^(\.\/|media\/|audios\/|videos\/)/.test(trimmed)) {
      if (trimmed.includes("..")) return "";
      return trimmed;
    }

    try {
      const parsed = new URL(trimmed, window.location.href);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch (_) {
      return "";
    }
    return "";
  }

  function extractYouTubeId(url) {
    if (!url) return "";
    try {
      const u = new URL(url);
      const host = u.hostname.replace(/^www\.|^m\./, "").toLowerCase();
      let id = "";
      if (host === "youtu.be") {
        id = u.pathname.replace(/^\//, "").split("/")[0];
      } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
        if (u.pathname === "/watch") {
          id = u.searchParams.get("v") || "";
        } else {
          const m = u.pathname.match(/^\/(?:embed|shorts|live)\/([^/?#]+)/);
          if (m) id = m[1];
        }
      }
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : "";
    } catch (_) {
      return "";
    }
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function makeSvg(paths) {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    paths.forEach((d) => {
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });
    return svg;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        () => true,
        () => fallbackCopy(text)
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  let dataRef = null;
  let state = null;
  let mountEl = null;
  let rootEl = null;
  let statusMsg = "";
  let statusTimer = null;
  let verseQuery = "";
  let pendingScrollVerse = null;

  function showStatus(msg) {
    statusMsg = msg;
    const box = rootEl ? rootEl.querySelector(".tb-status") : null;
    if (box) {
      box.textContent = msg;
      box.classList.remove("hidden");
    }
    if (statusTimer) clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      statusMsg = "";
      const current = rootEl ? rootEl.querySelector(".tb-status") : null;
      if (current) current.classList.add("hidden");
    }, 3200);
  }

  function currentChapter() {
    return (
      dataRef.chapters.find((c) => Number(c.cap) === Number(state.cap)) ||
      dataRef.chapters[0]
    );
  }

  function findSectionTitleForVerse(ch, verseNum) {
    if (!Array.isArray(ch.secoes)) return "";
    const sec = ch.secoes.find((s) => verseNum === s.de);
    return sec ? `${sec.titulo} (vv. ${sec.de}–${sec.ate})` : "";
  }

  function render() {
    if (!mountEl || !dataRef) return;
    const ch = currentChapter();
    const verses = getChapterVerses(ch);
    const isRead = state.readCaps.includes(Number(ch.cap));
    const bookmarkVerse = state.bookmarks[ch.cap] || 0;
    const idx = dataRef.chapters.findIndex((c) => c.cap === ch.cap);
    const prevCap = idx > 0 ? dataRef.chapters[idx - 1] : null;
    const nextCap = idx < dataRef.chapters.length - 1 ? dataRef.chapters[idx + 1] : null;

    if (!rootEl) {
      rootEl = el("div", "tb-root");
      mountEl.textContent = "";
      mountEl.appendChild(rootEl);
    }
    rootEl.style.setProperty("--tb-scale", String(state.fontScale));
    rootEl.classList.toggle("is-focus", Boolean(state.focusMode));
    rootEl.textContent = "";

    const topCard = el("div", "tb-card tb-card-accent");
    const head = el("div", "tb-header");
    const headLeft = el("div");
    headLeft.appendChild(el("h3", "tb-title", `2 Reis ${ch.cap} — ${ch.titulo}`));
    headLeft.appendChild(el("p", "tb-subtitle tb-focus-hide", `${ch.ref} • ${ch.totalVersos} versículos`));
    head.appendChild(headLeft);

    const badges = el("div", "tb-badges tb-focus-hide");
    badges.appendChild(
      el("span", "tb-badge tb-badge-gold", `${state.readCaps.length}/${dataRef.chapters.length} lidos`)
    );
    badges.appendChild(
      el(
        "span",
        verses.length > 0 ? "tb-badge tb-badge-ok" : "tb-badge tb-badge-teal",
        verses.length > 0 ? "Texto carregado" : "Guia ativo"
      )
    );
    head.appendChild(badges);
    topCard.appendChild(head);

    const capStrip = el("div", "tb-cap-strip");
    capStrip.setAttribute("role", "group");
    capStrip.setAttribute("aria-label", "Escolher capítulo de 2 Reis");
    dataRef.chapters.forEach((c) => {
      const btn = el("button", "tb-cap-btn");
      btn.type = "button";
      const active = Number(c.cap) === Number(ch.cap);
      if (state.readCaps.includes(Number(c.cap))) btn.classList.add("is-read");
      btn.setAttribute("aria-pressed", String(active));
      btn.setAttribute("data-tb-cap", String(c.cap));
      btn.appendChild(el("span", "tb-cap-dot"));
      btn.appendChild(document.createTextNode(`Cap. ${c.cap}`));
      btn.addEventListener("click", () => {
        state.cap = Number(c.cap);
        verseQuery = "";
        saveState(state);
        render();
        const newActive = rootEl.querySelector(`[data-tb-cap="${state.cap}"]`);
        if (newActive && typeof newActive.scrollIntoView === "function") {
          newActive.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      });
      capStrip.appendChild(btn);
    });
    topCard.appendChild(capStrip);

    const toolbar = el("div", "tb-toolbar");
    const modeGroup = el("div", "tb-mode-group");
    modeGroup.setAttribute("role", "group");
    modeGroup.setAttribute("aria-label", "Modo de exibição do capítulo");

    [
      { key: "guia", label: "Leitura Guiada" },
      { key: "texto", label: verses.length ? `Texto (${verses.length} vv.)` : "Texto Bíblico" },
      { key: "midia", label: "Áudio & Vídeo" }
    ].forEach((m) => {
      const btn = el("button", "tb-mode-btn", m.label);
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(state.mode === m.key));
      btn.addEventListener("click", () => {
        state.mode = m.key;
        saveState(state);
        render();
      });
      modeGroup.appendChild(btn);
    });
    toolbar.appendChild(modeGroup);

    const tools = el("div", "tb-tools");
    const btnDec = el("button", "tb-action-btn", "A−");
    btnDec.type = "button";
    btnDec.title = "Diminuir fonte do leitor";
    btnDec.setAttribute("aria-label", "Diminuir fonte do leitor");
    btnDec.disabled = state.fontScale <= VALID_SCALES[0];
    btnDec.addEventListener("click", () => stepFont(-1));

    const btnInc = el("button", "tb-action-btn", "A+");
    btnInc.type = "button";
    btnInc.title = "Aumentar fonte do leitor";
    btnInc.setAttribute("aria-label", "Aumentar fonte do leitor");
    btnInc.disabled = state.fontScale >= VALID_SCALES[VALID_SCALES.length - 1];
    btnInc.addEventListener("click", () => stepFont(1));

    const btnFocus = el("button", "tb-action-btn", state.focusMode ? "Sair foco" : "Foco");
    btnFocus.type = "button";
    btnFocus.setAttribute("aria-pressed", String(state.focusMode));
    btnFocus.addEventListener("click", () => {
      state.focusMode = !state.focusMode;
      saveState(state);
      render();
    });

    const btnRead = el(
      "button",
      `tb-action-btn${isRead ? " is-active" : ""}`,
      isRead ? "✓ Lido" : "Marcar lido"
    );
    btnRead.type = "button";
    btnRead.setAttribute("aria-pressed", String(isRead));
    btnRead.addEventListener("click", () => {
      const c = Number(ch.cap);
      if (state.readCaps.includes(c)) {
        state.readCaps = state.readCaps.filter((x) => x !== c);
        showStatus(`Cap. ${c} desmarcado.`);
      } else {
        state.readCaps.push(c);
        state.readCaps.sort((a, b) => a - b);
        showStatus(`Cap. ${c} marcado como lido!`);
      }
      saveState(state);
      render();
    });

    tools.append(btnDec, btnInc, btnFocus, btnRead);
    toolbar.appendChild(tools);
    topCard.appendChild(toolbar);

    const status = el("div", `tb-status${statusMsg ? "" : " hidden"}`, statusMsg);
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    topCard.appendChild(status);

    rootEl.appendChild(topCard);

    if (state.mode === "guia") {
      rootEl.appendChild(buildGuiaPane(ch));
    } else if (state.mode === "texto") {
      rootEl.appendChild(buildTextoPane(ch, verses, bookmarkVerse));
    } else {
      rootEl.appendChild(buildMidiaPane(ch));
    }

    const navCard = el("div", "tb-card");
    const footerNav = el("div", "tb-footer-nav");

    const btnPrev = el(
      "button",
      "tb-action-btn",
      prevCap ? `← 2 Reis ${prevCap.cap}` : "← Início"
    );
    btnPrev.type = "button";
    btnPrev.disabled = !prevCap;
    btnPrev.addEventListener("click", () => {
      if (!prevCap) return;
      state.cap = Number(prevCap.cap);
      verseQuery = "";
      saveState(state);
      render();
      scrollToReaderTop();
    });

    const btnCopyRef = el("button", "tb-action-btn", "Copiar resumo");
    btnCopyRef.type = "button";
    btnCopyRef.addEventListener("click", () => {
      const resumoTxt = `Arena Eliseu — ${ch.ref} (${ch.titulo})\n${ch.resumo}\nPegadinha: ${ch.pegadinha}`;
      copyText(resumoTxt).then((ok) => {
        showStatus(ok ? "Resumo copiado!" : "Não foi possível copiar automaticamente.");
      });
    });

    const btnNext = el(
      "button",
      "tb-action-btn",
      nextCap ? `2 Reis ${nextCap.cap} →` : "Fim (2 Rs 9)"
    );
    btnNext.type = "button";
    btnNext.disabled = !nextCap;
    btnNext.addEventListener("click", () => {
      if (!nextCap) return;
      state.cap = Number(nextCap.cap);
      verseQuery = "";
      saveState(state);
      render();
      scrollToReaderTop();
    });

    footerNav.append(btnPrev, btnCopyRef, btnNext);
    navCard.appendChild(footerNav);
    rootEl.appendChild(navCard);

    if (pendingScrollVerse) {
      const vNode = rootEl.querySelector(`[data-tb-verse="${pendingScrollVerse}"]`);
      if (vNode && typeof vNode.scrollIntoView === "function") {
        vNode.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      pendingScrollVerse = null;
    }
  }

  function stepFont(delta) {
    const idx = VALID_SCALES.indexOf(state.fontScale);
    const nextIdx = Math.min(VALID_SCALES.length - 1, Math.max(0, (idx === -1 ? 1 : idx) + delta));
    state.fontScale = VALID_SCALES[nextIdx];
    saveState(state);
    render();
  }

  function scrollToReaderTop() {
    if (mountEl && typeof mountEl.scrollIntoView === "function") {
      mountEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function buildGuiaPane(ch) {
    const card = el("div", "tb-card");
    card.appendChild(el("p", "tb-summary", ch.resumo));

    if (Array.isArray(ch.numeros) && ch.numeros.length) {
      const numRow = el("div", "tb-num-row tb-focus-hide");
      ch.numeros.forEach((n) => numRow.appendChild(el("span", "tb-badge tb-badge-gold", n)));
      card.appendChild(numRow);
    }

    const sectionsWrap = el("div", "tb-sections");
    (ch.secoes || []).forEach((s) => {
      const sec = el("article", "tb-section-card");
      const sHead = el("div", "tb-section-head");
      sHead.appendChild(el("h4", "tb-section-title", s.titulo));
      sHead.appendChild(el("span", "tb-section-range", `vv. ${s.de}–${s.ate}`));
      sec.appendChild(sHead);
      sec.appendChild(el("p", "tb-section-focus", s.foco));
      sectionsWrap.appendChild(sec);
    });
    card.appendChild(sectionsWrap);

    const callouts = el("div", "tb-callout-grid tb-focus-hide");

    const trap = el("div", "tb-callout tb-callout-gold");
    trap.appendChild(el("span", "tb-callout-label", "Pegadinha da prova"));
    trap.appendChild(document.createTextNode(ch.pegadinha));
    callouts.appendChild(trap);

    if (ch.hebraico && ch.hebraico.termo) {
      const heb = el("div", "tb-callout tb-callout-teal");
      heb.appendChild(el("span", "tb-callout-label", "Termo em hebraico"));
      const glyph = el("span", "tb-hebrew", ch.hebraico.termo);
      glyph.setAttribute("lang", "he");
      glyph.setAttribute("dir", "rtl");
      heb.appendChild(glyph);
      heb.appendChild(document.createTextNode(` (${ch.hebraico.translit}) — ${ch.hebraico.nota}`));
      callouts.appendChild(heb);
    }

    card.appendChild(callouts);
    return card;
  }

  function buildTextoPane(ch, verses, bookmarkVerse) {
    const card = el("div", "tb-card");

    if (!verses.length) {
      const empty = el("div", "tb-empty-box");
      empty.appendChild(el("h4", "", `Texto integral de 2 Reis ${ch.cap} ainda não inserido`));
      empty.appendChild(
        el(
          "p",
          "",
          `O roteiro guiado já está completo (${ch.totalVersos} versículos organizados por seção). Quando a tradução de domínio público ou autorizada pela turma for colada em js/dados-biblia-2reis.js, todos os versículos aparecem aqui automaticamente com busca e marcador de leitura.`
        )
      );
      const goGuide = el("button", "tb-action-btn", "Voltar para Leitura Guiada");
      goGuide.type = "button";
      goGuide.addEventListener("click", () => {
        state.mode = "guia";
        saveState(state);
        render();
      });
      empty.appendChild(goGuide);
      card.appendChild(empty);
      return card;
    }

    const listEl = el("div", "tb-verses");
    const countBadge = el("span", "tb-badge", `${verses.length} vv.`);
    countBadge.setAttribute("aria-live", "polite");

    const searchRow = el("div", "tb-search-row");
    const input = el("input", "tb-search-input");
    input.type = "search";
    input.placeholder = `Buscar em 2 Reis ${ch.cap} (ex.: Jordão, sal, Naamã)…`;
    input.value = verseQuery;
    input.setAttribute("aria-label", `Buscar versículos em 2 Reis ${ch.cap}`);
    input.addEventListener("input", () => {
      verseQuery = input.value;
      renderVerseList(listEl, ch, verses, bookmarkVerse, countBadge);
    });

    searchRow.append(input, countBadge);

    if (bookmarkVerse > 0) {
      const btnJump = el("button", "tb-action-btn", `Continuar v. ${bookmarkVerse}`);
      btnJump.type = "button";
      btnJump.addEventListener("click", () => {
        let node = listEl.querySelector(`[data-tb-verse="${bookmarkVerse}"]`);
        if (!node && verseQuery.trim()) {
          verseQuery = "";
          input.value = "";
          renderVerseList(listEl, ch, verses, bookmarkVerse, countBadge);
          node = listEl.querySelector(`[data-tb-verse="${bookmarkVerse}"]`);
        }
        if (node && typeof node.scrollIntoView === "function") {
          node.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
      searchRow.appendChild(btnJump);
    }

    card.appendChild(searchRow);
    renderVerseList(listEl, ch, verses, bookmarkVerse, countBadge);
    card.appendChild(listEl);

    return card;
  }

  function renderVerseList(container, ch, verses, bookmarkVerse, countBadge) {
    container.textContent = "";
    const q = verseQuery.trim();
    const qNorm = q.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    let shown = 0;

    verses.forEach((v) => {
      if (qNorm) {
        const hay = v.texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        if (!hay.includes(qNorm) && String(v.n) !== q) return;
      }

      if (!qNorm) {
        const dividerTitle = findSectionTitleForVerse(ch, v.n);
        if (dividerTitle) {
          container.appendChild(el("div", "tb-section-divider", dividerTitle));
        }
      }

      shown += 1;
      const row = el("div", `tb-verse${bookmarkVerse === v.n ? " is-bookmarked" : ""}`);
      row.setAttribute("data-tb-verse", String(v.n));
      row.appendChild(el("span", "tb-verse-num", String(v.n)));

      const textWrap = el("div");
      const textP = el("div", "tb-verse-text");
      appendHighlightedText(textP, v.texto, q);
      textWrap.appendChild(textP);
      if (v.nota) {
        textWrap.appendChild(el("div", "tb-verse-note", v.nota));
      }
      row.appendChild(textWrap);

      const pin = el("button", "tb-verse-pin");
      pin.type = "button";
      const isMarked = bookmarkVerse === v.n;
      pin.title = isMarked ? "Remover marcador" : `Marcar onde parei (v. ${v.n})`;
      pin.setAttribute("aria-label", pin.title);
      pin.setAttribute("aria-pressed", String(isMarked));
      pin.appendChild(makeSvg(["M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"]));
      pin.addEventListener("click", () => {
        if (state.bookmarks[ch.cap] === v.n) {
          delete state.bookmarks[ch.cap];
          showStatus(`Marcador removido de 2 Rs ${ch.cap}:${v.n}.`);
        } else {
          state.bookmarks[ch.cap] = v.n;
          showStatus(`Marcado: continuar em 2 Rs ${ch.cap}:${v.n}.`);
        }
        saveState(state);
        render();
      });
      row.appendChild(pin);

      container.appendChild(row);
    });

    if (shown === 0) {
      container.appendChild(el("p", "tb-subtitle", `Nenhum versículo encontrado para "${q}".`));
    }
    countBadge.textContent = q ? `${shown}/${verses.length} vv.` : `${verses.length} vv.`;
  }

  function buildMidiaPane(ch) {
    const card = el("div", "tb-card");
    const grid = el("div", "tb-media-grid");
    const media = ch.media || {};

    const items = [
      { key: "audioLeitura", kind: "audio", fallbackTitle: `Leitura bíblica — 2 Reis ${ch.cap}` },
      { key: "audioGuia", kind: "audio", fallbackTitle: `Áudio explicativo — Cap. ${ch.cap}` },
      { key: "videoResumo", kind: "video", fallbackTitle: `Resumo em vídeo (NotebookLM) — Cap. ${ch.cap}` }
    ];

    items.forEach((item) => {
      const info = media[item.key] || {};
      const safeUrl = sanitizeMediaUrl(info.url || "");
      const mCard = el("div", "tb-media-card");
      mCard.appendChild(el("strong", "", info.titulo || item.fallbackTitle));

      if (info.duracao) {
        mCard.appendChild(el("span", "tb-badge", info.duracao));
      }

      if (!safeUrl) {
        mCard.appendChild(
          el(
            "p",
            "tb-subtitle",
            "Em preparação — quando o arquivo ou link for adicionado, ele aparece aqui sem pesar o site."
          )
        );
      } else if (item.kind === "audio") {
        const audio = document.createElement("audio");
        audio.controls = true;
        audio.preload = "none";
        audio.src = safeUrl;
        const errBox = el(
          "div",
          "tb-media-error hidden",
          "Não foi possível carregar este áudio agora (verifique sua conexão ou o arquivo)."
        );
        audio.addEventListener("error", () => errBox.classList.remove("hidden"));
        mCard.append(audio, errBox);
      } else {
        const ytId = extractYouTubeId(safeUrl);
        if (ytId) {
          mCard.appendChild(
            el("p", "tb-subtitle", "Vídeo externo (carrega somente ao tocar, economizando dados).")
          );
          const link = el("a", "tb-media-link", "Assistir no YouTube");
          link.href = `https://www.youtube.com/watch?v=${ytId}`;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          mCard.appendChild(link);
        } else {
          const video = document.createElement("video");
          video.controls = true;
          video.preload = "none";
          video.setAttribute("playsinline", "");
          video.src = safeUrl;
          const errBox = el(
            "div",
            "tb-media-error hidden",
            "Vídeo indisponível no momento (verifique sua conexão ou o arquivo)."
          );
          video.addEventListener("error", () => errBox.classList.remove("hidden"));
          mCard.append(video, errBox);
        }
      }

      grid.appendChild(mCard);
    });

    card.appendChild(grid);
    return card;
  }

  function syncButtonState(isOpen) {
    const btn = document.getElementById("btnAtlasTexto");
    if (!btn) return;
    if (btn.classList.contains("active") !== isOpen) {
      btn.classList.toggle("active", isOpen);
    }
    const desired = String(isOpen);
    if (btn.getAttribute("aria-pressed") !== desired) {
      btn.setAttribute("aria-pressed", desired);
    }
  }

  function activateTextoPane() {
    const tabTrilha = document.getElementById("tab-trilha");
    const pane = document.getElementById("atlas-texto");
    if (!tabTrilha || !pane) return;

    tabTrilha.querySelectorAll("[data-atlas]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-atlas") === "texto");
    });
    syncButtonState(true);

    tabTrilha.querySelectorAll(".atlas-pane").forEach((p) => {
      p.classList.toggle("hidden", p.id !== "atlas-texto");
    });

    if (!rootEl) render();

    const btn = document.getElementById("btnAtlasTexto");
    if (btn && typeof btn.scrollIntoView === "function") {
      btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  function hideTextoPane() {
    const pane = document.getElementById("atlas-texto");
    if (pane && !pane.classList.contains("hidden")) {
      pane.classList.add("hidden");
    }
    syncButtonState(false);
  }

  function openChapter(cap, opts) {
    if (!dataRef || !state) return;
    const caps = validCapsSet(dataRef);
    const num = Number(cap);
    if (caps.has(num)) state.cap = num;
    if (opts && VALID_MODES.includes(opts.mode)) state.mode = opts.mode;
    if (opts && Number.isFinite(Number(opts.verse))) {
      pendingScrollVerse = Math.floor(Number(opts.verse));
    }
    saveState(state);
    activateTextoPane();
    render();
  }

  function init() {
    dataRef = getData();
    mountEl = document.getElementById("atlas-texto");
    if (!mountEl || !dataRef) {
      if (mountEl) {
        mountEl.textContent = "";
        const fallback = el("div", "tb-root");
        const card = el("div", "tb-card");
        card.appendChild(
          el(
            "p",
            "tb-subtitle",
            "Dados do leitor bíblico não encontrados. Confira se js/dados-biblia-2reis.js foi carregado."
          )
        );
        fallback.appendChild(card);
        mountEl.appendChild(fallback);
      }
      return;
    }

    state = loadState(dataRef);
    render();

    const tabTrilha = document.getElementById("tab-trilha");
    if (tabTrilha) {
      tabTrilha.addEventListener(
        "click",
        (e) => {
          const target = e.target;
          if (!target || typeof target.closest !== "function") return;
          const atlasBtn = target.closest("[data-atlas]");
          if (!atlasBtn) return;

          if (atlasBtn.getAttribute("data-atlas") === "texto") {
            e.preventDefault();
            e.stopPropagation();
            activateTextoPane();
          } else {
            hideTextoPane();
          }
        },
        true
      );
    }

    if (typeof MutationObserver === "function") {
      const observer = new MutationObserver(() => {
        syncButtonState(!mountEl.classList.contains("hidden"));
      });
      observer.observe(mountEl, { attributes: true, attributeFilter: ["class"] });
    }
  }

  window.ArenaTextoBiblico = {
    openChapter,
    parseRawVerses,
    sanitizeMediaUrl,
    extractYouTubeId,
    getState: () =>
      state ? { ...state, readCaps: [...state.readCaps], bookmarks: { ...state.bookmarks } } : null
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
