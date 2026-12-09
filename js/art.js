/* Cloudbreak — art page: card deck, process on the string, final piece.
   Cards, stages and files are set in ART_CARDS in js/content.js
   (there's a copy-paste TEMPLATE at the end of that list for new cards). */
(function () {
  "use strict";
  const { esc, tag, media, img } = CB;
  const cards = typeof ART_CARDS !== "undefined" ? ART_CARDS : [];
  if (!cards.length) return;

  const FINAL_NAMES = { image: "Image", video: "Video", youtube: "Video", model: "3D model", sketchfab: "3D model" };
  const pad = (n) => String(n).padStart(2, "0");

  const deck = document.querySelector("[data-deck]");
  const holder = document.querySelector("[data-cards]");
  const countEl = document.querySelector("[data-count]");
  const nameEl = document.querySelector("[data-name]");
  const blurbEl = document.querySelector("[data-blurb]");
  const dotsEl = document.querySelector("[data-dots]");
  const processEl = document.querySelector("[data-process]");
  const processLabel = document.querySelector("[data-process-label]");
  const finalEl = document.querySelector("[data-final]");

  /* ---------- Build the cards ---------- */
  holder.outerHTML = cards.map((c, i) => {
    const finalType = FINAL_NAMES[(c.final && c.final.media && c.final.media.type) || "image"] || "Image";
    if (c.face) {
      return '<button class="gcard gcard--face" type="button" data-i="' + i + '" aria-label="' + esc(c.name) + '">' +
        '<span class="gcard__body"><img src="' + esc(c.face) + '" alt=""><span class="gcard__holo"></span><span class="gcard__glare"></span></span></button>';
    }
    return '<button class="gcard" type="button" data-i="' + i + '" aria-label="' + esc(c.name) + '">' +
      '<span class="gcard__body">' +
        '<span class="gcard__top"><span>No. ' + pad(i + 1) + "</span><b>" + esc(c.kind || "") + "</b></span>" +
        '<span class="gcard__art">' + img(c.art, { label: "Card art", size: "600 × 760" }) +
          '<span class="gcard__holo"></span></span>' +
        '<span class="gcard__name ui">' + esc(c.name) + "</span>" +
        '<span class="gcard__meta"><span>' + (c.stages || []).length + " stages</span><span>Final: " + finalType + "</span></span>" +
        '<span class="gcard__glare"></span>' +
      "</span></button>";
  }).join("");

  const cardEls = [...deck.querySelectorAll(".gcard")];
  dotsEl.innerHTML = cards.map((c, i) => '<button type="button" data-dot="' + i + '" aria-label="Card ' + (i + 1) + ": " + esc(c.name) + '"></button>').join("");
  const dots = [...dotsEl.querySelectorAll("button")];

  /* ---------- Deck state ---------- */
  let current = Math.max(0, cards.findIndex((c) => "#" + c.id === location.hash));
  const n = cards.length;
  const half = Math.floor(n / 2);

  function layout() {
    cardEls.forEach((el, i) => {
      let pos = ((i - current + n + half) % n) - half;   // wraps around so it feels endless
      if (n === 2 && i !== current) pos = 1;
      el.style.setProperty("--pos", pos);
      if (Math.abs(pos) <= 2) { el.dataset.pos = pos; delete el.dataset.far; } else { el.dataset.far = ""; delete el.dataset.pos; }
      el.tabIndex = pos === 0 ? 0 : -1;
      el.setAttribute("aria-hidden", Math.abs(pos) > 1 ? "true" : "false");
    });
    const c = cards[current];
    countEl.textContent = pad(current + 1) + " / " + pad(n) + (c.kind ? " · " + c.kind : "");
    nameEl.textContent = c.name;
    blurbEl.innerHTML = tag(c.placeholder) + esc(c.blurb || "");
    dots.forEach((d, i) => d.setAttribute("aria-current", String(i === current)));
  }

  function go(i) {
    current = (i + n) % n;
    layout();
    renderProcess();
    history.replaceState(null, "", "#" + cards[current].id);
  }

  deck.querySelector("[data-prev]").addEventListener("click", () => go(current - 1));
  deck.querySelector("[data-next]").addEventListener("click", () => go(current + 1));
  dotsEl.addEventListener("click", (e) => { const d = e.target.closest("[data-dot]"); if (d) go(+d.dataset.dot); });

  cardEls.forEach((el, i) => {
    el.addEventListener("click", () => {
      if (i === current) document.getElementById("process").scrollIntoView({ behavior: CB.reduceMotion ? "auto" : "smooth" });
      else go(i);
    });
    CB.tilt(el, 1, () => el.dataset.pos === "0");   // only the front card tilts and shines
  });

  // Links like art.html#vaya open that card
  CB.on(window, "hashchange", () => {
    const i = cards.findIndex((c) => "#" + c.id === location.hash);
    if (i >= 0 && i !== current) go(i);
  });

  CB.on(document, "keydown", (e) => {
    if (e.target.closest("input, textarea, select, dialog") || document.querySelector("dialog[open]")) return;
    if (e.key === "ArrowLeft") go(current - 1);
    if (e.key === "ArrowRight") go(current + 1);
  });

  // Swipe on phones
  let startX = null;
  deck.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") startX = e.clientX; });
  deck.addEventListener("pointerup", (e) => {
    if (startX == null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1));
  });

  /* ---------- Process + final ---------- */
  const strings = CB.liveStrings(processEl, () => {
    const ids = [...processEl.querySelectorAll("[data-id]")].map((el) => el.dataset.id);
    return ids.slice(1).map((id, i) => [ids[i], id]);
  });

  function renderProcess() {
    const c = cards[current];
    processLabel.textContent = "Card " + pad(current + 1) + " · " + c.name;

    const stages = c.stages || [];
    processEl.innerHTML = stages.length
      ? stages.map((s, i) =>
          '<article class="board__item stage' + (s.text || s.placeholder ? "" : " stage--bare") + '" data-id="s' + i + '" style="--tilt:' + (i % 2 ? 0.8 : -0.8) + 'deg">' +
            '<div class="stage__card"><span class="anchor"></span>' +
              (i < stages.length - 1 ? '<span class="anchor anchor--out"></span>' : "") +
              '<div class="stage__media">' + media(s.media, { title: s.title, caption: s.text }) + "</div>" +
              "<div>" +
                '<p class="stage__step ui">Step ' + pad(i + 1) + "</p>" +
                '<h3 class="ui">' + esc(s.title || "") + "</h3>" +
                (s.text ? "<p>" + tag(s.placeholder) + esc(s.text) + "</p>" : "") +
              "</div>" +
            "</div>" +
          "</article>"
        ).join("")
      : '<p class="process-empty">No stages yet. Add some to this card in js/content.js.</p>';

    const f = c.final || {};
    finalEl.innerHTML =
      '<div class="final__label"><h2 class="title-glow">' + esc(f.title || "Final") + "</h2>" +
        (f.text || f.placeholder ? "<p>" + tag(f.placeholder) + esc(f.text || "") + "</p>" : "") +
      "</div>" +
      '<div class="final__media">' + media(f.media, { dark: true, title: f.title, caption: f.text }) + "</div>";

    strings.replay();
  }

  layout();
  renderProcess();
})();
