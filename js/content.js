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
     6. TEAM        the About the Team page (names, roles, links)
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
  title: "Cloudbreak",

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
  heading: "A short headline that sums up Cloudbreak",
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

   ratio  optional shape of a picture, e.g. "2 / 1" for a wide panorama (default "4 / 3")

   TEMPLATE — pinned picture (any media works: image, gif, video, youtube, model):
     { id: "my-pic", type: "image", media: { type: "image", src: "assets/concept/my-pic.png" }, caption: "Caption", width: 4 },
   ===================================================================== */
const CONCEPT = {
  intro: "The ideas behind Cloudbreak, pinned up and tied together.",

  boards: [
    {
      title: "The idea",
      text: "A third-person fantasy action RPG where players fight alongside a powerful dragon companion.",
      items: [
        { id: "pitch", type: "note", title: "The pitch", text: "What game have you played that you're sad never got a sequel? For us it's Titanfall 2. We loved its pilot-and-titan teamwork so much that we made our own take on it: Cloudbreak, a game about the bond between a rider and her dragon.", placeholder: true, width: 4 },
        { id: "world", type: "image", ratio: "2 / 1", media: { type: "image", src: "assets/concept/world.webp", label: "World concept art" }, caption: "Work in progress: the world of Cloudbreak, floating islands above the clouds.", placeholder: true, width: 5 },
        { id: "mechanic", type: "note", title: "Core mechanic", text: "Fight on foot as Vaya, call in Charyx's abilities, or swap to the dragon and take to the skies. Dragon stamina and a slowly refilling magic pool keep the big moves balanced.", placeholder: true, width: 3 },
        { id: "vaya", type: "image", media: { type: "image", src: "assets/concept/vaya.png", label: "Vaya", size: "1000 × 1000" }, caption: "Vaya, a newly bonded Rider.", placeholder: true, width: 4 },
        { id: "question", type: "note", title: "Open question", text: "With only a few months, what matters most? We put our time into VFX that make every action feel impactful, and custom music for each moment of the game.", placeholder: true, width: 3 },
        { id: "map", type: "image", media: { type: "image", src: "assets/concept/map.png", label: "Map or layout sketch", size: "1400 × 900" }, caption: "Map / layout", placeholder: true, width: 5 },
        { id: "auphkei", type: "image", media: { type: "image", src: "assets/concept/auphkei.png", label: "Auphkei", size: "1000 × 1000" }, caption: "Auphkei, a threat too large to face alone.", placeholder: true, width: 5 },
      ],
      links: [["pitch", "world"], ["world", "mechanic"], ["mechanic", "vaya"], ["vaya", "question"], ["question", "map"], ["map", "auphkei"]],
    },

    /* ---------- SWITCHED OFF FOR NOW: "The world" board ----------
       To bring it back, delete this line and the matching one at the end.
    {
      title: "The world",
      text: "Where it happens and who you meet.",
      items: [
        { id: "w-world", type: "image", media: { type: "image", src: "assets/concept/world-2.png", label: "World / setting sketch", size: "1200 × 900" }, caption: "Caption for this image", placeholder: true, width: 5 },
        { id: "w-charyx", type: "image", media: { type: "image", src: "assets/concept/charyx.png", label: "Charyx idea", size: "1000 × 1000" }, caption: "Caption for this image", placeholder: true, width: 4 },
      ],
      links: [["w-world", "w-charyx"]],
    },
    ---------- end of switched-off board ---------- */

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
    blurb: "Our Soulbonded Stalwart Friend",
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
    kind: "Main character",
    art: "assets/cards/vaya/card.png",
    face: "",
    blurb: "The Valiant Hero",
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
    art: "assets/cards/golem/card.webp",
    face: "",
    blurb: "The Guardian of the Cloud Temple",
    stages: [
      { title: "Planning", text: "Reference board exploring three directions: overgrowth nature, blocky and runic, and ancient tech.", placeholder: true, media: { type: "image", src: "assets/cards/golem/01-planning.webp", label: "Planning board" } },
      { title: "Concept", text: "Blocky stone body, cloud swirls on the shoulders and a glowing blue core.", placeholder: true, media: { type: "image", src: "assets/cards/golem/02-concept.webp", label: "Concept sketch" } },
      { title: "Sketch timelapse", text: "The concept drawing coming together.", placeholder: true, media: { type: "image", src: "assets/cards/golem/03-timelapse.gif", label: "Timelapse gif" } },
      { title: "Modeling", text: "Modeled from scratch in Blender, piece by piece.", placeholder: true, media: { type: "image", src: "assets/cards/golem/04-model.webp", label: "Model" } },
      { title: "Rigging and animation", text: "Rigged and animated so it can fight.", placeholder: true, media: { type: "image", src: "assets/cards/golem/05-rig.gif", label: "Rig gif" } },
    ],
    final: { title: "In game", text: "The Golem in the arena.", placeholder: true, media: { type: "image", src: "assets/cards/golem/final.webp", label: "In-game shot", alt: "The Golem in game" } },
  },

  {
    id: "auphkei",
    name: "Auphkei",
    kind: "Boss",
    art: "assets/cards/auphkei/card.png",
    face: "",
    blurb: "The Wrath of a Stolen Future",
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
    blurb: "The Start to a Greater Fantastical Realm",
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
    blurb: "The Trinkets of Cloudbreak",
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
    blurb: "The Creative Vision of a Magical World",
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
     cover.webp            the playlist picture
     01-main-menu.mp3 ...  the songs, numbered in playlist order

   image: the gif or picture shown while that track plays. Every track uses
          the playlist picture for now; give a track its own by saving e.g.
          assets/music/01-art.gif and changing that track's image src.

   Each track's sound can come from:
     src: "assets/music/01.mp3"                                  a file in the site
     soundcloud: "https://soundcloud.com/you/track-name"         a SoundCloud track
   length: "2:31"  is optional; file tracks work it out themselves.
   ===================================================================== */
const MUSIC = {
  // Song descriptions on the Music page: switched off for now. Set to true to show them.
  showDescriptions: false,

  intro: "The Cloudbreak soundtrack. Press play and keep exploring.",

  playlist: {
    title: "Cloudbreak Original Soundtrack",
    by: "Andrew Henry, Britt Boughan & Aurora N",
    cover: "assets/music/cover.webp",
  },

  tracks: [
    {
      title: "Main Menu",
      summary: "",              // optional short line under the title in the list
      description: "A few sentences about this track: the moment it's for and what inspired it.",
      image: { type: "image", src: "assets/music/cover.webp", label: "Track gif or picture", size: "1000 × 1000" },
      src: "assets/music/01-main-menu.mp3",
      placeholder: true,
    },
    {
      title: "Training",
      summary: "",              // optional short line under the title in the list
      description: "A few sentences about this track: the moment it's for and what inspired it.",
      image: { type: "image", src: "assets/music/cover.webp", label: "Track gif or picture", size: "1000 × 1000" },
      src: "assets/music/02-training.mp3",
      placeholder: true,
    },
    {
      title: "Battle Loop",
      summary: "",              // optional short line under the title in the list
      description: "A few sentences about this track: the moment it's for and what inspired it.",
      image: { type: "image", src: "assets/music/cover.webp", label: "Track gif or picture", size: "1000 × 1000" },
      src: "assets/music/03-battle-loop.mp3",
      placeholder: true,
    },
    {
      title: "Village Combat",
      summary: "",              // optional short line under the title in the list
      description: "A few sentences about this track: the moment it's for and what inspired it.",
      image: { type: "image", src: "assets/music/cover.webp", label: "Track gif or picture", size: "1000 × 1000" },
      src: "assets/music/04-village-combat.mp3",
      placeholder: true,
    },
    {
      title: "Boss Theme",
      summary: "",              // optional short line under the title in the list
      description: "A few sentences about this track: the moment it's for and what inspired it.",
      image: { type: "image", src: "assets/music/cover.webp", label: "Track gif or picture", size: "1000 × 1000" },
      src: "assets/music/05-boss-theme.mp3",
      placeholder: true,
    },
    {
      title: "Auphkei Theme",
      summary: "",              // optional short line under the title in the list
      description: "A few sentences about this track: the moment it's for and what inspired it.",
      image: { type: "image", src: "assets/music/cover.webp", label: "Track gif or picture", size: "1000 × 1000" },
      src: "assets/music/06-auphkei-theme.mp3",
      placeholder: true,
    },
    {
      title: "Golem Theme",
      summary: "",              // optional short line under the title in the list
      description: "A few sentences about this track: the moment it's for and what inspired it.",
      image: { type: "image", src: "assets/music/cover.webp", label: "Track gif or picture", size: "1000 × 1000" },
      src: "assets/music/07-golem-theme.mp3",
      placeholder: true,
    },
    {
      title: "End Credits",
      summary: "",              // optional short line under the title in the list
      description: "A few sentences about this track: the moment it's for and what inspired it.",
      image: { type: "image", src: "assets/music/cover.webp", label: "Track gif or picture", size: "1000 × 1000" },
      src: "assets/music/08-end-credits.mp3",
      placeholder: true,
    },
  ],
};


/* =====================================================================
   6. TEAM — the About the Team page
   role:  separate roles with " and " and each one gets its own tag
   links: add or remove { label, url } lines; any label works
   bio:   optional, e.g.  bio: "A line about them.",
   ===================================================================== */
const TEAM = {
  intro: "Five people making Cloudbreak.",

  // "Built with" line under the team cards. Delete the line to hide it.
  tools: ["Unity 6.6", "URP", "C#", "Blender", "FL Studio", "Krita", "Ableton"],

  members: [
    {
      name: "Aurora Namjoshi",
      role: "Lead Artist and Programmer",
      links: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/aurora-namjoshi" },
        { label: "itch.io", url: "https://itdobenorth.itch.io/" },
      ],
    },
    {
      name: "Andrew Henry",
      role: "VFX and Art and Music",
      links: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/andrew--henry/" },
        { label: "ArtStation", url: "https://www.artstation.com/andrewhenryvfx" },
        { label: "itch.io", url: "https://ajh00.itch.io/" },
      ],
    },
    {
      name: "Britt Boughan",
      role: "Project Manager and Lead Developer and Music",
      links: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/britt-boughan" },
        { label: "itch.io", url: "https://rame124.itch.io/" },
      ],
    },
    {
      name: "Zach Nicolosi",
      role: "Programmer",
      links: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/znicolosi/" },
        { label: "itch.io", url: "https://znicolosi.itch.io/" },
      ],
    },
    {
      name: "Matthew Rust",
      role: "SFX and UI",
      links: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/matthew-rust-gamedevelopement/" },
        { label: "itch.io", url: "https://matthew-rust.itch.io/" },
      ],
    },
  ],
};


