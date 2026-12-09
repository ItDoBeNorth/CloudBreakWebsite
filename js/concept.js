/* Cloudbreak — Concept page: one or more pinboards tied with purple string.
   Edit CONCEPT in js/content.js (there are copy-paste templates there).
   Pictures go in assets/concept/ */
(function () {
  "use strict";
  const { esc, tag, media } = CB;
  const data = typeof CONCEPT !== "undefined" ? CONCEPT : {};

  const intro = document.querySelector("[data-intro]");
  if (intro) intro.innerHTML = tag(data.introPlaceholder) + esc(data.intro || "");

  // Older single-board setups (items + links at the top level) still work
  const boards = data.boards || [{ title: "", items: data.items || [], links: data.links }];

  // A loose, hand-pinned look: each item gets a small tilt and nudge unless content.js sets one
  const TILTS = [-2.2, 1.6, -0.9, 2.4, -1.5, 1.1, -2.6, 0.8];
  const NUDGES = [0, 46, 12, 70, 24, -6, 40, 10];

  function itemHTML(it, i) {
    const style = "--span:" + (it.width || 4) +
      (it.start ? ";--start:" + it.start : "") +
      ";--tilt:" + (it.tilt != null ? it.tilt : TILTS[i % TILTS.length]) + "deg" +
      ";--nudge:" + (it.nudge != null ? it.nudge : NUDGES[i % NUDGES.length]) + "px";
    // Pin spots: top of the card, and the bottom (used when the string runs to a card below)
    const anchors = '<span class="anchor"></span><span class="anchor anchor--out"></span>';
    // Optional sticker stuck on a corner of the card
    const st = it.sticker;
    const sticker = st && st.src
      ? '<img class="sticker sticker--' + esc(st.corner || "top-right") + '" src="' + esc(st.src) + '" alt="" data-hide-missing' +
        ' style="--size:' + (st.size || 72) + "px;--st-tilt:" + (st.tilt != null ? st.tilt : 12) + 'deg">'
      : "";

    if (it.type === "note") {
      return '<article class="board__item" data-id="' + esc(it.id) + '" style="' + style + '">' +
        '<div class="note">' + anchors + sticker +
          (it.title ? '<h3 class="ui">' + esc(it.title) + "</h3>" : "") +
          "<p>" + tag(it.placeholder) + esc(it.text || "") + "</p>" +
        "</div></article>";
    }
    // Anything else is a pinned picture: image, gif, video, YouTube or 3D model
    return '<figure class="board__item" data-id="' + esc(it.id) + '" style="' + style + '">' +
      '<div class="polaroid">' + anchors + sticker +
        '<div class="polaroid__media"' + (it.ratio ? ' style="aspect-ratio:' + esc(it.ratio) + '"' : "") + ">" + media(it.media, { title: it.caption, caption: it.caption }) + "</div>" +
        (it.caption ? "<figcaption>" + tag(it.placeholder) + esc(it.caption) + "</figcaption>" : "") +
      "</div></figure>";
  }

  const holder = document.querySelector("[data-concept-boards]");
  if (!holder) return;

  holder.innerHTML = boards.map((b, n) =>
    '<section class="concept-board">' +
      (b.title || b.text
        ? '<div class="process-head">' +
            (boards.length > 1 ? "<p>Board " + String(n + 1).padStart(2, "0") + "</p>" : "") +
            (b.title ? "<h2>" + esc(b.title) + "</h2>" : "") +
            (b.text ? '<p class="concept-board__text">' + tag(b.placeholder) + esc(b.text) + "</p>" : "") +
          "</div>"
        : "") +
      '<div class="board" data-board="' + n + '">' + (b.items || []).map(itemHTML).join("") + "</div>" +
    "</section>"
  ).join("");

  // On phones each board is one column, so the string just runs card to card in order
  const oneColumn = window.matchMedia("(max-width: 700px)");

  boards.forEach((b, n) => {
    const el = holder.querySelector('[data-board="' + n + '"]');
    const items = b.items || [];
    const sequence = items.slice(1).map((it, i) => [items[i].id, it.id]);
    const links = b.links && b.links.length ? b.links : sequence;     // no links listed = tie them in order
    const strings = CB.liveStrings(el, () => (oneColumn.matches ? sequence : links));
    CB.on(oneColumn, "change", () => strings.redraw());
    strings.replay();
  });
})();
