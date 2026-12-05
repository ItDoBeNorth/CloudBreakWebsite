/* =====================================================================
   CLOUDBREAK — CONTENT FILE
   ---------------------------------------------------------------------
   Everything on the site lives in this one file: text, art, gifs, videos,
   3D models, music, team and itch.io links.

   CONTENTS (search for the name in CAPITALS to jump there)
     1. SITE        title, logo, home video, trailer, social links
     2. HOME        the project blurb under the home video
     3. CONCEPT     the pinboards on the Concept page (+ templates)
     4. ART_CARDS   the game cards on the Art page  (+ a template for new cards)
     5. MUSIC       the playlist (corner player + Music page)
     6. TEAM        the About the Team page
     7. PLAY        the Play Now page (itch.io links)

   HOW FILES WORK (the easy way)
     Every picture/video/gif/model/song already has a file path written in,
     like "assets/cards/charyx/card.png". Until that file exists, the site
     shows a PLACEHOLDER box that tells you the exact path. Save your file
     with that name, in that folder, and it shows up. No code changes.

     - Different file type? Change the ending here, e.g. card.png -> card.jpg
     - Names are case-sensitive on GitHub: Card.PNG is not card.png

   TEXT YOU HAVEN'T WRITTEN YET
     placeholder: true  puts a purple PLACEHOLDER tag on that entry's text.
     Delete that line once the words are yours.

   MEDIA TYPES (anywhere you see  media: { ... })
     { type: "image",     src: "assets/.../file.png" }   .png .jpg .webp .gif
     { type: "video",     src: "assets/.../file.mp4" }   .mp4 or .webm
     { type: "youtube",   id: "dQw4w9WgXcQ" }            the part after watch?v=
     { type: "model",     src: "assets/.../file.glb" }   3D model people can spin
     { type: "sketchfab", id: "abc123..." }              a model on Sketchfab
     label / size are just what the placeholder box says.
   ===================================================================== */


/* =====================================================================
   1. SITE
   ===================================================================== */
const SITE = {
  title: "CloudBreak",

  // Logo image to use instead of the typed title. "" = typed title.
  // (To change the title FONT, see the top of css/style.css)
  logo: "",

  // Home page background video: loops with no sound. ~1920x1080, under 20 MB.
  heroVideo: "assets/site/hero.mp4",
  heroPoster: "assets/site/hero-poster.jpg",   // still shown while it loads

  // "Watch trailer" button on the home page.
  // Using YouTube instead? -> trailer: { type: "youtube", id: "YOUR_ID" },
  trailer: { type: "video", src: "assets/site/trailer.mp4", label: "Trailer", size: "1920 × 1080 · .mp4" },
  trailerThumb: "assets/site/trailer-thumb.jpg",

  // Social links: shown in the footer and the phone menu. Add/remove lines; the // ones are switched off.
  socials: [
    { label: "SoundCloud", url: "https://soundcloud.com/aurora-n-656747005" },
    // { label: "itch.io",  url: "https://YOU.itch.io/cloudbreak" },
    // { label: "Discord",  url: "https://discord.gg/YOUR-INVITE" },
    // { label: "YouTube",  url: "https://youtube.com/@YOU" },
  ],
};


/* =====================================================================
   2. HOME — the blurb under the video
   ===================================================================== */
const HOME = {
  label: "About the project",
  heading: "A short headline that sums up CloudBreak",
  text: "Two or three sentences about the game: who you play, where it happens, and what makes it worth following.",
  placeholder: true,

  // The two tilted cards beside the blurb
  cards: [
    { src: "assets/site/home-card-1.png", label: "Key art card", size: "600 × 840" },
    { src: "assets/site/home-card-2.png", label: "Character card", size: "600 × 840" },
  ],
};


