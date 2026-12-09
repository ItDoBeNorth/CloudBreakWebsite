/* Cloudbreak — Play Now page. Edit PLAY in js/content.js.
   Poster lives in assets/play/ */
(function () {
  "use strict";
  const { esc, tag, media } = CB;
  const p = typeof PLAY !== "undefined" ? PLAY : {};

  const intro = document.querySelector("[data-intro]");
  if (intro) intro.innerHTML = tag(p.introPlaceholder) + esc(p.intro || "");

  document.querySelector("[data-play-cover]").innerHTML = media(p.cover, { title: "Cloudbreak poster" });

  // Optional itch.io widget (the small banner itch gives you under Distribute -> Embed game)
  if (p.itchEmbedId) {
    document.querySelector("[data-itch-widget]").innerHTML =
      '<iframe src="https://itch.io/embed/' + encodeURIComponent(p.itchEmbedId) + '?dark=true&linkback=true&link_color=b78cff" title="Cloudbreak on itch.io" loading="lazy"></iframe>';
  }

  const chips = [];
  if (p.status) chips.push('<li class="is-status">' + esc(p.status) + "</li>");
  if (p.version) chips.push("<li>" + esc(p.version) + "</li>");
  (p.platforms || []).forEach((x) => chips.push("<li>" + esc(x) + "</li>"));

  const hasItch = !!p.itchUrl;
  const panel = document.querySelector("[data-play-panel]");
  panel.innerHTML =
    (chips.length ? '<ul class="play-chips">' + chips.join("") + "</ul>" : "") +
    '<a class="btn-itch" href="' + (hasItch ? esc(p.itchUrl) : "#") + '"' +
      (hasItch ? ' target="_blank" rel="noopener"' : ' aria-disabled="true"') + ">" +
      "Play on itch.io " + CB.ICON.link + "</a>" +
    (hasItch ? "" : '<p class="play-missing">' + tag(true) + "Add your itch.io link (itchUrl) in js/content.js to switch this button on.</p>") +
    ((p.links || []).length
      ? '<div class="play-more">' + p.links.map((l) => '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>").join("") + "</div>"
      : "") +
    (p.tagline ? '<p class="play-tagline">' + esc(p.tagline) + "</p>" : "") +
    ((p.about || []).length ? '<h2 class="ui">About the game</h2>' + p.about.map((t) => '<p class="play-about">' + esc(t) + "</p>").join("") : "") +
    ((p.features || []).length
      ? '<h2 class="ui">Core features</h2><dl class="play-features">' +
        p.features.map((f) => "<div><dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>").join("") + "</dl>"
      : "") +
    ((p.notes || []).length
      ? '<h2 class="ui">What’s in this build</h2><ul class="play-notes">' +
        p.notes.map((n, i) => "<li>" + (i === 0 ? tag(p.notesPlaceholder) : "") + esc(n) + "</li>").join("") + "</ul>"
      : "") +
    (p.input || (p.controls || []).length ? '<h2 class="ui">Controls</h2>' : "") +
    (p.input ? '<p class="play-input">' + esc(p.input) + "</p>" : "") +
    ((p.controls || []).length
      ? '<table class="controls"><tbody>' +
        p.controls.map((c) => "<tr><td><kbd>" + esc(c[0]) + "</kbd></td><td>" + esc(c[1]) + "</td></tr>").join("") + "</tbody></table>"
      : "");
})();
