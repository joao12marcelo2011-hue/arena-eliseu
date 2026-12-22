(() => {
  "use strict";

  const DATA_URL = "./data/midia-eliseu.json";

  const TYPE_LABELS = {
    texto: "Texto completo",
    leitura: "Leitura em áudio",
    explicacao: "Áudio explicativo",
    video: "Resumo em vídeo"
  };

  const TYPE_CHIPS = {
    texto: "gold",
    leitura: "teal",
    explicacao: "ok",
    video: "warn"
  };

  const state = {
    loaded: false,
    loading: false,
    error: null,
    items: [],
    itemsById: new Map(),
    type: "all",
    chapter: "all",
    query: "",
    voices: [],
    tts: {
      supported: typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window,
      itemId: null,
      itemTitle: "",
      verses: [],
      verseIdx: 0,
      chunks: [],
      chunkIdx: 0,
      playing: false,
      paused: false,
      rate: (() => {
        try { return parseFloat(localStorage.getItem("ae_tts_rate")) || 1; } catch (_) { return 1; }
      })(),
      voiceURI: (() => {
        try { return localStorage.getItem("ae_tts_voice") || ""; } catch (_) { return ""; }
      })(),
      runToken: 0,
      statusEl: null,
      btnPlay: null,
      btnPause: null,
      btnStop: null,
      bodyEl: null,
      fillVoicesFn: null
    }
  };

  let els = null;

  function getEls() {
    if (els) return els;
    els = {
      countChip: document.getElementById("mediaCountChip"),
      typeFilters: document.getElementById("mediaTypeFilters"),
      chapterFilter: document.getElementById("mediaChapterFilter"),
      searchInput: document.getElementById("mediaSearch"),
      grid: document.getElementById("mediaLibraryGrid"),
      modal: document.getElementById("modalStudyText"),
      modalKicker: document.getElementById("studyTextModalKicker"),
      modalTitle: document.getElementById("studyTextModalTitle"),
      modalAudioSlot: document.getElementById("studyTextAudioSlot"),
      modalBody: document.getElementById("studyTextModalBody"),
      btnCloseModal: document.getElementById("btnCloseStudyText")
    };
    return els;
  }

  function norm(text) {
    return String(text || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  /* ==================== TTS (Texto em Áudio pt-BR) ==================== */
  function loadVoices() {
    if (!state.tts.supported) return [];
    const list = window.speechSynthesis.getVoices() || [];
    const pt = list.filter((v) => /^pt/i.test(v.lang));
    pt.sort((a, b) => {
      const aBr = /^pt[-_]BR$/i.test(a.lang) ? 0 : 1;
      const bBr = /^pt[-_]BR$/i.test(b.lang) ? 0 : 1;
      return aBr - bBr || a.name.localeCompare(b.name);
    });
    state.voices = pt.length ? pt : list;
    if (!state.tts.voiceURI && state.voices.length) {
      state.tts.voiceURI = state.voices[0].voiceURI;
    }
    return state.voices;
  }

  function getSelectedVoice() {
    const list = loadVoices();
    return list.find((v) => v.voiceURI === state.tts.voiceURI) || list[0] || null;
  }

  function splitForSpeech(text, maxLen = 210) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];
    const parts = clean.match(/[^.;:!?]+[.;:!?]*/g) || [clean];
    const out = [];
    let buf = "";
    for (const part of parts) {
      const p = part.trim();
      if (!p) continue;
      if ((buf + " " + p).trim().length <= maxLen) {
        buf = (buf + " " + p).trim();
      } else {
        if (buf) out.push(buf);
        if (p.length <= maxLen) {
          buf = p;
        } else {
          // quebra por vírgula/espaço se um período for muito longo
          const words = p.split(" ");
          let wbuf = "";
          for (const w of words) {
            if ((wbuf + " " + w).trim().length <= maxLen) {
              wbuf = (wbuf + " " + w).trim();
            } else {
              if (wbuf) out.push(wbuf);
              wbuf = w;
            }
          }
          buf = wbuf;
        }
      }
    }
    if (buf) out.push(buf);
    return out;
  }

  function setTtsStatus(msg) {
    if (state.tts.statusEl) state.tts.statusEl.textContent = msg;
  }

  function updateTtsButtons() {
    const t = state.tts;
    if (t.btnPlay) {
      t.btnPlay.disabled = t.playing && !t.paused;
      t.btnPlay.textContent = t.playing && !t.paused ? "Lendo…" : (t.paused ? "Continuar" : "Ouvir capítulo");
    }
    if (t.btnPause) {
      t.btnPause.disabled = !t.playing;
      t.btnPause.textContent = t.paused ? "Retomar" : "Pausar";
    }
    if (t.btnStop) {
      t.btnStop.disabled = !t.playing && !t.paused;
    }
  }

  function highlightVerse(vNum) {
    const body = state.tts.bodyEl;
    if (!body) return;
    body.querySelectorAll(".verse-active").forEach((n) => n.classList.remove("verse-active"));
    if (vNum == null) return;
    const target = body.querySelector(`[data-verse="${vNum}"]`);
    if (target) {
      target.classList.add("verse-active");
      try {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      } catch (_) {}
    }
  }

  function stopTts(resetStatus = true) {
    state.tts.runToken += 1;
    state.tts.playing = false;
    state.tts.paused = false;
    state.tts.verseIdx = 0;
    state.tts.chunks = [];
    state.tts.chunkIdx = 0;
    if (state.tts.supported) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    highlightVerse(null);
    updateTtsButtons();
    if (resetStatus) {
      setTtsStatus("Toque em \"Ouvir capítulo\" ou clique em qualquer versículo para começar dali.");
    }
  }

  function speakCurrentChunk(token) {
    const t = state.tts;
    if (token !== t.runToken || !t.playing) return;

    if (t.verseIdx >= t.verses.length) {
      stopTts(false);
      setTtsStatus("Leitura do capítulo concluída.");
      return;
    }

    const vObj = t.verses[t.verseIdx];
    if (!t.chunks.length) {
      const prefix = t.verseIdx === 0 && t.itemTitle ? `${t.itemTitle}. Versículo ${vObj.v}. ` : `Versículo ${vObj.v}. `;
      t.chunks = splitForSpeech(prefix + vObj.texto);
      t.chunkIdx = 0;
      highlightVerse(vObj.v);
      setTtsStatus(`Lendo versículo ${vObj.v} de ${t.verses.length}…`);
    }

    const chunk = t.chunks[t.chunkIdx];
    if (!chunk) {
      t.verseIdx += 1;
      t.chunks = [];
      speakCurrentChunk(token);
      return;
    }

    const utter = new SpeechSynthesisUtterance(chunk);
    const voice = getSelectedVoice();
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = "pt-BR";
    }
    utter.rate = t.rate;

    utter.onend = () => {
      if (token !== t.runToken || !t.playing) return;
      t.chunkIdx += 1;
      if (t.chunkIdx >= t.chunks.length) {
        t.verseIdx += 1;
        t.chunks = [];
      }
      speakCurrentChunk(token);
    };

    utter.onerror = (ev) => {
      if (token !== t.runToken) return;
      if (ev && (ev.error === "canceled" || ev.error === "interrupted")) return;
      stopTts(false);
      setTtsStatus("O navegador interrompeu a voz. Tente clicar novamente ou trocar a voz.");
    };

    try {
      window.speechSynthesis.speak(utter);
    } catch (_) {
      stopTts(false);
      setTtsStatus("Não foi possível iniciar a leitura em voz neste navegador.");
    }
  }

  function startTtsFromVerseIndex(idx) {
    const t = state.tts;
    if (!t.supported || !t.verses.length) return;
    stopTts(false);
    t.verseIdx = Math.max(0, Math.min(idx, t.verses.length - 1));
    t.chunks = [];
    t.chunkIdx = 0;
    t.playing = true;
    t.paused = false;
    const token = t.runToken;
    updateTtsButtons();
    setTimeout(() => speakCurrentChunk(token), 40);
  }

  function togglePauseTts() {
    const t = state.tts;
    if (!t.supported || !t.playing) return;
    if (t.paused) {
      t.paused = false;
      try {
        window.speechSynthesis.resume();
        // fallback para navegadores que perdem a fila ao pausar
        setTimeout(() => {
          if (t.playing && !t.paused && !window.speechSynthesis.speaking) {
            speakCurrentChunk(t.runToken);
          }
        }, 250);
      } catch (_) {}
      setTtsStatus(`Retomando no versículo ${t.verses[t.verseIdx]?.v || 1}…`);
    } else {
      t.paused = true;
      try { window.speechSynthesis.pause(); } catch (_) {}
      setTtsStatus(`Pausado no versículo ${t.verses[t.verseIdx]?.v || 1}.`);
    }
    updateTtsButtons();
  }

  function buildTtsBox(item, mp3Url, mp3Ready) {
    const box = el("div", "tts-panel");

    if (state.tts.supported && Array.isArray(item.versiculos) && item.versiculos.length) {
      const head = el("div", "btn-row");
      head.style.justifyContent = "space-between";
      head.style.marginBottom = "8px";
      head.appendChild(el("strong", "", "Texto em áudio (voz pt-BR do aparelho)"));
      const hint = el("span", "chip teal", "Sem baixar MP3");
      head.appendChild(hint);

      const controls = el("div", "tts-controls");
      const btnPlay = el("button", "btn btn-primary btn-sm", "Ouvir capítulo");
      btnPlay.type = "button";
      const btnPause = el("button", "btn btn-sm", "Pausar");
      btnPause.type = "button";
      btnPause.disabled = true;
      const btnStop = el("button", "btn btn-sm", "Parar");
      btnStop.type = "button";
      btnStop.disabled = true;

      const rateSelect = document.createElement("select");
      rateSelect.className = "tts-select";
      rateSelect.setAttribute("aria-label", "Velocidade da leitura");
      [0.8, 0.9, 1, 1.15, 1.25, 1.5].forEach((r) => {
        const opt = document.createElement("option");
        opt.value = String(r);
        opt.textContent = `${String(r).replace(".", ",")}×`;
        if (r === state.tts.rate) opt.selected = true;
        rateSelect.appendChild(opt);
      });
      rateSelect.addEventListener("change", () => {
        state.tts.rate = parseFloat(rateSelect.value) || 1;
        try { localStorage.setItem("ae_tts_rate", String(state.tts.rate)); } catch (_) {}
        if (state.tts.playing && !state.tts.paused) {
          startTtsFromVerseIndex(state.tts.verseIdx);
        }
      });

      const voiceSelect = document.createElement("select");
      voiceSelect.className = "tts-select";
      voiceSelect.setAttribute("aria-label", "Escolher voz em português");
      const fillVoices = () => {
        const voices = loadVoices();
        voiceSelect.replaceChildren();
        if (!voices.length) {
          const opt = document.createElement("option");
          opt.value = "";
          opt.textContent = "Voz padrão pt-BR";
          voiceSelect.appendChild(opt);
          return;
        }
        voices.forEach((v) => {
          const opt = document.createElement("option");
          opt.value = v.voiceURI;
          opt.textContent = `${v.name} (${v.lang})`;
          if (v.voiceURI === state.tts.voiceURI) opt.selected = true;
          voiceSelect.appendChild(opt);
        });
      };
      fillVoices();
      state.tts.fillVoicesFn = fillVoices;
      voiceSelect.addEventListener("change", () => {
        state.tts.voiceURI = voiceSelect.value;
        try { localStorage.setItem("ae_tts_voice", state.tts.voiceURI); } catch (_) {}
        if (state.tts.playing && !state.tts.paused) {
          startTtsFromVerseIndex(state.tts.verseIdx);
        }
      });

      btnPlay.addEventListener("click", () => {
        if (state.tts.paused) {
          togglePauseTts();
        } else {
          startTtsFromVerseIndex(state.tts.verseIdx || 0);
        }
      });
      btnPause.addEventListener("click", togglePauseTts);
      btnStop.addEventListener("click", () => stopTts(true));

      controls.append(btnPlay, btnPause, btnStop, rateSelect, voiceSelect);
      const status = el("p", "muted tts-status", "Toque em \"Ouvir capítulo\" ou clique em qualquer versículo para começar dali.");

      state.tts.btnPlay = btnPlay;
      state.tts.btnPause = btnPause;
      state.tts.btnStop = btnStop;
      state.tts.statusEl = status;

      box.append(head, controls, status);
    } else if (!state.tts.supported) {
      box.appendChild(el("p", "muted", "Este navegador não oferece leitura em voz nativa (Web Speech API)."));
    }

    if (mp3Url && mp3Ready) {
      const mp3Wrap = el("div", "");
      mp3Wrap.style.marginTop = "10px";
      const mp3Btn = el("button", "btn btn-teal btn-sm", "Usar áudio MP3 gravado");
      mp3Btn.type = "button";
      mp3Btn.addEventListener("click", () => {
        stopTts(false);
        const player = createMediaPlayerBox(item, mp3Url, false);
        mp3Wrap.replaceChildren(player.box);
      });
      mp3Wrap.appendChild(mp3Btn);
      box.appendChild(mp3Wrap);
    }

    return box;
  }

  /* ==================== Filtros e busca ==================== */
  function matchesChapter(item, chapter) {
    if (chapter === "all") return true;
    if (String(item.capitulo) === chapter) return true;
    if (Array.isArray(item.capitulos) && item.capitulos.map(String).includes(chapter)) return true;
    return false;
  }

  function matchesQuery(item, q) {
    if (!q) return true;
    const versesText = Array.isArray(item.versiculos)
      ? item.versiculos.map((v) => v.texto).join(" ")
      : "";
    const linked = item.textoId ? state.itemsById.get(item.textoId) : null;
    const linkedKw = linked && Array.isArray(linked.palavrasChave) ? linked.palavrasChave.join(" ") : "";
    const haystack = [
      item.titulo,
      item.resumo,
      item.referencia,
      item.tipo,
      TYPE_LABELS[item.tipo] || "",
      item.capitulo === "todos" ? "2 reis 2 3 4 5 6 7 8 9" : `2 reis ${item.capitulo}`,
      Array.isArray(item.palavrasChave) ? item.palavrasChave.join(" ") : "",
      Array.isArray(item.pontosChave) ? item.pontosChave.join(" ") : "",
      Array.isArray(item.paragrafos) ? item.paragrafos.join(" ") : "",
      linkedKw,
      versesText
    ].join(" ");
    return norm(haystack).includes(q);
  }

  function getFiltered(ignoreChapter) {
    const q = norm(state.query);
    return state.items.filter((item) => {
      if (state.type !== "all" && item.tipo !== state.type) return false;
      if (!ignoreChapter && !matchesChapter(item, state.chapter)) return false;
      return matchesQuery(item, q);
    });
  }

  function syncTypeButtons() {
    const { typeFilters } = getEls();
    if (!typeFilters) return;
    typeFilters.querySelectorAll("[data-media-type]").forEach((btn) => {
      const isActive = btn.dataset.mediaType === state.type;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function updateCount(n) {
    const { countChip } = getEls();
    if (!countChip) return;
    if (state.loading) {
      countChip.textContent = "Carregando…";
      return;
    }
    if (state.error) {
      countChip.textContent = "Erro ao carregar";
      return;
    }
    countChip.textContent = n === 1 ? "1 material" : `${n} materiais`;
  }

  /* ==================== Player Áudio/Vídeo ==================== */
  function createMediaPlayerBox(item, url, isVideo) {
    const box = el("div", "media-player-box");
    const media = document.createElement(isVideo ? "video" : "audio");
    media.controls = true;
    media.preload = "metadata";
    if (isVideo) {
      media.playsInline = true;
      media.setAttribute("playsinline", "");
      if (item.poster) media.poster = item.poster;
      media.style.width = "100%";
      media.style.borderRadius = "10px";
      media.style.background = "#000";
    } else {
      media.style.width = "100%";
    }

    const candidates = [url];
    if (item && item.urlAlternativa && item.urlAlternativa !== url) {
      candidates.push(item.urlAlternativa);
    }
    let candidateIdx = 0;
    let pendingSeek = null;

    const status = el("p", "muted", "Carregando mídia sob demanda…");
    status.style.fontSize = "0.82rem";
    status.style.margin = "6px 0 0";

    const applySeek = () => {
      if (typeof pendingSeek !== "number") return;
      const t = pendingSeek;
      pendingSeek = null;
      try {
        media.currentTime = t;
        media.play().catch(() => {});
      } catch (_) {}
    };

    media.addEventListener("loadedmetadata", () => {
      status.textContent = "Pronto para reprodução.";
      status.style.color = "";
      applySeek();
    });

    media.addEventListener("error", () => {
      if (candidateIdx + 1 < candidates.length) {
        candidateIdx += 1;
        status.textContent = `Tentando caminho alternativo: "${candidates[candidateIdx]}"…`;
        status.style.color = "";
        media.src = candidates[candidateIdx];
        media.load();
        return;
      }
      const tried = candidates.map((c) => `"${c}"`).join(" ou ");
      status.textContent = `Arquivo não encontrado em ${tried}. Suba o arquivo nesse caminho ou ajuste ./data/midia-eliseu.json.`;
      status.style.color = "var(--bad)";
    });

    media.src = candidates[0];
    box.append(media, status);
    return {
      box,
      media,
      seekTo(sec) {
        if (typeof sec !== "number") return;
        if (media.readyState >= 1) {
          try {
            media.currentTime = sec;
            media.play().catch(() => {});
          } catch (_) {}
        } else {
          pendingSeek = sec;
        }
      }
    };
  }

  /* ==================== Modal de Estudo / Leitura Guiada ==================== */
  function openStudyTextModal(item, autoStartAudio = false) {
    const dom = getEls();
    if (!dom.modal || !dom.modalTitle || !dom.modalBody || !dom.modalAudioSlot) return;

    stopTts(false);

    dom.modalKicker.textContent = `${item.referencia || `2 Reis ${item.capitulo}`} • ${TYPE_LABELS[item.tipo] || "Texto"}`;
    dom.modalTitle.textContent = item.titulo || "Texto de Estudo";
    dom.modalAudioSlot.replaceChildren();
    dom.modalBody.replaceChildren();

    const verses = Array.isArray(item.versiculos) ? item.versiculos : [];
    state.tts.itemId = item.id;
    state.tts.itemTitle = `2 Reis, capítulo ${item.capitulo}`;
    state.tts.verses = verses;
    state.tts.verseIdx = 0;
    state.tts.bodyEl = dom.modalBody;

    const leituraItem = state.items.find((x) => x.tipo === "leitura" && x.textoId === item.id);
    const mp3Ready = Boolean(leituraItem && leituraItem.disponivel);
    const mp3Url = (leituraItem && leituraItem.url) || item.audioUrl || "";
    dom.modalAudioSlot.appendChild(buildTtsBox(item, mp3Url, mp3Ready));

    if (verses.length > 0) {
      verses.forEach((vObj, idx) => {
        const p = el("p", "verse-row");
        p.dataset.verse = String(vObj.v);
        p.tabIndex = 0;
        p.setAttribute("role", "button");
        p.setAttribute("aria-label", `Ouvir a partir do versículo ${vObj.v}`);
        const num = el("span", "verse-num", String(vObj.v));
        const txt = document.createTextNode(` ${vObj.texto}`);
        p.append(num, txt);

        const jump = () => {
          if (state.tts.supported) startTtsFromVerseIndex(idx);
        };
        p.addEventListener("click", jump);
        p.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            jump();
          }
        });
        dom.modalBody.appendChild(p);
      });
    } else if (Array.isArray(item.paragrafos) && item.paragrafos.length > 0) {
      item.paragrafos.forEach((pText) => {
        dom.modalBody.appendChild(el("p", "study-paragraph", pText));
      });
    } else if (item.resumo) {
      dom.modalBody.appendChild(el("p", "study-paragraph", item.resumo));
    }

    if (Array.isArray(item.pontosChave) && item.pontosChave.length > 0) {
      const box = el("div", "hebrew-inline");
      box.style.marginTop = "14px";
      box.appendChild(el("strong", "", "Pontos-chave para prova:"));
      const ul = el("ul", "study-keylist");
      item.pontosChave.forEach((pt) => ul.appendChild(el("li", "", pt)));
      box.appendChild(ul);
      dom.modalBody.appendChild(box);
    }

    dom.modal.classList.remove("hidden");
    const sheet = dom.modal.querySelector(".modal-sheet");
    if (sheet) sheet.focus();

    if (autoStartAudio && state.tts.supported && verses.length > 0) {
      startTtsFromVerseIndex(0);
    }
  }

  function closeStudyTextModal() {
    const dom = getEls();
    if (!dom.modal) return;
    stopTts(false);
    state.tts.fillVoicesFn = null;
    dom.modal.querySelectorAll("audio, video").forEach((m) => {
      try { m.pause(); } catch (_) {}
    });
    dom.modal.classList.add("hidden");
  }

  /* ==================== Cards ==================== */
  function renderCard(item) {
    const card = el("article", "card media-card");

    const top = el("div", "btn-row");
    top.style.justifyContent = "space-between";
    top.style.marginBottom = "8px";

    const badges = el("div", "btn-row");
    badges.appendChild(el("span", `chip ${TYPE_CHIPS[item.tipo] || ""}`, TYPE_LABELS[item.tipo] || item.tipo));
    if (item.capitulo === "todos") {
      badges.appendChild(el("span", "chip", "2 Rs 2–9"));
    } else if (item.capitulo) {
      badges.appendChild(el("span", "chip", `2 Rs ${item.capitulo}`));
    }
    if (item.disponivel === false && item.tipo === "leitura" && state.tts.supported) {
      badges.appendChild(el("span", "chip teal", "Voz pronta"));
    } else if (item.disponivel === false) {
      badges.appendChild(el("span", "chip warn", "MP3 pendente"));
    }
    top.appendChild(badges);

    if (item.duracao) {
      const dur = el("span", "muted", item.duracao);
      dur.style.fontSize = "0.78rem";
      top.appendChild(dur);
    }

    const title = el("h3", "", item.titulo || "Sem título");
    title.style.margin = "4px 0 6px";

    const desc = el("p", "muted", item.resumo || "");
    desc.style.fontSize = "0.88rem";
    desc.style.margin = "0 0 12px";

    const actions = el("div", "btn-row");
    const slot = el("div", "media-slot");
    slot.style.marginTop = "10px";

    if (item.tipo === "texto") {
      const btnRead = el("button", "btn btn-primary btn-sm", "Ler capítulo");
      btnRead.type = "button";
      btnRead.addEventListener("click", () => openStudyTextModal(item, false));
      actions.appendChild(btnRead);

      if (state.tts.supported && Array.isArray(item.versiculos) && item.versiculos.length) {
        const btnListen = el("button", "btn btn-teal btn-sm", "Ouvir em áudio");
        btnListen.type = "button";
        btnListen.addEventListener("click", () => openStudyTextModal(item, true));
        actions.appendChild(btnListen);
      }
    } else if (item.tipo === "leitura") {
      const linked = item.textoId ? state.itemsById.get(item.textoId) : null;
      if (linked && state.tts.supported) {
        const btnVoice = el("button", "btn btn-primary btn-sm", "Ouvir agora (voz pt-BR)");
        btnVoice.type = "button";
        btnVoice.addEventListener("click", () => openStudyTextModal(linked, true));
        actions.appendChild(btnVoice);
      }
      if (item.url && item.disponivel) {
        const btnMp3 = el("button", "btn btn-teal btn-sm", "Tocar MP3");
        btnMp3.type = "button";
        btnMp3.addEventListener("click", () => {
          stopTts(false);
          const player = createMediaPlayerBox(item, item.url, false);
          slot.replaceChildren(player.box);
          btnMp3.disabled = true;
          btnMp3.textContent = "MP3 carregado";
        });
        actions.appendChild(btnMp3);
      } else if (!state.tts.supported) {
        slot.appendChild(el("p", "muted", `Envie o arquivo MP3 para "${item.url}".`));
      }
    } else if (item.url) {
      const isVideo = item.tipo === "video";
      let playerObj = null;

      const loadMedia = (seekTime) => {
        stopTts(false);
        if (!playerObj) {
          playerObj = createMediaPlayerBox(item, item.url, isVideo);
          slot.replaceChildren(playerObj.box);
          btnPlay.disabled = true;
          btnPlay.textContent = isVideo ? "Player carregado" : "Áudio carregado";
        }
        if (typeof seekTime === "number") {
          playerObj.seekTo(seekTime);
        }
      };

      const btnPlay = el("button", "btn btn-primary btn-sm", isVideo ? "Carregar e assistir" : "Carregar e ouvir");
      btnPlay.type = "button";
      btnPlay.addEventListener("click", () => loadMedia());
      actions.appendChild(btnPlay);

      if (isVideo && Array.isArray(item.marcadores) && item.marcadores.length) {
        const jumps = el("div", "chapter-jump-list");
        item.marcadores.forEach((m) => {
          const jb = el("button", "btn btn-sm chapter-jump-btn", m.label);
          jb.type = "button";
          jb.addEventListener("click", () => loadMedia(m.t));
          jumps.appendChild(jb);
        });
        card.append(top, title, desc, actions, slot, jumps);
        return card;
      }
    }

    card.append(top, title, desc, actions, slot);
    return card;
  }

  function render() {
    const dom = getEls();
    if (!dom.grid) return;

    syncTypeButtons();
    dom.grid.replaceChildren();

    if (state.loading) {
      updateCount(0);
      const box = el("div", "card media-empty");
      box.appendChild(el("p", "muted", "Carregando catálogo de textos, áudios e vídeos…"));
      dom.grid.appendChild(box);
      return;
    }

    if (state.error) {
      updateCount(0);
      const box = el("div", "card media-empty");
      box.appendChild(el("strong", "", "Não foi possível carregar os materiais."));
      const msg = el("p", "muted", `${state.error}. Verifique se ./data/midia-eliseu.json foi enviado e se o JSON é válido.`);
      msg.style.margin = "8px 0 12px";
      const retry = el("button", "btn btn-primary btn-sm", "Tentar novamente");
      retry.type = "button";
      retry.addEventListener("click", () => loadData(true));
      box.append(msg, retry);
      dom.grid.appendChild(box);
      return;
    }

    const filtered = getFiltered(false);
    updateCount(filtered.length);

    if (filtered.length === 0) {
      const box = el("div", "card media-empty");
      const chapterLabel = state.chapter === "all" ? "em todos os capítulos" : `em 2 Reis ${state.chapter}`;
      box.appendChild(el("strong", "", `Nenhum material encontrado ${chapterLabel}.`));

      const otherChapterMatches = state.chapter !== "all" ? getFiltered(true) : [];
      const row = el("div", "btn-row");
      row.style.marginTop = "12px";
      row.style.justifyContent = "center";

      if (otherChapterMatches.length > 0) {
        const btnAllCh = el(
          "button",
          "btn btn-primary btn-sm",
          `Ver em todos os capítulos (${otherChapterMatches.length})`
        );
        btnAllCh.type = "button";
        btnAllCh.addEventListener("click", () => {
          state.chapter = "all";
          if (dom.chapterFilter) dom.chapterFilter.value = "all";
          render();
        });
        row.appendChild(btnAllCh);
      }

      if (state.type !== "all" || state.chapter !== "all" || state.query.trim() !== "") {
        const btnReset = el("button", "btn btn-sm", "Limpar filtros");
        btnReset.type = "button";
        btnReset.addEventListener("click", () => {
          state.type = "all";
          state.chapter = "all";
          state.query = "";
          if (dom.chapterFilter) dom.chapterFilter.value = "all";
          if (dom.searchInput) dom.searchInput.value = "";
          render();
        });
        row.appendChild(btnReset);
      }

      box.appendChild(row);
      dom.grid.appendChild(box);
      return;
    }

    filtered.forEach((item) => dom.grid.appendChild(renderCard(item)));
  }

  async function loadData(force) {
    if (state.loading) return;
    if (state.loaded && !force) {
      render();
      return;
    }

    state.loading = true;
    state.error = null;
    render();

    try {
      const res = await fetch(DATA_URL, { cache: force ? "reload" : "no-cache" });
      if (!res.ok) throw new Error(`HTTP ${res.status} ao buscar ${DATA_URL}`);
      const data = await res.json();
      const itens = Array.isArray(data) ? data : (Array.isArray(data.itens) ? data.itens : null);
      if (!itens) throw new Error("Formato inválido no JSON (esperado array em \"itens\")");
      state.items = itens;
      state.itemsById = new Map(itens.map((it) => [it.id, it]));
      state.loaded = true;
    } catch (err) {
      state.error = err && err.message ? err.message : "Erro desconhecido";
    } finally {
      state.loading = false;
      render();
    }
  }

  function bindEvents() {
    const dom = getEls();
    if (!dom.grid) return;

    if (state.tts.supported) {
      loadVoices();
      window.speechSynthesis.addEventListener("voiceschanged", () => {
        loadVoices();
        if (typeof state.tts.fillVoicesFn === "function") state.tts.fillVoicesFn();
      });
    }

    if (dom.chapterFilter) {
      dom.chapterFilter.value = "all";
      state.chapter = "all";
      dom.chapterFilter.addEventListener("change", () => {
        state.chapter = dom.chapterFilter.value || "all";
        render();
      });
    }

    if (dom.typeFilters) {
      dom.typeFilters.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-media-type]");
        if (!btn) return;
        state.type = btn.dataset.mediaType || "all";
        render();
      });
    }

    if (dom.searchInput) {
      dom.searchInput.addEventListener("input", () => {
        state.query = dom.searchInput.value || "";
        render();
      });
    }

    if (dom.btnCloseModal) {
      dom.btnCloseModal.addEventListener("click", closeStudyTextModal);
    }

    if (dom.modal) {
      dom.modal.addEventListener("click", (e) => {
        if (e.target === dom.modal) closeStudyTextModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && dom.modal && !dom.modal.classList.contains("hidden")) {
        closeStudyTextModal();
      }
    });

    document.addEventListener("click", (e) => {
      const tabBtn = e.target.closest('[data-atlas="midia"]');
      if (tabBtn) loadData(false);
    });

    window.addEventListener("beforeunload", () => stopTts(false));
  }

  function init() {
    bindEvents();
    loadData(false);
  }

  window.ArenaMidia = {
    reload: () => loadData(true),
    openChapter: (capNum, autoPlay = false) => {
      const it = state.items.find((x) => x.tipo === "texto" && Number(x.capitulo) === Number(capNum));
      if (it) openStudyTextModal(it, Boolean(autoPlay));
    },
    stopTts: () => stopTts(true),
    getItems: () => state.items.slice()
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
