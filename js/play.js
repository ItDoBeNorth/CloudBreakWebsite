/* CloudBreak — Play Now page. Edit PLAY in js/content.js.
   Cover image goes in assets/play/ */
(function () {
  "use strict";
  const { esc, tag, media } = CB;
  const p = typeof PLAY !== "undefined" ? PLAY : {};

  const intro = document.querySelector("[data-intro]");
  if (intro) intro.innerHTML = tag(p.introPlaceholder) + esc(p.intro || "");

  document.querySelector("[data-play-cover]").innerHTML = media(p.cover, { zoom: false, title: "CloudBreak" });

  // Optional itch.io widget (the small banner itch gives you under Distribute -> Embed game)
  if (p.itchEmbedId) {
    document.querySelector("[data-itch-widget]").innerHTML =
      '<iframe src="https://itch.io/embed/' + encodeURIComponent(p.itchEmbedId) + '?dark=true&linkback=true&link_color=b78cff" title="CloudBreak on itch.io" loading="lazy"></iframe>';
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
    ((p.notes || []).length
      ? '<h2 class="ui">What’s in this build</h2><ul class="play-notes">' +
        p.notes.map((n, i) => "<li>" + (i === 0 ? tag(p.notesPlaceholder) : "") + esc(n) + "</li>").join("") + "</ul>"
      : "") +
    ((p.controls || []).length
      ? '<h2 class="ui">Controls' + (p.controlsPlaceholder ? ' <span class="ph-tag">Placeholder</span>' : "") + '</h2><table class="controls"><tbody>' +
        p.controls.map((c) => "<tr><td><kbd>" + esc(c[0]) + "</kbd></td><td>" + esc(c[1]) + "</td></tr>").join("") + "</tbody></table>"
      : "");
})();
