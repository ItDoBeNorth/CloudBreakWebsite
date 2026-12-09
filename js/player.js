/* =====================================================================
   Cloudbreak — the playlist player
   ---------------------------------------------------------------------
   One music engine for the whole site:
     · the corner player (bottom right, on every page except Music)
     · the Music page's track list and player bar
   both control the same song, so picking a track on the Music page plays
   it in the corner player too. Pages switch without reloading, so music
   keeps going while people look around.

   It pauses by itself while a video with sound plays (trailer, final
   videos, clips) and carries on afterwards.

   The songs come from MUSIC in js/content.js. Nothing to edit here.
   ===================================================================== */
CB.player = (function () {
  "use strict";
  const { esc, ICON } = CB;
  const data = typeof MUSIC !== "undefined" ? MUSIC : { tracks: [] };
  const tracks = data.tracks || [];
  const playlist = data.playlist || {};
  if (!tracks.length) return null;

  const fmt = (s) => (isFinite(s) && s > 0 ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00");
  const parseLen = (s) => { const m = /^(\d+):(\d{2})$/.exec(s || ""); return m ? +m[1] * 60 + +m[2] : 0; };

  /* ---------- Events: other parts of the site listen to the engine ---------- */
  const handlers = {};
  function on(evt, fn) {
    (handlers[evt] = handlers[evt] || []).push(fn);
    return () => { handlers[evt] = (handlers[evt] || []).filter((f) => f !== fn); };
  }
  const emit = (evt, val) => (handlers[evt] || []).slice().forEach((fn) => fn(val));

  /* ---------- State ---------- */
  let current = 0, loaded = -1, source = null, playing = false;
  let time = 0, duration = 0, volume = 0.8, shuffle = false, status = "";
  // Loop: "all" = start the playlist again after the last song, "one" = repeat the current song, "off" = stop at the end
  const LOOPS = ["all", "one", "off"];
  let repeat = LOOPS.includes(playlist.loop) ? playlist.loop : "all";
  let pausedFor = null;   // set when a video paused the music, so it can carry on after
  const lengths = tracks.map((t) => parseLen(t.length));

  // Remember where we were if the page is fully reloaded (refresh, new tab)
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem("cb-player") || "{}"); } catch (e) { saved = {}; }
  if (saved.i >= 0 && saved.i < tracks.length) current = saved.i;
  if (typeof saved.vol === "number") volume = saved.vol;
  if (typeof saved.shuffle === "boolean") shuffle = saved.shuffle;
  if (LOOPS.includes(saved.repeat)) repeat = saved.repeat;
  let lastSave = 0;
  function save(force) {
    const now = Date.now();
    if (!force && now - lastSave < 1500) return;
    lastSave = now;
    try { sessionStorage.setItem("cb-player", JSON.stringify({ i: current, t: time, playing, vol: volume, shuffle, repeat })); } catch (e) { /* ignore */ }
  }
  window.addEventListener("pagehide", () => save(true));

  /* ---------- Audio files ---------- */
  const audio = new Audio();
  audio.preload = "metadata";
  audio.volume = volume;
  let pendingSeek = 0;
  audio.addEventListener("play", () => setPlaying(true));
  audio.addEventListener("pause", () => setPlaying(false));
  audio.addEventListener("ended", () => next(true));
  audio.addEventListener("loadedmetadata", () => {
    duration = audio.duration;
    lengths[current] = audio.duration;
    emit("lengths");
    if (pendingSeek) { audio.currentTime = pendingSeek; pendingSeek = 0; }
    tick(audio.currentTime);
  });
  audio.addEventListener("timeupdate", () => { if (source === "file") tick(audio.currentTime); });
  audio.addEventListener("error", () => {
    if (source !== "file") return;
    source = null; loaded = -1;
    setPlaying(false);
    say("This track's audio file isn't there yet. Add: " + tracks[current].src);
  });

  // Work out lengths of file tracks for the lists
  tracks.forEach((t, i) => {
    if (!t.src || lengths[i]) return;
    const probe = new Audio();
    probe.preload = "metadata";
    probe.addEventListener("loadedmetadata", () => { lengths[i] = probe.duration; emit("lengths"); });
    probe.src = t.src;
  });

  /* ---------- SoundCloud ---------- */
  let sc = null, scReady = null;
  function loadSoundCloud(firstUrl) {
    if (scReady) return scReady.then((w) => ({ w, fresh: false }));
    scReady = new Promise((resolve, reject) => {
      const frame = document.createElement("iframe");
      frame.className = "sc-frame";
      frame.title = "SoundCloud player";
      frame.allow = "autoplay; encrypted-media";
      frame.setAttribute("data-persist", "");
      frame.src = "https://w.soundcloud.com/player/?url=" + encodeURIComponent(firstUrl) + "&auto_play=false&visual=false";
      document.body.appendChild(frame);
      const s = document.createElement("script");
      s.src = "https://w.soundcloud.com/player/api.js";
      s.setAttribute("data-persist", "");
      s.onload = () => {
        sc = SC.Widget(frame);
        sc.bind(SC.Widget.Events.READY, () => { sc.setVolume(volume * 100); resolve(sc); });
        sc.bind(SC.Widget.Events.PLAY, () => { if (source === "sc") setPlaying(true); });
        sc.bind(SC.Widget.Events.PAUSE, () => { if (source === "sc") setPlaying(false); });
        sc.bind(SC.Widget.Events.FINISH, () => { if (source === "sc") next(true); });
        sc.bind(SC.Widget.Events.PLAY_PROGRESS, (e) => {
          if (source !== "sc") return;
          if (!duration) sc.getDuration((d) => { duration = d / 1000; lengths[current] = duration; emit("lengths"); });
          tick(e.currentPosition / 1000);
        });
      };
      s.onerror = () => reject(new Error("SoundCloud didn't load"));
      document.body.appendChild(s);
      setTimeout(() => reject(new Error("SoundCloud timed out")), 15000);
    });
    return scReady.then((w) => ({ w, fresh: true }));
  }

  /* ---------- Core ---------- */
  function tick(t) {
    time = t;
    emit("time", { time, duration, rel: duration ? Math.min(1, time / duration) : 0 });
    save();
  }
  function say(msg) { status = msg || ""; emit("status", status); }
  function setPlaying(v) {
    if (playing === v) return;
    playing = v;
    document.documentElement.classList.toggle("cb-music-playing", v);
    emit("state", playing);
    save(true);
  }
  const stopAll = () => { audio.pause(); if (sc) sc.pause(); };

  // Show a track without starting it
  function select(i) {
    current = (i + tracks.length) % tracks.length;
    time = 0;
    duration = lengths[current] || 0;
    say("");
    emit("track", current);
    emit("time", { time: 0, duration, rel: 0 });
  }

  function play(i) {
    pausedFor = null;
    if (i !== undefined && i !== current) select(i);
    const t = tracks[current];

    if (loaded === current && source) {            // same track: carry on
      if (source === "file") audio.play().catch(() => {});
      else if (sc) sc.play();
      return;
    }

    stopAll();
    loaded = current;
    duration = lengths[current] || 0;

    if (t.src) {
      source = "file";
      audio.src = t.src;
      audio.play().catch(() => {});
    } else if (t.soundcloud) {
      source = "sc";
      say("Loading from SoundCloud…");
      const want = current;
      const start = (w) => {
        if (want !== current || source !== "sc") return;
        say("");
        if (t.index) w.skip(t.index); else w.play();
      };
      loadSoundCloud(t.soundcloud).then(({ w, fresh }) => {
        if (fresh) start(w);
        else w.load(t.soundcloud, { auto_play: false, visual: false, callback: () => { w.setVolume(volume * 100); start(w); } });
      }).catch(() => {
        scReady = null;
        if (want === current) { source = null; loaded = -1; say("SoundCloud couldn't load. Check your connection, or give this track an audio file (src) in js/content.js."); }
      });
    } else {
      source = null;
      loaded = -1;
      setPlaying(false);
      say("No audio for this track yet. Add src or soundcloud to it in js/content.js.");
    }
  }

  function pause() { pausedFor = null; stopAll(); }
  function toggle() { if (playing) pause(); else play(); }

  function step(dir, auto) {
    if (auto && repeat === "one") {                     // loop this song
      if (source === "file") { audio.currentTime = 0; audio.play().catch(() => {}); }
      else if (source === "sc" && sc) { sc.seekTo(0); sc.play(); }
      return;
    }
    if (shuffle && tracks.length > 1) {
      let n;
      do { n = Math.floor(Math.random() * tracks.length); } while (n === current);
      return play(n);
    }
    if (auto && dir > 0 && current === tracks.length - 1 && repeat === "off") { select(0); return; }   // loop off: stop at the end
    play(current + dir);
  }
  function next(auto) { step(1, auto === true); }
  function prev() { if (time > 3 && source) seek(0); else step(-1); }

  function seek(rel) {
    if (source === "file" && audio.duration) audio.currentTime = rel * audio.duration;
    else if (source === "sc" && sc && duration) sc.seekTo(rel * duration * 1000);
    tick(rel * duration);
  }

  function setVolume(v) {
    volume = Math.max(0, Math.min(1, v));
    audio.volume = volume;
    if (sc) sc.setVolume(volume * 100);
    emit("volume", volume);
    save(true);
  }
  function setShuffle(v) { shuffle = !!v; emit("shuffle", shuffle); save(true); }
  function setRepeat(v) { repeat = LOOPS.includes(v) ? v : "all"; emit("repeat", repeat); save(true); }
  // One click moves through: loop playlist -> loop song -> off
  function cycleRepeat() { setRepeat(LOOPS[(LOOPS.indexOf(repeat) + 1) % LOOPS.length]); }

  /* ---------- Pause while a video with sound plays ---------- */
  const holdFor = (who) => { if (playing) { stopAll(); pausedFor = who; } };
  const resume = () => { pausedFor = null; play(); };
  document.addEventListener("play", (e) => {
    const v = e.target;
    if (v instanceof HTMLVideoElement && !v.muted) holdFor(v);
  }, true);
  const videoStopped = (e) => { if (pausedFor && e.target === pausedFor) resume(); };
  document.addEventListener("pause", videoStopped, true);
  document.addEventListener("ended", videoStopped, true);
  document.addEventListener("cb:viewer-open", (e) => { if (e.detail && e.detail.hasMedia && e.detail.type !== "image") holdFor("viewer"); });
  document.addEventListener("cb:viewer-close", () => { if (pausedFor === "viewer" || (pausedFor && pausedFor.isConnected === false)) resume(); });
  document.addEventListener("cb:page", () => { if (pausedFor && pausedFor !== "viewer" && !pausedFor.isConnected) resume(); });

  /* ---------- Restore after a full reload ---------- */
  if (saved.i >= 0) {
    select(current);
    const t = tracks[current];
    if (t.src && saved.t > 0) {
      source = "file"; loaded = current;
      pendingSeek = saved.t;
      audio.src = t.src;
      time = saved.t;
      if (saved.playing) audio.play().catch(() => say("Press play to keep listening."));
    }
  }

  const api = {
    tracks, playlist, lengths, fmt, on, select, play, pause, toggle, next: () => next(false), prev, seek, setVolume, setShuffle, setRepeat, cycleRepeat,
    get current() { return current; },
    get playing() { return playing; },
    get time() { return time; },
    get duration() { return duration; },
    get volume() { return volume; },
    get shuffle() { return shuffle; },
    get repeat() { return repeat; },
    get status() { return status; },
  };

  /* =====================================================================
     The corner player (bottom right)
     ===================================================================== */
  const anyPlaceholder = tracks.some((t) => t.placeholder) || playlist.placeholder;
  const mini = document.createElement("aside");
  mini.className = "mini";
  mini.setAttribute("data-persist", "");
  mini.setAttribute("aria-label", "Playlist player");
  mini.innerHTML =
    '<div class="mini__panel" id="mini-panel" hidden>' +
      '<div class="mini__top">' +
        '<span class="mini__cover" data-m-art>♪</span>' +
        '<div class="mini__meta"><small>' + (anyPlaceholder ? '<span class="ph-tag">Placeholder</span>' : "") + esc(playlist.title || "Playlist") + "</small>" +
          '<b data-m-title></b><span data-m-sub></span></div>' +
        '<button class="mini__close" type="button" data-m-close aria-label="Close playlist">' + ICON.close + "</button>" +
      "</div>" +
      '<div class="mini__seek"><time data-m-now>0:00</time><input type="range" min="0" max="1000" value="0" data-m-seek aria-label="Position in track"><time data-m-total>0:00</time></div>' +
      '<div class="mini__controls">' +
        '<button type="button" data-m-shuffle aria-pressed="false" aria-label="Shuffle">' + ICON.shuffle + "</button>" +
        '<button type="button" data-m-prev aria-label="Previous track">' + ICON.prev + "</button>" +
        '<button class="mini__big" type="button" data-m-toggle aria-label="Play">' + ICON.play + ICON.pause + "</button>" +
        '<button type="button" data-m-next aria-label="Next track">' + ICON.next + "</button>" +
        '<button type="button" data-m-repeat data-repeat-mode="all" aria-pressed="true" aria-label="Loop">' + ICON.repeat + "</button>" +
        '<label class="mini__vol">' + ICON.volume + '<input type="range" min="0" max="100" data-m-vol aria-label="Volume"></label>' +
      "</div>" +
      '<p class="mini__status" data-m-status role="status"></p>' +
      '<ol class="mini__list" data-m-list></ol>' +
      '<a class="mini__more" href="music.html">Open the music page</a>' +
    "</div>" +
    '<div class="mini__bar">' +
      '<button class="mini__open" type="button" data-m-open aria-expanded="false" aria-controls="mini-panel">' +
        '<span class="mini__disc" aria-hidden="true"><span class="mini__label" data-m-art>♪</span></span>' +
        '<span class="mini__text"><b data-m-title></b><span data-m-sub></span></span>' +
      "</button>" +
      '<button class="mini__toggle" type="button" data-m-toggle aria-label="Play">' + ICON.play + ICON.pause + "</button>" +
      '<button class="mini__skip" type="button" data-m-next aria-label="Next track">' + ICON.next + "</button>" +
      '<button class="mini__chev" type="button" data-m-open aria-expanded="false" aria-controls="mini-panel" aria-label="Show playlist">' + ICON.chevron + "</button>" +
    "</div>";
  document.body.appendChild(mini);

  const $m = (s) => mini.querySelector(s);
  const $$m = (s) => [...mini.querySelectorAll(s)];
  const panel = $m(".mini__panel");
  const list = $m("[data-m-list]");

  list.innerHTML = tracks.map((t, i) =>
    '<li><button class="mini__row" type="button" data-i="' + i + '">' +
      '<span class="mini__n"><span class="n">' + (i + 1) + '</span><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span></span>' +
      '<span class="mini__t">' + esc(t.title) + "</span>" +
      '<span class="mini__len" data-m-len="' + i + '">' + (lengths[i] ? fmt(lengths[i]) : "–") + "</span>" +
    "</button></li>"
  ).join("");
  const rows = $$m(".mini__row");

  function showTrack(i) {
    const t = tracks[i];
    const art = t.image && t.image.src;
    $$m("[data-m-art]").forEach((el) => {
      el.innerHTML = "♪" + (art ? '<img src="' + esc(art) + '" alt="" data-hide-missing>' : "");
    });
    $$m("[data-m-title]").forEach((el) => { el.textContent = t.title || ""; });
    $$m("[data-m-sub]").forEach((el) => { el.textContent = "Track " + (i + 1) + " of " + tracks.length + (playlist.by ? " · " + playlist.by : ""); });
    rows.forEach((r, k) => r.setAttribute("aria-current", String(k === i)));
  }
  function showState(on) {
    mini.classList.toggle("is-playing", on);
    $$m("[data-m-toggle]").forEach((b) => b.setAttribute("aria-label", on ? "Pause" : "Play"));
    rows.forEach((r, k) => r.classList.toggle("is-playing", on && k === current));
  }
  function showTime(v) {
    const seekEl = $m("[data-m-seek]");
    seekEl.value = Math.round(v.rel * 1000);
    seekEl.style.setProperty("--p", (v.rel * 100).toFixed(2) + "%");
    $m("[data-m-now]").textContent = fmt(v.time);
    $m("[data-m-total]").textContent = fmt(v.duration);
  }
  const showLengths = () => tracks.forEach((t, i) => { const el = $m('[data-m-len="' + i + '"]'); if (el && lengths[i]) el.textContent = fmt(lengths[i]); });
  const showVol = (v) => { const el = $m("[data-m-vol]"); el.value = Math.round(v * 100); el.style.setProperty("--p", Math.round(v * 100) + "%"); };
  const showShuffle = (v) => $m("[data-m-shuffle]").setAttribute("aria-pressed", String(v));
  const showRepeat = (v) => CB.paintRepeat($m("[data-m-repeat]"), v);

  on("track", showTrack);
  on("state", showState);
  on("time", showTime);
  on("status", (msg) => { $m("[data-m-status]").textContent = msg; });
  on("lengths", showLengths);
  on("volume", showVol);
  on("shuffle", showShuffle);
  on("repeat", showRepeat);

  function setOpen(open) {
    panel.hidden = !open;
    mini.classList.toggle("is-open", open);
    $$m("[data-m-open]").forEach((b) => b.setAttribute("aria-expanded", String(open)));
    document.querySelectorAll("[data-playlist]").forEach((b) => b.setAttribute("aria-expanded", String(open)));
  }

  mini.addEventListener("click", (e) => {
    const t = (s) => e.target.closest(s);
    if (t("[data-m-open]")) return setOpen(panel.hidden);
    if (t("[data-m-close]")) return setOpen(false);
    if (t("[data-m-toggle]")) return toggle();
    if (t("[data-m-next]")) return api.next();
    if (t("[data-m-prev]")) return prev();
    if (t("[data-m-shuffle]")) return setShuffle(!shuffle);
    if (t("[data-m-repeat]")) return cycleRepeat();
    if (t(".mini__more")) return setOpen(false);
    const row = t(".mini__row");
    if (row) { const i = +row.dataset.i; if (i === current && loaded === current) toggle(); else play(i); }
  });
  $m("[data-m-seek]").addEventListener("input", (e) => seek(e.target.value / 1000));
  $m("[data-m-vol]").addEventListener("input", (e) => setVolume(e.target.value / 100));

  // "Playlist" in the nav opens the corner player (on the Music page it jumps to the list)
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-playlist]")) return;
    if (document.body.classList.contains("page-music")) {
      const list = document.querySelector(".playlist-section");
      if (list) list.scrollIntoView({ behavior: CB.reduceMotion ? "auto" : "smooth" });
      return;
    }
    setOpen(panel.hidden);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) setOpen(false); });
  // Clicking somewhere else on the page closes the open player
  document.addEventListener("pointerdown", (e) => {
    if (!panel.hidden && !mini.contains(e.target) && !e.target.closest("[data-playlist]")) setOpen(false);
  });
  document.addEventListener("cb:page", () => { if (document.body.classList.contains("page-music")) setOpen(false); });

  showTrack(current);
  showState(playing);
  showTime({ time, duration, rel: duration ? time / duration : 0 });
  showVol(volume);
  showShuffle(shuffle);
  showRepeat(repeat);

  return api;
})();
