/* =====================================================================
   Arena Eliseu v8.2 — Micro-módulo de Animações e Correções de UI
   Arquivo: ui-motion-arena-v8.2.js
   Zero dependências. Expõe window.ArenaMotion.
   ===================================================================== */
(function (global) {
  "use strict";

  const APP_VERSION = "8.2";
  const CACHE_VERSION = "arena-eliseu-v8.2";

  const reducedMotion = () =>
    global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function forceReflow(el) {
    if (el) void el.offsetWidth;
  }

  /* 1. Normalização de IDs (0012 → Q012, mantendo Q178, S01, C01) */
  function normalizeQuestionId(raw) {
    const s = String(raw || "").trim();
    if (/^[QSC]\d+$/i.test(s)) return s.toUpperCase();
    if (/^\d+$/.test(s)) return "Q" + s.padStart(3, "0");
    return s;
  }

  /* 2. Badge de Erros com limite "99+" e micro-animação ao mudar */
  function formatBadge(el, count) {
    if (!el) return;
    const n = Math.max(0, Number(count) || 0);
    const label = n === 0 ? "" : n > 99 ? "99+" : String(n);
    const changed = el.textContent.trim() !== label;

    el.textContent = label;
    el.classList.toggle("is-empty", n === 0);
    el.setAttribute("aria-label", n === 0 ? "Sem erros pendentes" : `${n} erros no caderno`);

    if (changed && n > 0 && !reducedMotion()) {
      el.classList.remove("is-pop");
      forceReflow(el);
      el.classList.add("is-pop");
    }
  }

  function observeBadges(selector) {
    const nodes = document.querySelectorAll(selector);
    nodes.forEach((node) => {
      const sanitize = () => {
        const raw = node.textContent.trim();
        if (!raw) return;
        const num = parseInt(raw.replace(/\D+/g, ""), 10);
        if (!Number.isNaN(num)) {
          const target = num === 0 ? "" : num > 99 ? "99+" : String(num);
          if (raw !== target) {
            node.textContent = target;
            node.classList.toggle("is-empty", num === 0);
          }
        }
      };
      sanitize();
      const obs = new MutationObserver(sanitize);
      obs.observe(node, { childList: true, characterData: true, subtree: true });
    });
  }

  /* 3. Flashcards: 3D Flip + Saída lateral + Entrada do baralho */
  function toggleFlip(flashcardEl) {
    if (!flashcardEl) return false;
    return flashcardEl.classList.toggle("is-flipped");
  }

  function resetFlip(flashcardEl) {
    if (!flashcardEl) return;
    flashcardEl.classList.remove("is-flipped");
  }

  function transitionCard(moverEl, opts) {
    const {
      direction = "left",      // "left" | "right" | "up"
      enterFrom = "back",      // "back" | "left" | "right"
      stageEl = null,
      flashcardEl = null,
      onSwap = null
    } = opts || {};

    if (!moverEl) {
      if (typeof onSwap === "function") onSwap();
      return;
    }

    const exitClass =
      direction === "right" ? "ae-exit-right"
      : direction === "up" ? "ae-exit-up"
      : "ae-exit-left";

    const enterClass =
      enterFrom === "left" ? "ae-enter-from-left"
      : enterFrom === "right" ? "ae-enter-from-right"
      : "ae-enter-from-back";

    if (reducedMotion()) {
      if (flashcardEl) resetFlip(flashcardEl);
      if (typeof onSwap === "function") onSwap();
      return;
    }

    if (moverEl.dataset.animating === "1") return;
    moverEl.dataset.animating = "1";

    moverEl.classList.remove(
      "ae-exit-left", "ae-exit-right", "ae-exit-up",
      "ae-enter-from-back", "ae-enter-from-left", "ae-enter-from-right"
    );
    moverEl.style.transform = "";
    moverEl.style.opacity = "";
    moverEl.style.setProperty("--ae-stamp-l", "0");
    moverEl.style.setProperty("--ae-stamp-r", "0");

    if (stageEl) stageEl.classList.add("is-advancing");
    moverEl.classList.add(exitClass);

    let swapped = false;
    const finishExit = () => {
      if (swapped) return;
      swapped = true;

      if (flashcardEl) resetFlip(flashcardEl);
      if (typeof onSwap === "function") onSwap();

      moverEl.classList.remove(exitClass);
      forceReflow(moverEl);
      moverEl.classList.add(enterClass);

      if (stageEl) stageEl.classList.remove("is-advancing");

      setTimeout(() => {
        moverEl.classList.remove(enterClass);
        moverEl.dataset.animating = "0";
      }, 380);
    };

    moverEl.addEventListener("animationend", finishExit, { once: true });
    setTimeout(finishExit, 400);
  }

  /* 4. Gesto real de arrastar o card para o lado (celular/tablet/mouse) */
  function attachSwipeGesture(moverEl, handlers) {
    if (!moverEl) return () => {};
    const {
      threshold = 88,
      onSwipeLeft = null,
      onSwipeRight = null,
      onTap = null
    } = handlers || {};

    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let deltaX = 0;
    let moved = false;
    let axisLocked = null;

    const resetVisual = () => {
      moverEl.classList.remove("is-dragging");
      moverEl.style.transition = "transform 260ms cubic-bezier(0.34,1.56,0.64,1)";
      moverEl.style.transform = "";
      moverEl.style.setProperty("--ae-stamp-l", "0");
      moverEl.style.setProperty("--ae-stamp-r", "0");
      setTimeout(() => { moverEl.style.transition = ""; }, 270);
    };

    const onDown = (e) => {
      if (moverEl.dataset.animating === "1") return;
      if (e.target.closest("button, a, input, select, textarea")) return;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      deltaX = 0;
      moved = false;
      axisLocked = null;
      moverEl.setPointerCapture && moverEl.setPointerCapture(pointerId);
    };

    const onMove = (e) => {
      if (e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!axisLocked && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
        axisLocked = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
      }
      if (axisLocked !== "x") return;

      moved = true;
      deltaX = dx;
      moverEl.classList.add("is-dragging");
      const rot = Math.max(-14, Math.min(14, dx * 0.06));
      moverEl.style.transform = `translate3d(${dx}px, ${Math.abs(dx) * 0.05}px, 0) rotate(${rot}deg)`;

      const progress = Math.min(1, Math.abs(dx) / threshold);
      if (dx < 0) {
        moverEl.style.setProperty("--ae-stamp-l", String(progress));
        moverEl.style.setProperty("--ae-stamp-r", "0");
      } else {
        moverEl.style.setProperty("--ae-stamp-r", String(progress));
        moverEl.style.setProperty("--ae-stamp-l", "0");
      }
    };

    const onUp = (e) => {
      if (e.pointerId !== pointerId) return;
      pointerId = null;

      if (!moved && Math.abs(e.clientX - startX) < 8 && Math.abs(e.clientY - startY) < 8) {
        if (typeof onTap === "function") onTap();
        return;
      }

      if (axisLocked === "x" && Math.abs(deltaX) >= threshold) {
        moverEl.classList.remove("is-dragging");
        if (deltaX < 0 && typeof onSwipeLeft === "function") {
          onSwipeLeft();
          return;
        }
        if (deltaX > 0 && typeof onSwipeRight === "function") {
          onSwipeRight();
          return;
        }
      }

      resetVisual();
    };

    moverEl.addEventListener("pointerdown", onDown);
    moverEl.addEventListener("pointermove", onMove);
    moverEl.addEventListener("pointerup", onUp);
    moverEl.addEventListener("pointercancel", onUp);

    return () => {
      moverEl.removeEventListener("pointerdown", onDown);
      moverEl.removeEventListener("pointermove", onMove);
      moverEl.removeEventListener("pointerup", onUp);
      moverEl.removeEventListener("pointercancel", onUp);
    };
  }

  /* 5. Feedback de Quiz / Jogos / Resposta Curta */
  function feedback(el, kind) {
    if (!el) return;
    const cls = kind === "correct" ? "ae-is-correct" : "ae-is-wrong";
    el.classList.remove("ae-is-correct", "ae-is-wrong");
    forceReflow(el);
    el.classList.add(cls);
  }

  function lockTemporarily(containerEl, ms) {
    if (!containerEl) return;
    containerEl.classList.add("ae-anim-lock");
    setTimeout(() => containerEl.classList.remove("ae-anim-lock"), ms || 380);
  }

  function animateQuestion(containerEl, dir) {
    if (!containerEl || reducedMotion()) return;
    const cls = dir === "prev" ? "ae-question-prev" : "ae-question-next";
    containerEl.classList.remove("ae-question-prev", "ae-question-next");
    forceReflow(containerEl);
    containerEl.classList.add(cls);
  }

  /* 6. Toast & Banner de Nível não-bloqueante */
  function getToastHost() {
    let host = document.querySelector(".ae-toast-host");
    if (!host) {
      host = document.createElement("div");
      host.className = "ae-toast-host";
      host.setAttribute("aria-live", "polite");
      document.body.appendChild(host);
    }
    return host;
  }

  function toast(message, type, ms) {
    const host = getToastHost();
    const el = document.createElement("div");
    el.className = "ae-toast" + (type === "ok" ? " is-ok" : type === "err" ? " is-err" : "");
    el.textContent = message;
    host.appendChild(el);

    setTimeout(() => {
      el.classList.add("is-out");
      setTimeout(() => el.remove(), 240);
    }, ms || 2200);
  }

  function levelBanner(title, subtitle) {
    let banner = document.querySelector(".ae-level-banner");
    if (!banner) {
      banner = document.createElement("div");
      banner.className = "ae-level-banner";
      banner.setAttribute("role", "status");
      banner.innerHTML =
        '<div style="font-size:1.35rem" aria-hidden="true">★</div>' +
        '<div><div class="ae-lb-title" style="font-weight:800;font-size:.9rem"></div>' +
        '<div class="ae-lb-sub" style="font-size:.76rem;opacity:.92"></div></div>';
      document.body.appendChild(banner);
    }
    banner.querySelector(".ae-lb-title").textContent = title;
    banner.querySelector(".ae-lb-sub").textContent = subtitle || "";
    banner.classList.add("is-show");
    clearTimeout(banner._hideTimer);
    banner._hideTimer = setTimeout(() => banner.classList.remove("is-show"), 2900);
  }

  /* 7. Converte tabelas comparativas automaticamente para cards no mobile */
  function applyResponsiveTableLabels(root) {
    const scope = root || document;
    scope.querySelectorAll("table.ae-compare-table").forEach((table) => {
      const headers = Array.from(table.querySelectorAll("thead th")).map((th) =>
        th.textContent.trim()
      );
      table.querySelectorAll("tbody tr").forEach((row) => {
        row.querySelectorAll("td").forEach((td, i) => {
          if (!td.getAttribute("data-label") && headers[i]) {
            td.setAttribute("data-label", headers[i]);
          }
        });
      });
    });
  }

  /* 8. Popover de tipografia (Aa) no header mobile */
  function initTypographyMenu(btnEl, menuEl) {
    if (!btnEl || !menuEl) return;
    const close = () => {
      menuEl.classList.remove("is-open");
      btnEl.setAttribute("aria-expanded", "false");
    };
    btnEl.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = menuEl.classList.toggle("is-open");
      btnEl.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (e) => {
      if (!menuEl.contains(e.target) && e.target !== btnEl) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  global.ArenaMotion = {
    version: APP_VERSION,
    cacheVersion: CACHE_VERSION,
    normalizeQuestionId,
    formatBadge,
    observeBadges,
    toggleFlip,
    resetFlip,
    transitionCard,
    attachSwipeGesture,
    feedback,
    lockTemporarily,
    animateQuestion,
    toast,
    levelBanner,
    applyResponsiveTableLabels,
    initTypographyMenu
  };
})(window);