/* =====================================================================
   3. CONCEPT — pinboards on the Concept page
   ---------------------------------------------------------------------
   The page can hold as many BOARDS as you like (e.g. "The idea",
   "The world", "The story"). Each board has its own cards and string.

   A board:   { title: "...", text: "...", items: [ ... ], links: [ ... ] }
     title   heading above the board
     text    optional line under the heading
     items   the cards pinned on it (see the two templates below)
     links   which cards the purple string ties together, by id:
             ["pitch", "mood"] ties the card with id "pitch" to id "mood".
             Leave links out and the cards are tied in order.

   CARD LAYOUT
     The board is 12 columns wide. Cards fill rows left to right, so make
     each row add up to 12 (e.g. 4 + 5 + 3, or 7 + 5).
     width  how many columns (3 narrow · 4 · 6 half · 12 full)
     tilt   optional angle in degrees, e.g. -2 or 3   (default: a random-looking tilt)
     nudge  optional push down in pixels, e.g. 40     (default: varies)

   TEMPLATE — text note:
     { id: "my-note", type: "note", title: "Heading", text: "What it says.", width: 4 },

   TEMPLATE — pinned picture (any media works: image, gif, video, youtube, model):
     { id: "my-pic", type: "image", media: { type: "image", src: "assets/concept/my-pic.png" }, caption: "Caption", width: 4 },
   ===================================================================== */
const CONCEPT = {
  intro: "The ideas behind CloudBreak, pinned up and tied together.",
  introPlaceholder: true,

  boards: [
    {
      title: "The idea",
      text: "What CloudBreak is and how it plays.",
      placeholder: true,
      items: [
        { id: "pitch", type: "note", title: "The pitch", text: "One paragraph on the core idea of the game.", placeholder: true, width: 4 },
        { id: "mood", type: "image", media: { type: "image", src: "assets/concept/mood.png", label: "Mood board", size: "1200 × 900" }, caption: "Caption for this image", placeholder: true, width: 5 },
        { id: "mechanic", type: "note", title: "Core mechanic", text: "What you actually do, moment to moment.", placeholder: true, width: 3 },
        { id: "question", type: "note", title: "Open question", text: "Something you're still figuring out.", placeholder: true, width: 5 },
        { id: "inspo", type: "image", media: { type: "image", src: "assets/concept/inspiration.png", label: "Inspiration / reference", size: "1400 × 900" }, caption: "Caption for this image", placeholder: true, width: 7 },
      ],
      links: [["pitch", "mood"], ["mood", "mechanic"], ["pitch", "question"], ["mechanic", "inspo"], ["question", "inspo"]],
    },
    {
      title: "The world",
      text: "Where it happens and who you meet.",
      placeholder: true,
      items: [
        { id: "world", type: "image", media: { type: "image", src: "assets/concept/world.png", label: "World / setting sketch", size: "1200 × 900" }, caption: "Caption for this image", placeholder: true, width: 5 },
        { id: "vaya", type: "note", title: "Vaya", text: "Who she is and what she wants.", placeholder: true, width: 3 },
        { id: "charyx", type: "image", media: { type: "image", src: "assets/concept/charyx.png", label: "Charyx idea", size: "1000 × 1000" }, caption: "Caption for this image", placeholder: true, width: 4 },
        { id: "map", type: "image", media: { type: "image", src: "assets/concept/map.png", label: "Map or layout sketch", size: "1400 × 900" }, caption: "Caption for this image", placeholder: true, width: 7 },
        { id: "auphkei", type: "note", title: "Auphkei", text: "What makes the boss a threat.", placeholder: true, width: 5 },
      ],
      links: [["world", "vaya"], ["vaya", "charyx"], ["world", "map"], ["charyx", "auphkei"], ["map", "auphkei"]],
    },

    /* ---------- TEMPLATE: a new board. Copy from { to }, paste above the ], line ----------
    {
      title: "The story",
      text: "",
      items: [
        { id: "story-1", type: "note", title: "Beginning", text: "...", width: 4 },
        { id: "story-2", type: "image", media: { type: "image", src: "assets/concept/story-2.png" }, caption: "...", width: 4 },
        { id: "story-3", type: "note", title: "Ending", text: "...", width: 4 },
      ],
      links: [["story-1", "story-2"], ["story-2", "story-3"]],
    },
    ----------------------------------------------------------------------------------- */
  ],
};


