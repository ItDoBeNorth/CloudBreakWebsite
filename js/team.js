/* CloudBreak — About the Team page. Edit TEAM in js/content.js.
   Photos go in assets/team/ */
(function () {
  "use strict";
  const { esc, tag, img } = CB;
  const data = typeof TEAM !== "undefined" ? TEAM : { members: [] };

  const intro = document.querySelector("[data-intro]");
  if (intro) intro.innerHTML = tag(data.introPlaceholder) + esc(data.intro || "");

  const grid = document.querySelector("[data-team]");
  grid.innerHTML = (data.members || []).map((m, i) =>
    '<article class="member">' +
      '<span class="member__no">' + String(i + 1).padStart(2, "0") + "</span>" +
      '<div class="member__photo">' + img(m.photo, { label: "Photo or portrait", size: "800 × 800", alt: m.name }) + "</div>" +
      '<h2 class="ui">' + esc(m.name) + "</h2>" +
      (m.role ? '<span class="member__role">' + esc(m.role) + "</span>" : "") +
      "<p>" + tag(m.placeholder) + esc(m.bio || "") + "</p>" +
      ((m.links || []).length
        ? '<div class="member__links">' + m.links.map((l) =>
            '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + CB.ICON.link + "</a>").join("") + "</div>"
        : "") +
      '<span class="gcard__glare" aria-hidden="true"></span>' +
    "</article>"
  ).join("");

  grid.querySelectorAll(".member").forEach((el) => CB.tilt(el, 0.5));
})();
