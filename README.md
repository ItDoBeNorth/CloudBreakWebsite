# CloudBreak website

The website for **CloudBreak**. It's plain HTML, CSS and JavaScript with no build step, so it runs on GitHub Pages as it is and anyone can edit it.

- [The short version](#the-short-version)
- [Pages](#pages)
- [Adding art, gifs, videos and music (drop-in files)](#adding-art-gifs-videos-and-music)
- [Building out the Concept page](#building-out-the-concept-page)
- [Making a new art card](#making-a-new-art-card)
- [Music: the playlist and the corner player](#music-the-playlist-and-the-corner-player)
- [Team and Play Now](#team-and-play-now)
- [Title font](#title-font)
- [Colours and look](#colours-and-look)
- [Where the code lives](#where-the-code-lives)
- [Put it on GitHub and test it](#put-it-on-github-and-test-it)
- [Checklist: every file the site is waiting for](#checklist-every-file-the-site-is-waiting-for)

---

## The short version

1. **Pictures, gifs, videos, 3D models and songs:** save them into `assets/` with the names the site expects. Every placeholder box shows its path (for example `Add: assets/cards/charyx/card.png`). Each folder also has a `FILES-GO-HERE.txt` listing its names. Once a file is saved there, it shows up on the site. No code needed.
2. **Words, links, new cards, new concept boards, new tracks, team members:** edit **`js/content.js`**. It's the only file you need to touch, and it has notes and copy-paste templates throughout.
3. **PLACEHOLDER tags:** anything still showing a purple **PLACEHOLDER** tag is waiting for you.
   - **On a box:** add the file.
   - **On text:** write your own text in `content.js`, then delete that entry's `placeholder: true` line.

## Pages

| Page | File | What's on it | Edit in `content.js` |
| --- | --- | --- | --- |
| Home | `index.html` | Background video, title, trailer button, "Learn more", project blurb | `SITE`, `HOME` |
| Concept | `concept.html` | Pinboards of notes and pictures tied with purple string | `CONCEPT` |
| Art | `art.html` | Game cards you flip through with the arrows. "Learn more" shows that card's process on the string, then the final piece | `ART_CARDS` |
| Music | `music.html` | The full playlist: cover, track list, now-playing gif or picture and description, player bar | `MUSIC` |
| Team | `team.html` | Team member cards | `TEAM` |
| Play now | `play.html` | itch.io button, optional itch widget, build notes, controls | `PLAY` |

The nav is the same on every page and centered on the title: **Concept · Art · Music — CloudBreak — Team · Play now · Playlist**. **Playlist** opens the corner music player. Social links are in the footer and the phone menu. On phones the nav turns into a ☰ menu.

## Adding art, gifs, videos and music

```
assets/
  site/            home page video, trailer, home cards
  concept/         pictures on the Concept boards
  cards/
    charyx/        one folder per art card
    vaya/
    golem/
    auphkei/
    environment/
    items/
    visuals/
  music/           playlist cover, songs, the gif/picture for each song
  team/            team photos
  play/            Play Now cover
  fonts/           fonts (leave these)
```

- **The names matter.** `03-turnaround.gif` has to be called exactly that. Names are case-sensitive on GitHub, so `Card.PNG` is not `card.png`.
- **Different file type?** Say your sketch is a `.jpg`. Either convert it, or open `js/content.js`, find the path and change the ending (`02-sketch.png` → `02-sketch.jpg`).
- **Gifs** work anywhere a picture does.
- **Videos:**
  - **Short clips:** use `.mp4` files.
  - **Long trailers:** put them on YouTube and use `{ type: "youtube", id: "..." }` instead.
  - **Size limits:** GitHub's website only takes files up to 25 MB.
- **3D models:**
  - **Format:** export as **.glb** (Blender: File → Export → glTF 2.0, format *glTF Binary*). People can drag to spin and scroll or pinch to zoom, like on Sketchfab.
  - **Size:** keep them under about 15 MB.
  - **Already on Sketchfab?** Use `{ type: "sketchfab", id: "..." }` instead.

Here's every media type you can use anywhere you see `media: { ... }` in `content.js`:

```js
{ type: "image",     src: "assets/…/file.png" }    // .png .jpg .webp .gif
{ type: "video",     src: "assets/…/file.mp4" }
{ type: "youtube",   id: "dQw4w9WgXcQ" }           // the part after watch?v=
{ type: "model",     src: "assets/…/file.glb" }    // 3D you can spin
{ type: "sketchfab", id: "abc123…" }               // the id from a Sketchfab link
```

## Building out the Concept page

The Concept page is a stack of **boards**. Each board is a pinboard with a heading, its own cards and its own purple string. Two are set up: **The idea** and **The world**. Everything is in `CONCEPT` in `js/content.js`, which also has copy-paste templates.

### What a board is made of

```js
{
  title: "The world",                          // heading above the board
  text: "Where it happens and who you meet.",  // optional line under it
  items: [ … cards … ],                        // what's pinned on it
  links: [ ["world", "vaya"], … ],             // which cards the string ties together
}
```

### Add a text note

Paste this into a board's `items` list:

```js
{ id: "factions", type: "note", title: "Factions", text: "Who's fighting over the sky.", width: 4 },
```

- **`id`:** a short name with no spaces. You'll use it to tie the string.
- **`title`:** the bold heading on the note. It's optional.
- **`text`:** what the note says.

### Add a pinned picture, gif, video or 3D model

1. Save the file into `assets/concept/`, for example `assets/concept/airship.png`.
2. Paste this into a board's `items` list:

```js
{ id: "airship", type: "image", media: { type: "image", src: "assets/concept/airship.png" }, caption: "First airship sketch", width: 4 },
```

`type: "image"` means "a pinned thing with a caption". Inside `media` you can use any media type:

```js
media: { type: "image", src: "assets/concept/airship.gif" }      // a gif
media: { type: "video", src: "assets/concept/cloud-test.mp4" }   // a clip with controls
media: { type: "youtube", id: "VIDEO_ID" }                       // a YouTube video
media: { type: "model", src: "assets/concept/airship.glb" }      // a 3D model to spin
```

### Tie things together with the string

Add pairs of ids to the board's `links`:

```js
links: [ ["pitch", "mood"], ["mood", "airship"], ["airship", "factions"] ],
```

- **Placement:** the string pins itself to the cards and runs between them on its own. It goes from the bottom of a card to the top of the next one when that card is below.
- **No links:** leave `links` out completely and the cards are tied in the order you listed them.
- **One string per pair:** a card can have as many strings as you like.
- **Stay within a board:** the string only joins cards on the same board.

### Lay out the board

The board is **12 columns wide**. Cards fill rows from left to right, in the order they're listed. A card's `width` is how many columns it takes:

| width | looks like |
| --- | --- |
| 3 | narrow note |
| 4 | a third of the row |
| 5–7 | a big picture |
| 12 | the whole row |

- **Rows:** make each row add up to 12, like `4 + 5 + 3`, `7 + 5` or `6 + 6`. If a row is short, the next card moves up into the gap.
- **Order:** to move a card, cut its whole line and paste it somewhere else in the list.
- **`tilt: -3`:** sets the angle (negative tilts left). Leave it out for an automatic hand-pinned look.
- **`nudge: 40`:** pushes the card down 40 pixels so the board looks less grid-like. `nudge: 0` keeps it level.
- **Phones:** every card goes full width, one under another, and the string runs down through them in order.

### Add a whole new board

At the bottom of `CONCEPT.boards` there's a commented-out **TEMPLATE** board. Copy it from `{` to `},`, paste it above the `],` line and fill it in. Use new ids that aren't on another board. It appears below the others with the label "Board 03". Change the order of whole boards by moving their `{ … },` blocks.

### Remove something

Delete the card's line from `items`, and any `links` pairs that use its id. A link pointing at an id that doesn't exist is ignored, so nothing breaks.

## Making a new art card

Cards live in `ART_CARDS` in `js/content.js`. The seven that are set up are **Charyx** (the dragon), **Vaya** (the main character), **The Golem**, **Auphkei** (the boss), **The Environment**, **The Items** and **The Visuals** (VFX, lighting and UI).

**To add a card:**

1. Open `js/content.js` and scroll to the end of `ART_CARDS`. There's a commented-out **TEMPLATE** there.
2. Copy the template from `{` to `},` and paste it just above the `];` line.
3. Change `id` to a short lowercase name with no spaces, like `"spirit-fox"`. This is also the folder name.
4. Change `name`, `kind` (the small label on the card, like "Creature") and `blurb`.
5. Make the folder `assets/cards/spirit-fox/` and save your files in it:
   - **`card.png`:** the art inside the card frame, portrait, about 600 × 760.
   - **`01-….png`, `02-….png`, …:** one picture, gif or clip per step. Steps are tied with the purple string in the order you list them.
   - **`final.glb`** (or `.mp4`, `.png`): the finished piece at the bottom, which isn't on the string.
6. Add or remove `stages` lines to match how many steps you have.

**To change the order of the cards,** move whole `{ … },` blocks up or down. The card numbers update themselves.

**To draw the whole card yourself,** frame and all, save it as `assets/cards/<id>/face.png` (about 750 × 1050) and set `face: "assets/cards/<id>/face.png"`.

You can link straight to a card: `art.html#vaya` opens with Vaya at the front.

## Music: the playlist and the corner player

There's **one** music player for the whole site, and you can see it in two places:

- **The corner player** is in the bottom right of every page. Press play, open the list, skip and shuffle. **Playlist** in the nav opens it too.
- **The Music page** has the big view: the cover, the full list, the gif or picture and description for each song, and a player bar. While you're on it, the corner player hides.

Pick a song on the Music page and it keeps playing in the corner while people look around the site. Pages switch without reloading, so the music doesn't stop.

The music pauses by itself when a video with sound plays (the trailer, a final video, a clip) and carries on when the video stops.

If someone refreshes the page, the player remembers the song and where it was. Some browsers want a click on play before they'll carry on.

**Files** go in `assets/music/`:

- **`cover.png`:** the square playlist cover.
- **`02.mp3`, `03.mp3`…:** the songs. Lengths fill in by themselves.
- **`01-art.gif`, `02-art.gif`…:** the gif or picture for each song.

Each track plays from one of these:

```js
src: "assets/music/02.mp3"                                       // a file in the site
soundcloud: "https://soundcloud.com/you/track-name"              // a SoundCloud track (must be public)
soundcloud: "https://soundcloud.com/you/sets/playlist", index: 2 // 3rd song of a playlist (count from 0)
```

Track 1 is already set to play the first song of your "Testing" playlist on SoundCloud.

**To add a track,** copy one `{ … },` block in `tracks`, paste it at the end and bump the numbers (`06.mp3`, `06-art.gif`). It shows up in both the corner player and the Music page.

## Team and Play Now

**Team (`TEAM`):**
- **What to add:** one `{ … },` block per person, with name, role, bio, photo and links.
- **Photos:** square, saved in `assets/team/`.
- **Adding someone:** copy a block and add a new photo path.

**Play Now (`PLAY`):**
- **The main button:** paste your itch.io page link into `itchUrl` and it switches on.
- **itch.io widget (optional):** on itch go to *Edit game → Distribute → Embed game*, copy the number in the embed link and put it in `itchEmbedId`.
- **Everything else:** the build notes, controls, platforms and version are all plain lists in the same block.

## Title font

The title, page headings and logo text use **New Rocker**, which Discord calls "Headbang". Seven spikier options are bundled:

| Try it | Font |
| --- | --- |
| `?title=metal-mania` | Metal Mania: spiky, claw-like tails |
| `?title=fruktur` | Fruktur: heavy, hooked blackletter |
| `?title=pirata-one` | Pirata One: sharp and narrow |
| `?title=grenze-gotisch` | Grenze Gotisch Black: sharp, chunky |
| `?title=unifrakturcook` | UnifrakturCook: classic blackletter |
| `?title=jim-nightshade` | Jim Nightshade: witchy, long sweeping strokes |
| `?title=eater` | Eater: very spiky and jagged |

**To try one,** add it to the end of any page's address, like `index.html?title=metal-mania`. It stays while you click around. Use `?title=reset` to go back.

**To keep one,** open `css/style.css`, find `--f-title` near the top and change `"New Rocker"` to the font's name.

**To use a logo image instead,** set `logo: "assets/site/logo.png"` in `SITE`.

## Colours and look

The top of `css/style.css` has all the colours. The alpenglow palette is:

- **Sky:** `--night`, `--dusk` and `--mauve`
- **Glow:** `--rose` and `--apricot`
- **Light sections:** `--snow`
- **The purple string:** `--string`
- **The purple glow around the title:** `--glow`

The clouds are pure CSS. They stop drifting for anyone who has "reduce motion" switched on.

## Where the code lives

```
index.html  concept.html  art.html  music.html  team.html  play.html
css/style.css       all the styling
js/content.js       ← YOUR CONTENT. The only file you need to edit.
js/site.js          shared: nav, placeholders, viewer, 3D, purple string, page switching
js/player.js        the music engine + corner player (shared by every page)
js/home.js  js/concept.js  js/art.js  js/music.js  js/team.js  js/play.js   one per page
assets/             your files
```

The six HTML pages share the same header and footer. If you change the nav in one, change it in all six.

---

## Put it on GitHub and test it

### 1. Make the repository

1. Sign in at [github.com](https://github.com). Make a free account if you don't have one.
2. Click **+** (top right) → **New repository**.
3. Name it, for example `cloudbreak`. Choose **Public**, because free accounts can only use GitHub Pages on public repositories. Click **Create repository**.

### 2. Upload the site

1. Unzip the site zip on your computer.
2. On the new, empty repository page, click **uploading an existing file**. On a repository that already has files, use **Add file → Upload files**.
3. Open the unzipped folder, select **everything inside it** (`index.html`, `css`, `js`, `assets` and the rest) and drag it all onto the page.
   ⚠️ Drag the *contents*, not the folder itself. Otherwise the site ends up one folder too deep and the link breaks.
4. Wait for every file to finish, then click **Commit changes**.
5. Check that the repository's main page lists `index.html`, `README.md`, `css`, `js` and `assets` at the top level.

> **About `.nojekyll`:** this hidden file tells GitHub to serve the site as it is. If your computer hid it and it didn't upload, add it: **Add file → Create new file**, name it `.nojekyll`, leave it empty and click **Commit changes**. The site works without it too.

### 3. Turn on GitHub Pages

1. In the repository, click **Settings**, then **Pages** in the left sidebar.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Set the branch to **main** and the folder to **/ (root)**, then click **Save**.
4. Wait a minute or two. The **Actions** tab shows a "pages build and deployment" run. When it has a green tick, the Pages settings show **"Your site is live at …"**. The address looks like:
   **`https://YOUR-USERNAME.github.io/cloudbreak/`**

### 4. Test it

Open the live link and go through this list:

- [ ] **Home:** the glowing title, centered nav, drifting clouds and labelled placeholders all show.
- [ ] **Page switching:** click every nav item. Each page should swap in smoothly, and the corner player should stay put.
- [ ] **Music across pages:**
  - [ ] Press play in the corner player (track 1 = your SoundCloud playlist).
  - [ ] Change pages a few times. The music should keep going.
  - [ ] Use the browser's back button. It should still be playing.
- [ ] **Music page:** it shows the same song. Pick another track, then go to Art, and the corner player is playing your pick.
- [ ] **Video pause:** music pauses when the trailer opens and comes back when you close it (once there's a trailer file).
- [ ] **Art:**
  - [ ] Arrows, the ← → keys and the dots all work.
  - [ ] "Learn more" scrolls to the process.
  - [ ] `…/art.html#vaya` opens Vaya's card.
- [ ] **Concept:** both boards show, and the string draws itself in as you scroll down.
- [ ] **Title fonts:** add `?title=metal-mania` to the address.
- [ ] **Phone:** open the link on your phone. Check the ☰ menu, the corner player, swiping the cards and the playlist.
- [ ] **Drop-in test:**
  1. In the repository, open `assets/cards/charyx/`.
  2. Click **Add file → Upload files** and upload a picture named **`card.png`**. Commit.
  3. Wait about a minute.
  4. Hard-refresh the Art page: **Ctrl + F5** on Windows, **Cmd + Shift + R** on Mac. Charyx's card shows your picture.

### 5. Updating it later

- **Text, links, cards and tracks:** open `js/content.js` on GitHub, click the ✏️ pencil, edit it, then **Commit changes**.
- **Files:** go into the folder and use **Add file → Upload files**. Uploading a file with the same name replaces the old one.
- **When changes show up:** every commit republishes the site in about a minute. Hard-refresh if you still see the old version.
- **Big files:** GitHub's website takes files up to **25 MB**. For bigger files, up to 100 MB, use [GitHub Desktop](https://desktop.github.com). Better still, put long videos on YouTube.

### 6. Letting other people edit

- **Collaborators:** go to **Settings → Collaborators → Add people** and invite them by username. They can edit and upload directly.
- **Anyone else:** they can **Fork** the repository, make changes and send you a **pull request** to approve.

### 7. If something's wrong

| Problem | Fix |
| --- | --- |
| The link shows a 404 page | Wait a couple of minutes. Check **Settings → Pages** is set to `main` and `/ (root)`. Make sure `index.html` is at the top of the repository, not inside another folder |
| A picture won't show | The name must match exactly, including capitals and the ending (`.png` vs `.jpg`). Check the path in `content.js`, then hard-refresh |
| Music won't play | Press play once (browsers block sound until you click). SoundCloud tracks must be public. Check the track has `src` or `soundcloud` in `content.js` |
| A page looks broken after an edit | You probably deleted a comma or quote in `content.js`. Press **F12 → Console** to see the line with the problem, or undo the last change |
| Red "404" lines in the console | Normal. Those are files the site is waiting for, and their placeholders show instead |

### Preview on your computer first (optional)

If you have Python installed, open a terminal in the site folder and run `python3 -m http.server`. Then go to http://localhost:8000. Everything works there, including music carrying on across pages.

Double-clicking `index.html` also opens the site. In that mode, though, each page fully reloads, so the music restarts when you change page, and video, 3D, YouTube and SoundCloud may not work.

---

## Checklist: every file the site is waiting for

Save a file with one of these names into its folder and it replaces that placeholder.

**`assets/site/`**

```
hero.mp4              Home page background video (loops, no sound) · 1920×1080 .mp4
hero-poster.jpg       Still frame shown while the video loads
trailer.mp4           Trailer video (opens from the Watch trailer button)
trailer-thumb.jpg     Trailer thumbnail · 16:9
home-card-1.png       Tilted card 1 on the home page · 600 × 840
home-card-2.png       Tilted card 2 on the home page · 600 × 840
```

**`assets/concept/`**

```
mood.png              Concept board "The idea": Mood board · 1200 × 900
inspiration.png       Concept board "The idea": Inspiration / reference · 1400 × 900
world.png             Concept board "The world": World / setting sketch · 1200 × 900
charyx.png            Concept board "The world": Charyx idea · 1000 × 1000
map.png               Concept board "The world": Map or layout sketch · 1400 × 900
```

**`assets/cards/charyx/`**

```
card.png              Charyx card art (inside the frame) · portrait ~600×760
01-thumbnails.png     Step 1: Thumbnails · 1600 × 1000
02-sketch.png         Step 2: Sketch · 1200 × 1200
03-turnaround.gif     Step 3: Turnaround · 1000 × 1000 · .gif
04-colour.png         Step 4: Colour · 1200 × 1200
final.glb             Final: Final model · .glb file
```

**`assets/cards/vaya/`**

```
card.png              Vaya card art (inside the frame) · portrait ~600×760
01-thumbnails.png     Step 1: Thumbnails · 1600 × 1000
02-sketch.png         Step 2: Sketch · 1200 × 1200
03-turnaround.gif     Step 3: Turnaround · 1000 × 1000 · .gif
04-colour.png         Step 4: Colour · 1200 × 1200
final.glb             Final: Final model · .glb file
```

**`assets/cards/golem/`**

```
card.png              The Golem card art (inside the frame) · portrait ~600×760
01-thumbnails.png     Step 1: Thumbnails · 1600 × 1000
02-sketch.png         Step 2: Sketch · 1200 × 1200
03-materials.png      Step 3: Materials · 1200 × 1200
final.glb             Final: Final model · .glb file
```

**`assets/cards/auphkei/`**

```
card.png              Auphkei card art (inside the frame) · portrait ~600×760
01-thumbnails.png     Step 1: Thumbnails · 1600 × 1000
02-sketch.png         Step 2: Sketch · 1200 × 1200
03-attacks.gif        Step 3: Attack ideas · 1280 × 720 · .gif
04-colour.png         Step 4: Colour · 1200 × 1200
final.mp4             Final: Boss fight · 1920 × 1080 · .mp4
```

**`assets/cards/environment/`**

```
card.png              The Environment card art (inside the frame) · portrait ~600×760
01-reference.png      Step 1: Reference · 1600 × 1000
02-blockout.png       Step 2: Blockout · 1600 × 900
03-paintover.png      Step 3: Paintover · 1600 × 900
04-lighting.mp4       Step 4: Lighting test · 1280 × 720 · .mp4
final.mp4             Final: Flythrough · 1920 × 1080 · .mp4
```

**`assets/cards/items/`**

```
card.png              The Items card art (inside the frame) · portrait ~600×760
01-sketches.png       Step 1: Sketches · 1600 × 1000
02-callouts.png       Step 2: Callouts · 1600 × 1000
03-icons.png          Step 3: Icons · 1200 × 1200
final.png             Final: Item sheet · 1920 × 1080
```

**`assets/cards/visuals/`**

```
card.png              The Visuals card art (inside the frame) · portrait ~600×760
01-vfx.gif            Step 1: VFX tests · 1280 × 720 · .gif
02-lighting.png       Step 2: Lighting · 1600 × 900
03-ui-mockup.png      Step 3: UI mockups · 1600 × 900
04-ui-motion.mp4      Step 4: UI in motion · 1280 × 720 · .mp4
final.mp4             Final: Visuals reel · 1920 × 1080 · .mp4
```

**`assets/music/`**

```
cover.png             Playlist cover · square ~1000×1000
01-art.gif            Track 1 gif or picture (shown while it plays) · square
02.mp3                Track 2 audio (.mp3)
02-art.gif            Track 2 gif or picture (shown while it plays) · square
03.mp3                Track 3 audio (.mp3)
03-art.gif            Track 3 gif or picture (shown while it plays) · square
04.mp3                Track 4 audio (.mp3)
04-art.gif            Track 4 gif or picture (shown while it plays) · square
05.mp3                Track 5 audio (.mp3)
05-art.gif            Track 5 gif or picture (shown while it plays) · square
```

**`assets/team/`**

```
member-1.png          Team member 1 photo/portrait · square ~800×800
member-2.png          Team member 2 photo/portrait · square ~800×800
member-3.png          Team member 3 photo/portrait · square ~800×800
member-4.png          Team member 4 photo/portrait · square ~800×800
```

**`assets/play/`**

```
cover.png             Play Now page cover / key art · 1600×900
```