/* =====================================================================
   4. ART_CARDS — the game cards on the Art page
   ---------------------------------------------------------------------
   Each card has its own folder:  assets/cards/<id>/
     card.png        the art inside the card frame (portrait, ~600 × 760)
     01-....png      one file per stage, in order (tied by the purple string)
     final.glb/.mp4  the finished piece at the bottom (not on the string)

   face: "assets/cards/<id>/face.png"  -> OPTIONAL. If you draw the WHOLE card
         (frame and all, ~750 × 1050), set this and it replaces the built-in frame.

   ADD A NEW CARD: copy the TEMPLATE at the bottom of this list, paste it
   above the  ];  line, change the id, then make the folder assets/cards/<id>/
   ===================================================================== */
const ART_CARDS = [
  {
    id: "charyx",
    name: "Charyx",
    kind: "Dragon",
    art: "assets/cards/charyx/card.png",
    face: "",
    blurb: "One line about Charyx.",
    placeholder: true,
    stages: [
      { title: "Thumbnails", text: "Early silhouettes you tried.", placeholder: true, media: { type: "image", src: "assets/cards/charyx/01-thumbnails.png", label: "Thumbnail sketches", size: "1600 × 1000" } },
      { title: "Sketch", text: "The direction you picked.", placeholder: true, media: { type: "image", src: "assets/cards/charyx/02-sketch.png", label: "Sketch", size: "1200 × 1200" } },
      { title: "Turnaround", text: "Front, side, back.", placeholder: true, media: { type: "image", src: "assets/cards/charyx/03-turnaround.gif", label: "Turnaround gif", size: "1000 × 1000 · .gif" } },
      { title: "Colour", text: "Palette and markings.", placeholder: true, media: { type: "image", src: "assets/cards/charyx/04-colour.png", label: "Colour pass", size: "1200 × 1200" } },
    ],
    final: { title: "Final model", text: "Drag to spin. Scroll or pinch to zoom.", placeholder: true, media: { type: "model", src: "assets/cards/charyx/final.glb", label: "3D model", size: ".glb file" } },
  },

  {
    id: "vaya",
    name: "Vaya",
    kind: "Main Character",
    art: "assets/cards/vaya/card.png",
    face: "",
    blurb: "One line about Vaya.",
    placeholder: true,
    stages: [
      { title: "Thumbnails", text: "Early silhouettes you tried.", placeholder: true, media: { type: "image", src: "assets/cards/vaya/01-thumbnails.png", label: "Thumbnail sketches", size: "1600 × 1000" } },
      { title: "Sketch", text: "The direction you picked.", placeholder: true, media: { type: "image", src: "assets/cards/vaya/02-sketch.png", label: "Sketch", size: "1200 × 1200" } },
      { title: "Turnaround", text: "Front, side, back.", placeholder: true, media: { type: "image", src: "assets/cards/vaya/03-turnaround.gif", label: "Turnaround gif", size: "1000 × 1000 · .gif" } },
      { title: "Colour", text: "Palette and outfit.", placeholder: true, media: { type: "image", src: "assets/cards/vaya/04-colour.png", label: "Colour pass", size: "1200 × 1200" } },
    ],
    final: { title: "Final model", text: "Drag to spin. Scroll or pinch to zoom.", placeholder: true, media: { type: "model", src: "assets/cards/vaya/final.glb", label: "3D model", size: ".glb file" } },
  },

  {
    id: "golem",
    name: "The Golem",
    kind: "Creature",
    art: "assets/cards/golem/card.png",
    face: "",
    blurb: "One line about the Golem.",
    placeholder: true,
    stages: [
      { title: "Thumbnails", text: "Early shapes you tried.", placeholder: true, media: { type: "image", src: "assets/cards/golem/01-thumbnails.png", label: "Thumbnail sketches", size: "1600 × 1000" } },
      { title: "Sketch", text: "The direction you picked.", placeholder: true, media: { type: "image", src: "assets/cards/golem/02-sketch.png", label: "Sketch", size: "1200 × 1200" } },
      { title: "Materials", text: "What it's made of.", placeholder: true, media: { type: "image", src: "assets/cards/golem/03-materials.png", label: "Material studies", size: "1200 × 1200" } },
    ],
    final: { title: "Final model", text: "Drag to spin. Scroll or pinch to zoom.", placeholder: true, media: { type: "model", src: "assets/cards/golem/final.glb", label: "3D model", size: ".glb file" } },
  },

  {
    id: "auphkei",
    name: "Auphkei",
    kind: "Boss",
    art: "assets/cards/auphkei/card.png",
    face: "",
    blurb: "One line about Auphkei.",
    placeholder: true,
    stages: [
      { title: "Thumbnails", text: "Early silhouettes you tried.", placeholder: true, media: { type: "image", src: "assets/cards/auphkei/01-thumbnails.png", label: "Thumbnail sketches", size: "1600 × 1000" } },
      { title: "Sketch", text: "The direction you picked.", placeholder: true, media: { type: "image", src: "assets/cards/auphkei/02-sketch.png", label: "Sketch", size: "1200 × 1200" } },
      { title: "Attack ideas", text: "How the fight plays out.", placeholder: true, media: { type: "image", src: "assets/cards/auphkei/03-attacks.gif", label: "Attack animation gif", size: "1280 × 720 · .gif" } },
      { title: "Colour", text: "Palette.", placeholder: true, media: { type: "image", src: "assets/cards/auphkei/04-colour.png", label: "Colour pass", size: "1200 × 1200" } },
    ],
    final: { title: "Boss fight", text: "The finished encounter.", placeholder: true, media: { type: "video", src: "assets/cards/auphkei/final.mp4", label: "Final video", size: "1920 × 1080 · .mp4" } },
  },

  {
    id: "environment",
    name: "The Environment",
    kind: "Environment",
    art: "assets/cards/environment/card.png",
    face: "",
    blurb: "One line about the world.",
    placeholder: true,
    stages: [
      { title: "Reference", text: "What inspired the look.", placeholder: true, media: { type: "image", src: "assets/cards/environment/01-reference.png", label: "Reference board", size: "1600 × 1000" } },
      { title: "Blockout", text: "Rough shapes and scale.", placeholder: true, media: { type: "image", src: "assets/cards/environment/02-blockout.png", label: "Blockout screenshot", size: "1600 × 900" } },
      { title: "Paintover", text: "Lighting and mood on top.", placeholder: true, media: { type: "image", src: "assets/cards/environment/03-paintover.png", label: "Paintover", size: "1600 × 900" } },
      { title: "Lighting test", text: "A short clip.", placeholder: true, media: { type: "video", src: "assets/cards/environment/04-lighting.mp4", label: "Short clip", size: "1280 × 720 · .mp4" } },
    ],
    final: { title: "Flythrough", text: "The finished area in motion.", placeholder: true, media: { type: "video", src: "assets/cards/environment/final.mp4", label: "Final video", size: "1920 × 1080 · .mp4" } },
  },

  {
    id: "items",
    name: "The Items",
    kind: "Items",
    art: "assets/cards/items/card.png",
    face: "",
    blurb: "One line about the items.",
    placeholder: true,
    stages: [
      { title: "Sketches", text: "Ideas for what you can find.", placeholder: true, media: { type: "image", src: "assets/cards/items/01-sketches.png", label: "Item sketches", size: "1600 × 1000" } },
      { title: "Callouts", text: "How they work.", placeholder: true, media: { type: "image", src: "assets/cards/items/02-callouts.png", label: "Callout sheet", size: "1600 × 1000" } },
      { title: "Icons", text: "How they look in the inventory.", placeholder: true, media: { type: "image", src: "assets/cards/items/03-icons.png", label: "Icon sheet", size: "1200 × 1200" } },
    ],
    final: { title: "Item sheet", text: "", placeholder: true, media: { type: "image", src: "assets/cards/items/final.png", label: "Final item sheet", size: "1920 × 1080" } },
  },

  {
    id: "visuals",
    name: "The Visuals",
    kind: "VFX · Lighting · UI",
    art: "assets/cards/visuals/card.png",
    face: "",
    blurb: "One line about the look: effects, light and interface.",
    placeholder: true,
    stages: [
      { title: "VFX tests", text: "Effects you tried: clouds, wind, magic, impacts.", placeholder: true, media: { type: "image", src: "assets/cards/visuals/01-vfx.gif", label: "VFX test gif", size: "1280 × 720 · .gif" } },
      { title: "Lighting", text: "Time of day, mood and colour of the light.", placeholder: true, media: { type: "image", src: "assets/cards/visuals/02-lighting.png", label: "Lighting study", size: "1600 × 900" } },
      { title: "UI mockups", text: "Menus, HUD and icons on paper or in a mockup.", placeholder: true, media: { type: "image", src: "assets/cards/visuals/03-ui-mockup.png", label: "UI mockup", size: "1600 × 900" } },
      { title: "UI in motion", text: "How the interface moves and responds.", placeholder: true, media: { type: "video", src: "assets/cards/visuals/04-ui-motion.mp4", label: "UI clip", size: "1280 × 720 · .mp4" } },
    ],
    final: { title: "Visuals reel", text: "Effects, lighting and UI together in game.", placeholder: true, media: { type: "video", src: "assets/cards/visuals/final.mp4", label: "Final video", size: "1920 × 1080 · .mp4" } },
  },

  /* ---------- TEMPLATE: copy from { to }, paste above the ]; line ----------
  {
    id: "new-card",                       // short, lowercase, no spaces; also the folder name
    name: "Card name",
    kind: "Character",                    // small label on the card
    art: "assets/cards/new-card/card.png",
    face: "",
    blurb: "One line about this.",
    placeholder: true,
    stages: [
      { title: "Sketch", text: "What this step was.", media: { type: "image", src: "assets/cards/new-card/01-sketch.png" } },
      { title: "Colour", text: "What this step was.", media: { type: "image", src: "assets/cards/new-card/02-colour.png" } },
    ],
    final: { title: "Final", text: "", media: { type: "model", src: "assets/cards/new-card/final.glb" } },
  },
  ------------------------------------------------------------------------- */
];


