## Quick context

This is a small static frontend project (HTML/CSS/JS) that implements a local music player.
There is no build system or package manager. Open `index.html` in a browser or serve the folder with a simple static server.

Key files/directories
- `index.html` — page markup and DOM hooks (ids/classes) used by the JS.
- `script.js` — single JS entry point. Controls audio, UI state, and song metadata.
- `style.css` — styling and layout.
- `songs/` — mp3 files named numerically (1.mp3, 2.mp3, ...).
- `covers/` — cover images referenced by `script.js`.
- assets: `bg.jpg`, `playing.gif`, `logo.png` used directly in the UI.

Big-picture flows and conventions
- The UI is static in `index.html`: each `.songItem` contains an <img>, `.songName`, and an <i> play icon whose `id` is the song index (0-based). `script.js` populates images/text from the `songs` array.
- `script.js` holds the authoritative `songs` array (songName, filePath, coverPath). To add/remove songs update this array and the files under `songs/` and `covers/`.
- Play controls map by index: play icon `id` -> index in `songs` -> `audio.src = songs[index].filePath`.
- Font Awesome classes are used to toggle play/pause state: replace `fa-play-circle` <-> `fa-pause-circle`.

Run / debug notes (practical steps)
- There is no build step. To preview: open `index.html` in a browser or run a local server (recommended for audio):
  - Python: `python -m http.server 8000` (then open `http://localhost:8000`)
  - Node: `npx serve .` (if you have Node)
- Open DevTools console — the app logs "Welcome to Spotify" at startup. Check for runtime errors from `script.js`.
- Browser autoplay policies: playback is initiated by user clicks in this UI; if you automate testing, expect modern browsers to block autoplay unless allowed.

Important, discoverable issues & gotchas
- The progress bar is partly implemented but commented out in `index.html` and the `myProgressBar` variable is commented out in `script.js`. Despite that, `audioElement.timeupdate` references `myProgressBar.value` which will throw when the element is missing. Fix: either uncomment the input in `index.html` and the `myProgressBar` var, or remove/update the `timeupdate` handler.
- Several entries in `songs` use duplicate `filePath` values (e.g. multiple entries point to `songs/2.mp3`). Treat that as intentional or a likely data bug when adding new files.
- `audioElement.loop = true` is set in multiple places (play handlers). The player keeps looping a single track by design.

Common edits examples
- Add a new song: add `N.mp3` to `songs/`, `covers/N.jpg` to `covers/`, then append an entry to the `songs` array in `script.js` and add a corresponding `.songItem` block in `index.html` (or change `script.js` to render the list dynamically).
- Change song metadata: edit the `songs` array in `script.js` — `songName` appears in `masterSongName` when playing.
- Replace the progress UI: implement the `<input id="myProgressBar">` in `index.html`, restore `let myProgressBar = ...` in `script.js`, and wire the `change` handler (currently commented out).

Search targets for code changes
- UI hooks / ids: `masterPlay`, `masterSongName`, `gif`, `next`, `previous`, `.songItem`, `.songItemPlay` (defined in `index.html`).
- Data: `songs` array in `script.js`.
- Styling: `style.css` for layout adjustments and responsive rules.

If anything here is unclear or you'd like the file to include examples (small snippets) for common tasks (add song, fix progress bar), tell me which task and I'll add a short how-to.
