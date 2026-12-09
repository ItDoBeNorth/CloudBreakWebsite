/* =====================================================================
   Cloudbreak — shared behaviour for every page
   nav · title font preview · clouds · placeholders · media (images,
   video, YouTube, 3D) · full-size viewer · purple string · page switching
   You don't need to edit this to add content: use js/content.js.
   ===================================================================== */
const CB = (function () {
  "use strict";

  const site = typeof SITE !== "undefined" ? SITE : {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICON = {
    play: '<svg class="icon-play" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
    pause: '<svg class="icon-pause" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    prev: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 5h2v14H6zM20 5.5v13L9.5 12z" fill="currentColor"/></svg>',
    next: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5.5v13L14.5 12z" fill="currentColor"/></svg>',
    repeat: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 7h3c4 0 6 10 10 10h3M4 17h3c1.6 0 2.8-1.6 3.9-3.6M14 9.6C15 8 16 7 17 7h3M17 4l3 3-3 3M17 14l3 3-3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    volume: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 14l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  /* ---------- Title font preview ----------
     Add ?title=metal-mania (or another name below) to any page's address to
     try a title font. It sticks while you click around; ?title=reset clears it.
     To keep one for good, change --f-title at the top of css/style.css. */
  const TITLE_FONTS = {
    "new-rocker": '"New Rocker"', "metal-mania": '"Metal Mania"', "fruktur": '"Fruktur"', "pirata-one": '"Pirata One"',
    "grenze-gotisch": '"Grenze Gotisch"', "unifrakturcook": '"UnifrakturCook"', "jim-nightshade": '"Jim Nightshade"', "eater": '"Eater"',
  };
  (function () {
    let pick = new URLSearchParams(location.search).get("title");
    try {
      if (pick === "reset") { sessionStorage.removeItem("cb-title-font"); pick = null; }
      else if (pick) sessionStorage.setItem("cb-title-font", pick);
      else pick = sessionStorage.getItem("cb-title-font");
    } catch (e) { /* storage blocked: preview just won't persist */ }
    if (pick && TITLE_FONTS[pick]) document.documentElement.style.setProperty("--f-title", TITLE_FONTS[pick] + ", serif");
  })();

  /* ---------- Page-scoped listeners ----------
     Pages switch without a full reload (so music keeps playing). Anything a
     page script hooks onto window/document goes through CB.on / CB.onLeave
     so it's removed when you move to another page. */
  const pageCleanups = [];
  function on(target, type, fn, opts) {
    target.addEventListener(type, fn, opts);
    pageCleanups.push(() => target.removeEventListener(type, fn, opts));
  }
  const onLeave = (fn) => { pageCleanups.push(fn); };
  const track = (observer) => { pageCleanups.push(() => observer.disconnect()); return observer; };
  function cleanupPage() { pageCleanups.splice(0).forEach((fn) => { try { fn(); } catch (e) { /* ignore */ } }); }

  /* ---------- Placeholders ----------
     tag(true) = the purple PLACEHOLDER tag for unwritten text.
     placeholder(m) = the striped box shown where a file will go. */
  // Paints a loop button for its mode: all / one / off
  function paintRepeat(btn, mode) {
    if (!btn) return;
    btn.dataset.repeatMode = mode;
    btn.setAttribute("aria-pressed", String(mode !== "off"));
    btn.setAttribute("aria-label", mode === "one" ? "Loop: this song" : mode === "all" ? "Loop: whole playlist" : "Loop: off");
    btn.title = btn.getAttribute("aria-label");
  }
  const tag = (on) => (on ? '<span class="ph-tag">Placeholder</span>' : "");
  const DEFAULT_LABEL = { video: "Video", youtube: "YouTube video", model: "3D model", sketchfab: "Sketchfab model" };

  function placeholder(m, dark) {
    m = m || {};
    const label = m.label || DEFAULT_LABEL[m.type] || "Image";
    let where = "";
    if (m.src) where = "Add: " + m.src;
    else if (m.type === "youtube") where = "Add the YouTube id in js/content.js";
    else if (m.type === "sketchfab") where = "Add the Sketchfab id in js/content.js";
    return (
      '<div class="ph' + (dark ? " ph--dark" : "") + '" role="img" aria-label="Placeholder: ' + esc(label) + '">' +
        '<span class="ph-tag">Placeholder</span>' +
        '<span class="ph__label">' + esc(label) + "</span>" +
        (m.size ? '<span class="ph__size">' + esc(m.size) + "</span>" : "") +
        (where ? '<span class="ph__path">' + esc(where).replace(/\//g, "/<wbr>") + "</span>" : "") +
      "</div>"
    );
  }

  const hasMedia = (m) => !!(m && (m.src || m.id));
  const phData = (m, dark) => ' data-ph="' + esc(JSON.stringify({ type: m.type, src: m.src, label: m.label, size: m.size, dark: !!dark })) + '"';

  // A file that isn't there yet (404) is swapped for its placeholder box
  document.addEventListener("error", (e) => {
    const el = e.target;
    if (!el || !el.getAttribute) return;
    if (el.hasAttribute("data-hide-missing")) { el.remove(); return; }   // small thumbnails just disappear
    if (!el.hasAttribute("data-ph")) return;
    let info = {};
    try { info = JSON.parse(el.getAttribute("data-ph")); } catch (err) { /* keep defaults */ }
    const target = el.closest(".media-btn") || el;
    const box = document.createElement("div");
    box.innerHTML = placeholder(info, info.dark);
    target.replaceWith(box.firstChild);
    document.dispatchEvent(new CustomEvent("cb:placeholder"));
  }, true);

  /* ---------- Media ---------- */
  const zoomable = [];

  function img(src, info, dark) {
    const m = Object.assign({ type: "image", src }, info || {});
    if (!src) return placeholder(m, dark);
    return '<img src="' + esc(src) + '" alt="' + esc((info && info.alt) || "") + '" loading="lazy" decoding="async"' + phData(m, dark) + ">";
  }

  function media(m, opts) {
    opts = opts || {};
    if (!hasMedia(m)) return placeholder(m, opts.dark);
    const alt = esc(m.alt || opts.title || "");
    const ph = phData(m, opts.dark);
    switch (m.type) {
      case "video":
        return '<video src="' + esc(m.src) + '"' + (m.poster ? ' poster="' + esc(m.poster) + '"' : "") +
          (opts.ambient ? " autoplay muted loop playsinline" : ' controls playsinline preload="metadata"') + ph + "></video>";
      case "youtube":
        return '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(m.id) + '?rel=0" title="' +
          esc(opts.title || "Video") + '" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      case "sketchfab":
        return '<iframe src="https://sketchfab.com/models/' + encodeURIComponent(m.id) + '/embed?autostart=0&ui_theme=dark" title="' +
          esc(opts.title || "3D model") + '" loading="lazy" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe>';
      case "model":
        loadModelViewer();
        return '<model-viewer src="' + esc(m.src) + '" alt="' + (alt || "3D model") + '" camera-controls auto-rotate ' +
          'touch-action="pan-y" shadow-intensity="1" interaction-prompt="auto"' + (m.poster ? ' poster="' + esc(m.poster) + '"' : "") + ph + "></model-viewer>";
      default: {
        const image = '<img src="' + esc(m.src) + '" alt="' + alt + '" loading="lazy" decoding="async"' + ph + ">";
        if (opts.zoom === false) return image;
        zoomable.push({ type: "image", src: m.src, alt: m.alt, title: opts.title, caption: opts.caption });
        return '<button class="media-btn" type="button" data-zoom="' + (zoomable.length - 1) + '" aria-label="View ' + (alt || "image") + ' full size">' + image + "</button>";
      }
    }
  }

  // Google's free <model-viewer>: lets people spin and zoom .glb models, like Sketchfab
  let mvLoading = false;
  function loadModelViewer() {
    if (mvLoading || customElements.get("model-viewer")) return;
    mvLoading = true;
    const s = document.createElement("script");
    s.type = "module";
    s.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js";
    s.setAttribute("data-persist", "");
    document.head.appendChild(s);
  }

  /* ---------- Full-size viewer ---------- */
  const viewer = (() => {
    const dlg = document.createElement("dialog");
    dlg.className = "viewer";
    dlg.setAttribute("aria-label", "Full-size view");
    dlg.setAttribute("data-persist", "");
    dlg.innerHTML =
      '<div class="viewer__stage"></div><div class="viewer__info"><h2></h2><p></p></div>' +
      '<button class="viewer__btn viewer__close" type="button" aria-label="Close">' + ICON.close + "</button>";
    const stage = dlg.querySelector(".viewer__stage");
    const h = dlg.querySelector("h2");
    const p = dlg.querySelector("p");
    dlg.querySelector(".viewer__close").addEventListener("click", () => dlg.close());
    stage.addEventListener("click", (e) => { if (e.target === stage) dlg.close(); });
    dlg.addEventListener("close", () => {
      stage.innerHTML = "";
      document.dispatchEvent(new CustomEvent("cb:viewer-close"));
    });

    return {
      open(item) {
        if (!dlg.isConnected) document.body.appendChild(dlg);
        const m = item || {};
        const ph = phData(m, true);
        if (!hasMedia(m)) stage.innerHTML = placeholder(m, true);
        else if (m.type === "video") stage.innerHTML = '<video src="' + esc(m.src) + '" controls autoplay playsinline' + ph + "></video>";
        else if (m.type === "youtube") stage.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(m.id) + '?autoplay=1&rel=0" title="' + esc(m.title || "Video") + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
        else stage.innerHTML = '<img src="' + esc(m.src) + '" alt="' + esc(m.alt || m.title || "") + '"' + ph + ">";
        h.textContent = m.title || "";
        p.textContent = m.caption || "";
        p.hidden = !m.caption;
        document.dispatchEvent(new CustomEvent("cb:viewer-open", { detail: { type: m.type, hasMedia: hasMedia(m) } }));
        dlg.showModal();
      },
    };
  })();

  // Clicks handled for every page (set up once)
  document.addEventListener("click", (e) => {
    const z = e.target.closest("[data-zoom]");
    if (z) return viewer.open(zoomable[+z.dataset.zoom]);

    if (e.target.closest("[data-trailer]")) {
      const t = site.trailer || {};
      return viewer.open(Object.assign({ title: t.label || "Trailer" }, t));
    }

    const menuBtn = e.target.closest(".nav__menu-btn");
    const menu = document.getElementById("mobile-menu");
    if (menuBtn && menu) return setMenu(menu.hidden);
    if (menu && !menu.hidden && e.target.closest("#mobile-menu a, #mobile-menu button")) setMenu(false);
  });

  function setMenu(open) {
    const menu = document.getElementById("mobile-menu");
    const btn = document.querySelector(".nav__menu-btn");
    if (!menu) return;
    menu.hidden = !open;
    if (btn) btn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- Header turns solid once you scroll ---------- */
  function updateHeader() {
    const header = document.querySelector("[data-header]");
    if (!header) return;
    const isHome = document.body.classList.contains("page-home");
    header.classList.toggle("is-solid", window.scrollY > (isHome ? window.innerHeight * 0.6 : 40));
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("resize", updateHeader);

  /* ---------- Clouds (CSS only, no images) ---------- */
  function rand(seed) {
    let s = seed;
    return () => ((s = (s * 16807) % 2147483647) / 2147483647);
  }

  function makeClouds() {
    document.querySelectorAll("[data-clouds]").forEach((box, k) => {
      if (box.childElementCount) return;
      const n = +box.dataset.clouds || 6;
      const r = rand(1234 + k * 99);
      let html = "";
      for (let i = 0; i < n; i++) {
        const w = 180 + r() * 380;
        const t = 90 + r() * 120;
        html +=
          '<div class="cloud" style="--w:' + w.toFixed(0) + "px;--y:" + (8 + r() * 62).toFixed(1) + "%;--o:" + (0.35 + r() * 0.45).toFixed(2) +
          ";--t:" + t.toFixed(0) + "s;--d:" + (-r() * t).toFixed(0) + "s;--b:" + (6 + r() * 10).toFixed(0) + 'px"><span></span></div>';
      }
      box.innerHTML = html;
    });
  }

  /* ---------- Things every page needs after it appears ---------- */
  function initPage() {
    document.body.style.overflow = "";
    const socials = site.socials || [];
    document.querySelectorAll("[data-footer-socials]").forEach((ul) => {
      ul.innerHTML = socials.map((s) => '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a></li>").join("");
    });
    document.querySelectorAll("[data-mobile-socials]").forEach((d) => {
      d.innerHTML = socials.map((s) => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a>").join("");
    });
    makeClouds();
    updateHeader();
  }

  /* ---------- Purple string ---------- */
  function drawStrings(board, pairs, state) {
    let svg = board.querySelector(".board__strings");
    if (!svg) {
      svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "board__strings");
      svg.setAttribute("aria-hidden", "true");
      board.appendChild(svg);
    }
    const box = board.getBoundingClientRect();
    if (!box.width) return;
    const at = (el) => { const r = el.getBoundingClientRect(); return { x: r.left - box.left, y: r.top - box.top }; };
    const pts = {};
    const pinList = [];
    const usedOut = new Set();
    board.querySelectorAll("[data-id]").forEach((item) => {
      const top = item.querySelector(".anchor:not(.anchor--out)");
      const out = item.querySelector(".anchor--out");
      if (!top) return;
      const tp = at(top);
      pts[item.dataset.id] = { in: tp, out: out ? at(out) : null };
      pinList.push(tp);
    });

    // Nothing moved since last time? Leave the string alone (so the draw-in isn't restarted)
    const key = Math.round(box.width) + "x" + Math.round(box.height) + "|" + JSON.stringify(pairs) + "|" +
      Object.values(pts).map((v) => Math.round(v.in.x) + "," + Math.round(v.in.y) + (v.out ? "," + Math.round(v.out.x) + "," + Math.round(v.out.y) : "")).join(";");
    svg.style.visibility = state && state.pending ? "hidden" : "";
    if (svg.dataset.key === key) return;
    svg.dataset.key = key;

    const f = (n) => n.toFixed(1);
    svg.setAttribute("viewBox", "0 0 " + f(box.width) + " " + f(box.height));
    let paths = "";
    pairs.forEach(([a, b], i) => {
      if (!pts[a] || !pts[b]) return;
      let A = pts[a], B = pts[b];
      // If one card sits fully below the other, run the string from the
      // upper card's bottom pin to the lower card's top pin.
      if (B.out && !(A.out && B.in.y > A.out.y + 10) && A.in.y > B.out.y + 10) { const t = A; A = B; B = t; }
      const below = !!(A.out && B.in.y > A.out.y + 10);
      const p = below ? A.out : A.in, q = B.in;
      if (below) usedOut.add(A.out);
      let d, ds;
      if (below) {
        const mid = (q.y - p.y) / 2 + 18;
        d = "M" + f(p.x) + " " + f(p.y) + " C" + f(p.x) + " " + f(p.y + mid) + " " + f(q.x) + " " + f(q.y - mid) + " " + f(q.x) + " " + f(q.y);
        ds = "M" + f(p.x + 2) + " " + f(p.y + 4) + " C" + f(p.x + 2) + " " + f(p.y + mid + 4) + " " + f(q.x + 2) + " " + f(q.y - mid + 4) + " " + f(q.x + 2) + " " + f(q.y + 4);
      } else {
        // side by side: a gentle sag between the top pins
        const dist = Math.hypot(q.x - p.x, q.y - p.y);
        const hi = p.y <= q.y ? p : q;
        const lo = hi === p ? q : p;
        let cx, cy;
        if (lo.y - hi.y < 70) { cx = (p.x + q.x) / 2; cy = (p.y + q.y) / 2 + Math.min(30, 8 + dist * 0.04); }
        else { cx = lo.x * 0.88 + hi.x * 0.12; cy = hi.y + Math.min(40, (lo.y - hi.y) * 0.12); }
        d = "M" + f(p.x) + " " + f(p.y) + " Q" + f(cx) + " " + f(cy) + " " + f(q.x) + " " + f(q.y);
        ds = "M" + f(p.x + 2) + " " + f(p.y + 4) + " Q" + f(cx + 2) + " " + f(cy + 5) + " " + f(q.x + 2) + " " + f(q.y + 4);
      }
      const delay = "--delay:" + (i * 0.14).toFixed(2) + "s";
      paths += '<path class="string-shadow" d="' + ds + '" style="' + delay + '"/><path class="string" d="' + d + '" style="' + delay + '"/>';
    });
    let pins = "";
    pinList.concat([...usedOut]).forEach((p) => {
      pins += '<circle class="pin-ring" cx="' + f(p.x) + '" cy="' + f(p.y + 1) + '" r="8"/>' +
        '<circle class="pin-head" cx="' + f(p.x) + '" cy="' + f(p.y) + '" r="6.5"/>' +
        '<circle class="pin-shine" cx="' + f(p.x - 2) + '" cy="' + f(p.y - 2.2) + '" r="1.8"/>';
    });
    svg.innerHTML = paths + pins;
    svg.querySelectorAll("path").forEach((path) => path.style.setProperty("--len", path.getTotalLength().toFixed(1)));
  }

  // Keeps strings attached as the layout changes, and plays the draw-in
  // the first time a board scrolls into view.
  function liveStrings(board, getPairs) {
    const state = { pending: false, io: null, timer: 0 };
    let raf = 0;
    const draw = () => drawStrings(board, getPairs(), state);
    const redraw = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };

    function replay() {
      if (reduceMotion) { state.pending = false; draw(); return; }
      state.pending = true;
      draw();
      if (state.io) state.io.disconnect();
      state.io = track(new IntersectionObserver((entries) => {
        if (!entries.some((en) => en.isIntersecting)) return;
        state.io.disconnect();
        state.pending = false;
        const svg = board.querySelector(".board__strings");
        if (!svg) return;
        svg.style.visibility = "";
        svg.classList.remove("is-drawing");
        void svg.getBoundingClientRect();
        svg.classList.add("is-drawing");
        clearTimeout(state.timer);
        state.timer = setTimeout(() => svg.classList.remove("is-drawing"), 5000);
      }, { threshold: 0.12 }));
      state.io.observe(board);
    }

    track(new ResizeObserver(redraw)).observe(board);
    board.addEventListener("load", redraw, true);
    board.addEventListener("loadedmetadata", redraw, true);
    on(document, "cb:placeholder", redraw);
    if (document.fonts) document.fonts.ready.then(redraw);
    return { redraw, replay };
  }

  /* ---------- Hover tilt + light ---------- */
  function tilt(el, strength, enabled) {
    if (!finePointer) return;
    const s = strength || 1;
    const ok = enabled || (() => true);
    el.addEventListener("pointermove", (e) => {
      if (!ok()) { el.classList.remove("is-hovered"); return; }
      el.classList.add("is-hovered");
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
      el.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
      el.style.setProperty("--hx", (x * 100).toFixed(1) + "%");
      el.style.setProperty("--hy", (y * 100).toFixed(1) + "%");
      if (!reduceMotion) {
        el.style.setProperty("--rx", ((0.5 - y) * 14 * s).toFixed(2) + "deg");
        el.style.setProperty("--ry", ((x - 0.5) * 18 * s).toFixed(2) + "deg");
      }
    });
    el.addEventListener("pointerleave", () => {
      el.classList.remove("is-hovered");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  }

  /* ---------- Page switching without a reload ----------
     Clicking a link to another page of the site fetches that page and swaps
     it in, so the playlist player (and anything marked data-persist) keeps
     going. If anything goes wrong it falls back to a normal page load.
     (Opening the files straight from your computer, file://, always uses
     normal page loads.) */
  const canRoute = /^https?:$/.test(location.protocol) && !!(window.fetch && window.DOMParser && history.pushState);
  let shownPath = location.pathname;
  let navToken = 0;
  if (canRoute && "scrollRestoration" in history) history.scrollRestoration = "manual";

  function loadScript(src) {
    return new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = s.onerror = resolve;
      document.body.appendChild(s);
    });
  }

  async function go(href, push, restoreY) {
    const token = ++navToken;
    let html;
    try {
      const res = await fetch(href, { credentials: "same-origin" });
      if (!res.ok) throw new Error(res.status);
      html = await res.text();
    } catch (err) {
      location.href = href;
      return;
    }
    if (token !== navToken) return;
    const doc = new DOMParser().parseFromString(html, "text/html");
    const pageScript = [...doc.querySelectorAll("script[src]")].find((s) => !s.hasAttribute("data-core"));
    const url = new URL(href, location.href);

    const swap = async () => {
      document.dispatchEvent(new CustomEvent("cb:leave"));
      cleanupPage();
      [...document.body.children].forEach((el) => { if (!el.hasAttribute("data-persist")) el.remove(); });
      const frag = document.createDocumentFragment();
      [...doc.body.children].forEach((el) => { if (el.tagName !== "SCRIPT") frag.appendChild(document.importNode(el, true)); });
      document.body.prepend(frag);
      document.body.className = doc.body.className;
      document.title = doc.title;
      if (push) history.pushState({ y: 0 }, "", url.href);
      shownPath = location.pathname;
      initPage();
      if (pageScript) await loadScript(pageScript.getAttribute("src"));
      const target = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (restoreY != null) window.scrollTo(0, restoreY);
      else if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
      updateHeader();
      const h1 = document.querySelector("h1");
      if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); }
      document.dispatchEvent(new CustomEvent("cb:page"));
    };

    if (document.startViewTransition && !reduceMotion) {
      try { await document.startViewTransition(swap).finished; } catch (e) { /* transition skipped */ }
    } else {
      await swap();
    }
  }

  if (canRoute) {
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest("a[href]");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download") || a.hasAttribute("data-reload")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (!/(\.html|\/)$/.test(url.pathname)) return;
      if (url.pathname === location.pathname && url.hash) return;   // same-page link: let the browser scroll
      e.preventDefault();
      history.replaceState(Object.assign({}, history.state, { y: window.scrollY }), "");
      go(url.href, true);
    });
    window.addEventListener("popstate", (e) => {
      if (location.pathname === shownPath) return;                    // only the #part changed
      go(location.href, false, e.state && typeof e.state.y === "number" ? e.state.y : null);
    });
  }

  initPage();

  return { esc, ICON, paintRepeat, tag, placeholder, img, media, hasMedia, viewer, liveStrings, tilt, on, onLeave, reduceMotion, finePointer, site };
})();