/* =====================================================================
   7. PLAY — the Play Now page
   ===================================================================== */
const PLAY = {
  intro: "Become a Dragon Rider.",

  // Your game's itch.io page. The big button links here.
  itchUrl: "https://itdobenorth.itch.io/cloudbreak",

  // OPTIONAL itch.io widget: on your itch page go to Edit game -> Distribute ->
  // Embed game, and copy the number from the link (itch.io/embed/1234567).
  itchEmbedId: "",

  // The poster (click it to see it full size)
  cover: { type: "image", src: "assets/play/poster.webp", label: "Poster", alt: "Cloudbreak poster" },

  // Little tags above the button
  status: "Prototype",
  // version: "v0.1",                          // switched off for now
  // platforms: ["Windows", "Mac", "Web"],     // switched off for now

  // One line under the button (from the poster)
  tagline: "A third-person fantasy action RPG where players fight alongside a powerful dragon companion.",

  /* ---------- SWITCHED OFF FOR NOW: the longer "About the game" text ----------
  about: [
    "In Cloudbreak, players take on the role of Vaya, a newly bonded Rider learning to fight alongside their dragon, Charyx.",
    "The world is built around a simple idea: the rider and dragon are individually powerful, but strongest when their abilities are used together. Players must learn when to fight on foot, when to call on Charyx for support, and when to take to the skies against threats too large to face alone.",
  ],
  ---------- end of switched-off text ---------- */

  // Core features: [name, short line]
  features: [
    ["Dragon Flight", "Fly freely on Charyx's back."],
    ["Dual-Scale Combat", "Vaya takes the small foes, Charyx the giants."],
    ["Coordinated Combat", "Rider and dragon fight the same encounter."],
    ["Rider Combat", "Melee attacks and magic on foot."],
  ],

  // Shown under "Controls"
  input: "Controller and keyboard & mouse",

  // Extra buttons under the main one. Delete any you don't need.
  links: [
    // { label: "Devlog", url: "https://itdobenorth.itch.io/cloudbreak/devlog" },
  ],

  /* ---------- SWITCHED OFF FOR NOW ----------
     A full controls table. To use it, delete this line and the matching one
     below, and fill in the keys.
  controls: [
    ["WASD", "Move"],
    ["Space", "Jump"],
    ["Mouse", "Look"],
    ["Esc", "Pause"],
  ],
  ---------- end of switched-off controls ---------- */
};