/* =====================================================================
   5. MUSIC — the playlist
   ---------------------------------------------------------------------
   These songs play in BOTH the corner player (bottom right of every page)
   and on the Music page. It's one player: pick a song on the Music page and
   it keeps playing in the corner as people move around the site.

   Files live in assets/music/
     cover.png      the playlist cover (square)
     01.mp3         the song for track 1, 02.mp3 for track 2, ...
     01-art.gif     the gif or picture shown while track 1 plays

   Each track's sound can come from:
     src: "assets/music/01.mp3"                                  a file in the site
     soundcloud: "https://soundcloud.com/you/track-name"         a SoundCloud track
     soundcloud: "https://soundcloud.com/you/sets/list", index: 2  3rd song of a playlist (counting from 0)
   length: "2:31"  is optional; file tracks work it out themselves.
   ===================================================================== */
const MUSIC = {
  intro: "The soundtrack so far. Press play and keep browsing.",
  introPlaceholder: true,

  playlist: {
    title: "CloudBreak Original Soundtrack",
    by: "Aurora N",
    cover: "assets/music/cover.png",
    placeholder: true,
  },

  tracks: [
    {
      title: "Track title",
      summary: "Where it plays in the game",
      description: "A few sentences about this track: the moment it's for, what inspired it, what instrument carries it.",
      image: { type: "image", src: "assets/music/01-art.gif", label: "Track gif or picture", size: "1000 × 1000" },
      soundcloud: "https://soundcloud.com/aurora-n-656747005/sets/testing",
      index: 0,
      placeholder: true,
    },
    {
      title: "Track title",
      summary: "Where it plays in the game",
      description: "A few sentences about this track.",
      image: { type: "image", src: "assets/music/02-art.gif", label: "Track gif or picture", size: "1000 × 1000" },
      src: "assets/music/02.mp3",
      placeholder: true,
    },
    {
      title: "Track title",
      summary: "Where it plays in the game",
      description: "A few sentences about this track.",
      image: { type: "image", src: "assets/music/03-art.gif", label: "Track gif or picture", size: "1000 × 1000" },
      src: "assets/music/03.mp3",
      placeholder: true,
    },
    {
      title: "Track title",
      summary: "Where it plays in the game",
      description: "A few sentences about this track.",
      image: { type: "image", src: "assets/music/04-art.gif", label: "Track gif or picture", size: "1000 × 1000" },
      src: "assets/music/04.mp3",
      placeholder: true,
    },
    {
      title: "Track title",
      summary: "Where it plays in the game",
      description: "A few sentences about this track.",
      image: { type: "image", src: "assets/music/05-art.gif", label: "Track gif or picture", size: "1000 × 1000" },
      src: "assets/music/05.mp3",
      placeholder: true,
    },
  ],
};


