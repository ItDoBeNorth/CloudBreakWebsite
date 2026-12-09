/* Cloudbreak — home page. Edit SITE and HOME in js/content.js */
(function () {
  "use strict";
  const { esc, tag, img, site } = CB;
  const home = typeof HOME !== "undefined" ? HOME : {};

  /* Background video. If the file isn't there yet, show the placeholder sky. */
  const hero = document.querySelector("[data-hero]");
  const ph = document.querySelector("[data-hero-ph]");
  const clouds = hero.querySelector("[data-hero-clouds]");
  const showPlaceholder = () => { if (ph) ph.hidden = false; if (clouds) clouds.hidden = false; };

  if (site.heroVideo) {
    const v = document.createElement("video");
    v.className = "hero__video";
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.setAttribute("aria-hidden", "true");
    if (site.heroPoster) v.poster = site.heroPoster;
    if (!CB.reduceMotion) v.autoplay = true;
    v.addEventListener("error", () => { v.remove(); showPlaceholder(); });
    v.addEventListener("loadeddata", () => { if (clouds) clouds.hidden = true; });
    v.src = site.heroVideo;
    hero.prepend(v);
  } else {
    showPlaceholder();
  }

  /* Title: typed in the title font, or a logo image */
  const title = document.querySelector("[data-hero-title]");
  if (site.logo) title.innerHTML = '<img src="' + esc(site.logo) + '" alt="' + esc(site.title || "Cloudbreak") + '">';
  else if (site.title) title.textContent = site.title;

  /* Trailer thumbnail */
  const thumb = document.querySelector("[data-trailer-thumb]");
  if (thumb) {
    thumb.innerHTML = img(site.trailerThumb, { label: "Trailer thumbnail", size: "16:9" }, true) +
      '<span class="trailer-btn__play">' + CB.ICON.play + "</span>";
  }

  /* Project blurb */
  const set = (sel, html) => { const el = document.querySelector(sel); if (el) el.innerHTML = html; };
  set("[data-home-label]", tag(home.placeholder) + esc(home.label || ""));
  set("[data-home-heading]", esc(home.heading || ""));
  set("[data-home-text]", esc(home.text || ""));
  set("[data-home-cards]", (home.cards || []).slice(0, 2).map((c) =>
    '<div class="tilt-card">' + img(c.src, { label: c.label, size: c.size }) + "</div>"
  ).join(""));

  /* Scrolling strip of the title */
  set("[data-marquee]", new Array(16).fill("<span>" + esc(site.title || "Cloudbreak") + "</span>").join(""));
})();
