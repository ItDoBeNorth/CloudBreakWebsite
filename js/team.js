/* Cloudbreak — About the Team page. Edit TEAM in js/content.js. */
(function () {
  "use strict";
  const { esc, tag } = CB;
  const data = typeof TEAM !== "undefined" ? TEAM : { members: [] };

  const intro = document.querySelector("[data-intro]");
  if (intro) intro.innerHTML = tag(data.introPlaceholder) + esc(data.intro || "");

  const grid = document.querySelector("[data-team]");
  grid.innerHTML = (data.members || []).map((m, i) => {
    // "Lead Artist and Programmer" -> two tags
    const roles = String(m.role || "").split(/\s+and\s+/i).filter(Boolean);
    return '<article class="member">' +
      '<span class="member__no">' + String(i + 1).padStart(2, "0") + "</span>" +
      '<h2 class="ui">' + esc(m.name) + "</h2>" +
      (roles.length ? '<ul class="member__roles">' + roles.map((r) => "<li>" + esc(r) + "</li>").join("") + "</ul>" : "") +
      (m.bio ? "<p>" + tag(m.placeholder) + esc(m.bio) + "</p>" : "") +
      ((m.links || []).length
        ? '<div class="member__links">' + m.links.map((l) =>
            '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + CB.ICON.link + "</a>").join("") + "</div>"
        : "") +
      '<span class="gcard__glare" aria-hidden="true"></span>' +
    "</article>";
  }).join("");

  grid.querySelectorAll(".member").forEach((el) => CB.tilt(el, 0.5));

  const tools = document.querySelector("[data-tools]");
  if (tools && (data.tools || []).length) {
    tools.innerHTML = '<h2 class="ui">Built with</h2><ul>' + data.tools.map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul>";
  }
})();