/* =====================================================================
   6. TEAM — the About the Team page
   Photos/portraits go in assets/team/ (square, ~800 × 800).
   ===================================================================== */
const TEAM = {
  intro: "The people making CloudBreak.",
  introPlaceholder: true,

  members: [
    {
      name: "Name",
      role: "Role",
      bio: "A line or two about what they do on the project.",
      photo: "assets/team/member-1.png",
      links: [ /* { label: "Portfolio", url: "https://..." }, */ ],
      placeholder: true,
    },
    {
      name: "Name",
      role: "Role",
      bio: "A line or two about what they do on the project.",
      photo: "assets/team/member-2.png",
      links: [],
      placeholder: true,
    },
    {
      name: "Name",
      role: "Role",
      bio: "A line or two about what they do on the project.",
      photo: "assets/team/member-3.png",
      links: [],
      placeholder: true,
    },
    {
      name: "Name",
      role: "Role",
      bio: "A line or two about what they do on the project.",
      photo: "assets/team/member-4.png",
      links: [],
      placeholder: true,
    },
  ],
};


/* =====================================================================
   7. PLAY — the Play Now page
   ===================================================================== */
const PLAY = {
  intro: "Play the latest build of CloudBreak on itch.io.",
  introPlaceholder: true,

  // Your game's itch.io page. The big button links here.
  itchUrl: "",

  // OPTIONAL itch.io widget: on your itch page go to Edit game -> Distribute ->
  // Embed game, and copy the number from the link (itch.io/embed/1234567).
  itchEmbedId: "",

  cover: { type: "image", src: "assets/play/cover.png", label: "Game cover / key art", size: "1600 × 900" },

  status: "Prototype",
  version: "v0.1",
  platforms: ["Windows", "Mac", "Web"],
  placeholder: true,

  // Extra buttons under the main one. Delete any you don't need.
  links: [
    // { label: "Devlog", url: "https://YOU.itch.io/cloudbreak/devlog" },
    // { label: "Discord", url: "https://discord.gg/YOUR-INVITE" },
  ],

  // "What's in this build" list
  notes: [
    "What a player can do in this build.",
    "What's new since the last build.",
    "Known issues, if any.",
  ],
  notesPlaceholder: true,

  // Controls table: [key, what it does]
  controls: [
    ["WASD", "Move"],
    ["Space", "Jump"],
    ["Mouse", "Look"],
    ["Esc", "Pause"],
  ],
  controlsPlaceholder: true,
};
