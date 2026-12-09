/* Cloudbreak — music page: the full playlist view.
   It controls the same music engine as the corner player (js/player.js),
   so the song keeps playing when you go to another page.
   Edit MUSIC in js/content.js. Files go in assets/music/ */
(function () {
  "use strict";
  const { esc, tag, media, img } = CB;
  const P = CB.player;
  const data = typeof MUSIC !== "undefined" ? MUSIC : { tracks: [] };
  const pl = data.playlist || {};

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, "0");

  const intro = $("[data-intro]");
  if (intro) intro.innerHTML = tag(data.introPlaceholder) + esc(data.intro || "");
  if (!P) return;
  const tracks = P.tracks;

  /* ---------- Playlist header ---------- */
  $("[data-pl-cover]").innerHTML = img(pl.cover, { label: "Playlist cover", size: "1000 × 1000" });
  $("[data-pl-title]").textContent = pl.title || "Soundtrack";
  function paintMeta() {
    const total = P.lengths.reduce((a, b) => a + (b || 0), 0);
    $("[data-pl-meta]").innerHTML = tag(pl.placeholder) + esc([pl.by ? "by " + pl.by : "", tracks.length + " tracks", total >= 60 ? Math.round(total / 60) + " min" : ""].filter(Boolean).join(" · "));
  }

  /* ---------- Track rows ---------- */
  const list = $("[data-tracklist]");
  list.innerHTML = tracks.map((t, i) => {
    const art = t.image && t.image.src;
    return "<li>" +
      '<button class="pl-row" type="button" data-i="' + i + '">' +
        '<span class="pl-num"><span class="n">' + (i + 1) + "</span>" + CB.ICON.play + '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span></span>' +
        '<span class="pl-thumb" aria-hidden="true">♪' + (art ? '<img src="' + esc(art) + '" alt="" loading="lazy" data-hide-missing>' : "") + "</span>" +
        '<span class="pl-text"><span class="pl-title-row">' + esc(t.title) + '</span><span class="pl-sub">' + esc(t.summary || "") + "</span></span>" +
        '<span class="pl-len" data-len="' + i + '">–</span>' +
      "</button>" +
    "</li>";
  }).join("");
  const rows = $$(".pl-row");

  function paintLengths() {
    tracks.forEach((t, i) => { if (P.lengths[i]) list.querySelector('[data-len="' + i + '"]').textContent = P.fmt(P.lengths[i]); });
    paintMeta();
  }

  /* ---------- Now playing + player bar ---------- */
  function show(i) {
    const t = tracks[i];
    rows.forEach((r, k) => r.setAttribute("aria-current", String(k === i)));

    const art = $("[data-np-art]");
    art.classList.remove("is-swapping");
    art.innerHTML = media(t.image, { zoom: false, title: t.title });
    void art.offsetWidth;
    art.classList.add("is-swapping");

    $("[data-np-num]").textContent = "Track " + pad(i + 1);
    $("[data-np-title]").textContent = t.title || "";
    const where = $("[data-np-where]");
    where.textContent = t.summary || "";
    where.hidden = !t.summary;
    const desc = $("[data-np-desc]");
    desc.hidden = data.showDescriptions === false || !t.description;   // switched off in content.js
    desc.innerHTML = tag(t.placeholder) + esc(t.description || "");

    $("[data-pb-thumb]").innerHTML = "♪" + (t.image && t.image.src ? '<img src="' + esc(t.image.src) + '" alt="" data-hide-missing>' : "");
    $("[data-pb-title]").textContent = t.title || "";
    $("[data-pb-sub]").textContent = pl.by || pl.title || "";
  }

  function setPlaying(on) {
    [$("[data-np]"), $("[data-player]"), $("[data-play-all]")].forEach((el) => el.classList.toggle("is-playing", on));
    $$("[data-toggle], [data-play-all]").forEach((b) => b.setAttribute("aria-label", on ? "Pause" : "Play"));
    rows.forEach((r, i) => r.classList.toggle("is-playing", on && i === P.current));
  }

  const seek = $("[data-seek]");
  function paint(v) {
    seek.value = Math.round(v.rel * 1000);
    seek.style.setProperty("--p", (v.rel * 100).toFixed(2) + "%");
    $("[data-time-now]").textContent = P.fmt(v.time);
    $("[data-time-total]").textContent = P.fmt(v.duration);
  }

  const vol = $("[data-volume]");
  const paintVol = (v) => { vol.value = Math.round(v * 100); vol.style.setProperty("--p", Math.round(v * 100) + "%"); };
  const paintShuffle = (v) => $$("[data-shuffle]").forEach((b) => b.setAttribute("aria-pressed", String(v)));
  const paintRepeat = (v) => $$("[data-repeat]").forEach((b) => CB.paintRepeat(b, v));
  const say = (msg) => { $("[data-np-status]").textContent = msg || ""; };

  // Listen to the engine while this page is open
  CB.onLeave(P.on("track", (i) => { show(i); setPlaying(P.playing); }));
  CB.onLeave(P.on("state", setPlaying));
  CB.onLeave(P.on("time", paint));
  CB.onLeave(P.on("status", say));
  CB.onLeave(P.on("lengths", paintLengths));
  CB.onLeave(P.on("volume", paintVol));
  CB.onLeave(P.on("shuffle", paintShuffle));
  CB.onLeave(P.on("repeat", paintRepeat));

  /* ---------- Controls ---------- */
  list.addEventListener("click", (e) => {
    const r = e.target.closest(".pl-row");
    if (!r) return;
    const i = +r.dataset.i;
    if (i === P.current) P.toggle(); else P.play(i);
  });
  $("[data-play-all]").addEventListener("click", () => P.toggle());
  $$("[data-toggle]").forEach((b) => b.addEventListener("click", () => P.toggle()));
  $("[data-player] [data-prev]").addEventListener("click", () => P.prev());
  $("[data-player] [data-next]").addEventListener("click", () => P.next());
  $$("[data-shuffle]").forEach((b) => b.addEventListener("click", () => P.setShuffle(!P.shuffle)));
  $$("[data-repeat]").forEach((b) => b.addEventListener("click", () => P.cycleRepeat()));
  seek.addEventListener("input", () => P.seek(seek.value / 1000));
  vol.addEventListener("input", () => P.setVolume(vol.value / 100));

  /* ---------- Start from wherever the music already is ---------- */
  show(P.current);
  setPlaying(P.playing);
  paint({ time: P.time, duration: P.duration, rel: P.duration ? P.time / P.duration : 0 });
  paintLengths();
  paintVol(P.volume);
  paintShuffle(P.shuffle);
  paintRepeat(P.repeat);
  say(P.status);
})();
