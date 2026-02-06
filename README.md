<!-- prettier-ignore -->
# 🎧 White Noise Prime — Local Ambient Player

![logo](logo.png)

A lightweight, static HTML/CSS/JS ambient sound player. Play local MP3s, browse covers, and relax.

---

## ✨ Highlights
- Single-file frontend: `index.html`, `style.css`, `script.js`.
- Media-driven: MP3s live in `songs/`, covers in `covers/` (files named numerically).
- Minimal dependencies: only Font Awesome is loaded for icons.

## 🚀 Quick start (PowerShell)
Serve the folder (recommended) to avoid browser file:// audio restrictions:

```powershell
# from project root (Windows PowerShell)
python -m http.server 8000
# Open http://localhost:8000 in your browser
```

Alternative (Node.js):

```powershell
npx serve .
```

Tip: DevTools Console shows `Welcome to Spotify` on load — use that to confirm `script.js` executed.

---

## 📁 Project structure

- `index.html` — static UI and DOM hooks (key ids/classes: `masterPlay`, `masterSongName`, `gif`, `next`, `previous`, `.songItem`, `.songItemPlay`).
- `script.js` — app logic: `songs` array + audio control and UI wiring.
- `style.css` — presentation and responsive rules.
- `songs/` — local MP3 files (1.mp3, 2.mp3, ...).
- `covers/` — cover images (1.jpg, 2.jpg, ...).
- `logo.png`, `playing.gif`, `bg.jpg` — small assets used by the UI.

---

## 🧭 How it works

- On load, `script.js` maps the `songs` array (index-aligned) to the existing `.songItem` elements and sets their image and title.
- Clicking a track's play icon sets `audio.src = songs[index].filePath` and updates the master controls and UI classes (`fa-play-circle` ⇄ `fa-pause-circle`).
- There is a single `Audio` instance (`audioElement`) used throughout — playback state is centralized there.

---

## ✍️ Editing & customization

- Add a song:
  1. Add `N.mp3` to `songs/` and `N.jpg` to `covers/`.
  2. Append an object to the `songs` array in `script.js`: `{ songName: "My Track", filePath: "songs/N.mp3", coverPath: "covers/N.jpg" }`.
  3. Add another `.songItem` element in `index.html` (or refactor rendering into `script.js` for dynamic lists).

- Change theme: modify `style.css` — the layout uses a single `.container` and `.bottom` player bar.

Small example: to make the list dynamic (scripting hint) — render `.songItem` nodes from the `songs` array instead of duplicating markup in `index.html`.

---

## ⚠️ Known issues & gotchas (discoverable)

- Progress bar: in some edits the `<input id="myProgressBar">` is commented out in `index.html` while `script.js` references `myProgressBar`. If you see a runtime error in the Console, restore the input or remove the `timeupdate` reference.
- Duplicate filePaths: several `songs` entries currently reference `songs/2.mp3` — verify `filePath` values when adding tracks.
- Looping: `audioElement.loop = true` is set in multiple places — the player will repeat the currently playing track unless you change that behavior.

---

## 🛠 Debugging tips

- Open DevTools → Console for runtime errors.
- Network tab: verify MP3 and image assets are served (200 responses).
- If audio fails to play, look for autoplay policy warnings — user gesture is required to start playback in many browsers.

---

## 🙌 Next improvements (optional)

- Render the playlist dynamically from `script.js` (reduces manual HTML edits when adding/removing songs).
- Add a play-mode toggle (repeat/none/shuffle) and a volume control.
- Implement persistent settings (localStorage) for last-played track and volume.

---

If you'd like, I can implement any of the above improvements (dynamic rendering, fixed progress bar, or play-mode controls) and submit the changes here.

Enjoy the calm — press play. 🎶
