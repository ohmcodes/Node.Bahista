# Bahista — project handoff (read this first in a new session)

Everything needed to continue the project without the original conversation. Keep this file current: **update the "Status", "Backlog" and "Change log of this doc" sections whenever you finish work.** Repo: https://github.com/ohmcodes/Node.Bahista · Site: https://bahista.ohmcodes.com · Port **3021** (https dev port 3022).

## 1. What it is
A learn-bass-guitar app (brand **Bahista**; repo Node.Bahista). Notes fall down four string lanes (E, A, D, G; a low-B lane appears when a sheet goes below E1) onto a tappable fretboard strip. The app listens through the microphone (tablet / PC / USB-C mic) and either **waits** for the right notes or lets you **play along** with Perfect/Good/Bad/Missed scoring. Plus: community sheets, a note-grid sheet editor with a bass-clef + TAB print/PDF, a multi-track composer with MP3 export, imports (MIDI/MusicXML/audio), a game with leaderboards, SoundFonts, and builds for web, itch.io, Windows (Electron) and Android (Capacitor).

The repo was forked from an earlier prototype. The code was mechanically renamed; the prose was rewritten for bass in this pass.

## 2. Owner preferences (from the user; also in CLAUDE.md and Claude memory)
- Node.js conventions: tiny `server.js`, modular folders, `.env.example`, Dockerfile, docker-compose, and always-current README / CHANGELOG / FEATURES / developer docs / user docs / `docs/GUIDELINES.md` (add an entry for every non-obvious decision).
- Git: author `ohmcodes <ohmcodes@gmail.com>` (repo-local config); commit message ends with `Co-Authored-By: Mark-Oasan <markoasan@gmail.com>`; **never** add Claude/Anthropic as co-author. **Commit and push at the end of every phase** (standing approval). GitHub account for this repo is ohmcodes (credential helper pinned with `credential.https://github.com.username`).
- Model use when delegating: Haiku = scans/docs/harvest batches, Sonnet = code + tests, **Opus not run on every feature** (only on request / stubborn bugs).
- Run phases back-to-back without asking "what next?". Stop only for real blockers (credentials, product decisions).
- Footer copyright reads **© <year> ohmcodes.com**; donation links (BuyMeACoffee, PayPal, Patreon) are in `functions/config.js` and `public/js/config.js`.
- Title/branding in the UI is just **Bahista** (not "Node.Bahista").
- The user tests on a tablet/Android/iPad via the web first; microphone needs HTTPS (see §6).
- Deployment: the Docker image is **lean, nothing baked in**; the owner's own startup script runs `deploy/runtime-steps.txt`.

## 3. Architecture
```
server.js                  tiny entry (http 3021 + self-signed https 3022 in dev)
libs/app.js                express app, CORS allow-list, static /public, rebuilds sheet index at start
libs/db.js                 node:sqlite (users, sessions, progress, ratings, comments, scores); data/bahista.db
libs/https.js              self-signed LAN cert (SAN = localhost + LAN IPs) so tablets can use the mic
libs/rateLimit.js          in-memory limiter
routes/                    auth, social (progress/ratings/comments), scores (leaderboards), community (publish), omr, me, index
functions/                 auth (Bearer sessions, Google/itch verify), notation (starter-sheet notation + rebuildIndex), config, harvestStatus,
                           moderation, omr (optional Audiveris), midi (re-export)
public/                    the whole frontend: vanilla ES modules, NO build step
  index.html, css/theme.css, sw.js (network-first), manifest.webmanifest, icons/, favicon.svg, auth-itch.html
  js/app.js                router (#/ , #/play/<id>, #/game[/<id>], #/edit[/<id>], #/compose[/<id>], #/import, #/help, #/profile), theme, footer, account
  js/engine/player.js      lesson clock + judging (wait / follow / demo(Listen) / A-B loop / metronome), settings applied live
  js/engine/stage.js       canvas: falling notes on four string lanes, fretboard strip, 9 backgrounds, 8 hit effects, multi-touch
  js/engine/tab.js         string + fret + fretting-finger solver (dynamic programming; replaces the earlier fingering heuristic)
  js/audio/                synth.js (built-in bass + backing voices, damper), sf.js (SoundFont engine via vendored SpessaSynth), shared.js (ONE shared Synth),
                           export.js (offline render + MP3/WAV/MIDI, real-time capture for SoundFonts), pckeys.js (PC key layouts + Web MIDI), recorder.js (mic or PC keys/MIDI recording)
  js/mic/                  detect.js (YIN detectPitch for live mic; FFT detectNotes kept for tests), mic.js (device picker, onsets/offs)
  js/editor/               roll.js (note grid: neck select, size, pan/zoom/pinch, step cursor, string-colored open rows), engrave.js (bass-clef + TAB SVG for print/PDF)
  js/shared/               lesson.js (validation/finalize, note range 23-96, shared with the server), midi.js, musicxml.js, transcribe.js (audio->notes, YIN, monophonic), zip.js (.mxl)
  js/ui/                   library, playerView, editor, compose, import, game, help, account, profile, soundPicker, store (localStorage), wake
  vendor/                  lame.min.js (MP3, LGPL), spessasynth/ (bundled worklet synth, Apache-2.0)
  sheets/                  starter/ (committed), harvested/ + community/ + index.json (generated, gitignored)
scripts/                   build-sheets, sheets-src (starter sheets, B: and K: lines), harvest/ (run, worker, check, reclassify, adapters/mutopia + openhymnal),
                           fetch-soundfonts (+ soundfonts.config.json), check-assets, build-all (client bundle + itch zip), build-apk, make-keystore, make-icons, media/ (run, capture, itch)
electron/main.cjs          Windows shell (custom secure scheme app://bahista)
deploy/                    Caddyfile, runtime-steps.txt, run-steps.sh
test/                      core, api, midi, import, hymns, syntax (parses every JS file), fixtures/
docs/                      DEVELOPER.md, USER.md, GUIDELINES.md (the "why"), HANDOFF.md (this), media/ (README gallery)
itch/                      generated cover/banner/social + DESCRIPTION.md (itch page text + butler commands)
```
Data model: **lesson JSON** `{id,title,composer,genre,level,bpm,timeSig,parts:['B','K'],tracks:[{part:'B'|'K',role:'bassline'|'backing',notes:[{t,d,midi,lyric?,s?,f?}]}],license,source,creator,minMidi,maxMidi,duration,noteCount}`. Times are **beats** (quarter notes); `midi` is the sounding pitch in 23-96. `s` (string) and `f` (fretting finger) override the solver when set. Every sheet needs a `license` and `source` (index drops sheets without a license). Player setting `parts`: `all` | `B` | `K`.

## 4. Commands
```powershell
npm install ; npm start          # http://localhost:3021  https://<pc-ip>:3022
npm test                         # 32 tests incl. syntax parse of every JS file — run before every commit
npm run harvest                  # import free sheets (Mutopia cello/double bass + Open Hymnal bass voice) — idempotent, resumable, daily via harvest:daemon
npm run soundfonts               # free GeneralUser GS bass bank into public/soundfonts
npm run build:sheets | harvest:reclassify | icons
npm run build:itch | build:electron | build:apk   # dist/itch/*.zip, dist/electron/*.exe, dist/android/*.apk
npm run keystore                 # Android release keystore (secrets/, gitignored)
npm run media                    # screenshots, demo mp4/gif, itch cover/banner/text, README gallery (Playwright + Edge, ffmpeg-static)
```
Env for packaging: `JAVA_HOME=C:\Java\jdk-17.0.21+9`, `ANDROID_HOME=C:\Users\ohmco\AppData\Local\Android\Sdk`. Capacitor is pinned to **v6** (v7+ needs JDK 21). ffmpeg is not installed system-wide (media uses `ffmpeg-static`).

## 5. Status: just forked and converted
- **Done in this pass:** the earlier app was converted to a bass guitar app in code and the prose was rewritten to match (README, FEATURES, CHANGELOG reset to 0.1.0, CLAUDE, DEVELOPER, USER, GUIDELINES, this file). Key changes: four string lanes plus an optional low-B lane; tab solver (`engine/tab.js`); YIN pitch detection for the mic and the transcriber; `B`/`K` parts instead of a right/left split; bass-clef + TAB engraver (bass written an octave above sounding); note-grid editor with neck select; PC keys as one row per string; MIDI/MusicXML import folds the lowest part to the bass line and octave-folds it onto the neck (`fitNeck`); bass-only SoundFont programs (GM 33 default, 32, 34, 35, 38); 23 starter sheets (scales, root-fifth, rock, disco octaves, funk, reggae, 12-bar blues walking bass, jazz ii-V-I, Canon in D ground bass, Amazing Grace and public-domain tunes moved to the bass register); harvester now pulls Mutopia solo cello/double bass and Open Hymnal hymns (bass voice = bass line).
- **Verified:** `npm test` passes (32 tests).
- **Harvest:** `data/harvest-state.json` was reset to empty. The harvester has **not** been run for Bahista.
- **NOT verified:** real bass through the microphone (YIN thresholds only checked on synthetic input), tablet/phone mic, APK on a device, Google/itch sign-in (no client IDs), itch embed mic permission, Docker run, DNS/TLS on bahista.ohmcodes.com, real MIDI/PC-key hardware, media regeneration for the bass UI.

## 6. Gotchas (learned the hard way)
- **Mic needs a secure context.** `http://192.168.x.x:3021` cannot use it → open `https://<pc-ip>:3022` (self-signed; accept once) or localhost. Production: HTTPS via the reverse proxy.
- **No build step ⇒ a syntax error ships.** `test/syntax.test.js` parses every JS file; always run `npm test` before committing.
- **Don't put `//` comments in the middle of one-line statements** when patching (it swallows the rest of the line).
- Browser module cache: after editing JS, hard-reload; test with `?v=N` on the page URL does not bust imported modules — reload the tab.
- The header theme button id is `themeBtn`; the player panel has its own `#mode` select (duplicate ids confused tests once).
- YIN is monophonic: a bass line with a chord underneath will be read as one pitch. Chords are out of scope until double-stop detection exists (backlog).
- Windows/Git-bash: `pkill` doesn't exist (use PowerShell `Stop-Process` on the port); `gradlew.bat` must be run as `.\gradlew.bat`; Node 24 needs `node --test test/*.test.js` (not the dir).
- `node:sqlite` is built in (experimental warning); no native modules to compile.
- Heredocs with quotes/backticks break in bash tool calls: write patch scripts to a file and run them.
- Electron needs `signAndEditExecutable:false` (no cert / symlink privileges); the exe is unsigned and has no embedded icon.
- Android: the `sdkmanager` wrapper now launches an "Android CLI" with a terms prompt — don't use it; Gradle auto-downloads the needed SDK platform.
- **Committed on purpose** (no fresh harvest/download needed to deploy): `public/sheets/harvested/`, `public/soundfonts/*.sf2` (**Git LFS**; run `git lfs install` + `git lfs pull` on fresh clones/servers) + `soundfonts/manifest.json`, `data/harvest-state.json`. Still gitignored: `public/sheets/index.json` (rebuilt at server start / by `build-all`), `public/sheets/community/` (user content), `data/*` (db, certs, logs, caches), `dist/`, `android/`, `build/`, `media-out/`.
- **Container data is persistent (owner):** see DEVELOPER.md "Persistent containers" for the volume model (`data`, `community`, `live`, `soundfonts`) and the procedure to drop Git LFS after the first deploy.
- **LFS bandwidth:** GitHub free LFS is 1 GB storage + 1 GB/month bandwidth. Converting the banks to compressed SF3, or hosting them on a CDN and pointing the manifest at it, would reduce this.
- Cloudflare-protected sites (CPDL) cannot/should not be crawled; only adapters whose robots.txt/licence were verified are enabled (Mutopia, Open Hymnal).
- VST plugins cannot run in a browser → SoundFonts are the supported way to change the sound.
- **Deploy error "Cannot find package 'dotenv'"** = a container started without `npm ci --omit=dev` (the image bakes no npm). Every container needs the install step; the image ENTRYPOINT (`deploy/run-steps.sh`) does it for web and harvester. If you override the entrypoint with your own script, run `npm ci --omit=dev` in each container before `node server.js` / `node scripts/harvest/worker.js`.

## 6b. Is re-running the scripts the same as the committed data?
- **SoundFonts:** yes — fixed download URLs; `soundfonts.config.json` records each bank's SHA-256 and `fetch-soundfonts.js` / `check-assets.js` report "identical" or "upstream changed". GeneralUser GS is fetched from the author's `main` branch, so it could change upstream.
- **Open Hymnal:** deterministic for the pinned edition files (cached); if the site retires those file names the adapter fails until the names in `openhymnal.js` are updated.
- **Mutopia:** NOT identical over time — the catalogue grows, the first run is capped at 400 new pieces per adapter, and files carry an `addedAt` timestamp. Running `npm run harvest` on the committed tree is idempotent (existing files are skipped) and only adds new pieces.
- Difficulty labels come from heuristics in code; re-running `harvest:reclassify` with changed thresholds relabels everything.

## 7. Backlog / ideas (not done)
- **Run the harvester:** `npm run harvest` (Mutopia cello/double bass + Open Hymnal bass voice) from the reset state, check the output against the license rules, then commit the new sheets and `data/harvest-state.json`.
- **Run media:** `npm run media` to regenerate screenshots, demo video, itch assets and the README gallery for the bass UI.
- **Builds:** `npm run build:itch`, `npm run build:electron`, `npm run build:apk`; check each one loads and uses the bass sheets.
- **Real-bass mic calibration on hardware:** tune the YIN thresholds and the octave-slip forgiveness with a real bass and a tablet/phone (`Mic.sens`, `detect.js`).
- Optional double-stop detection (two-note chords through the mic).
- 5-string tuning option (low B as a full lane) and drop-D tuning option.
- Slap / pop notation.
- Backing drums.
- Verify on real devices: APK on a phone/emulator, itch embed mic, Docker run, MIDI controller.
- Google/itch OAuth: needs `GOOGLE_CLIENT_ID` / `ITCH_CLIENT_ID` in `.env`; itch-in-iframe and Electron/Capacitor sign-in flows are not designed (redirect URI is origin-based).
- Sheet image/PDF → lesson exists (functions/omr.js, routes/omr.js) but needs Audiveris installed on the server (`AUDIVERIS_CMD`); not verified against a real Audiveris run. Still open: voice separation (Demucs) for audio import; ML transcriber behind `transcribe()`.
- Sign Windows exe (needs a code-signing cert). Play: build script done (`npm run keystore`, `npm run build:apk -- --release`); still needs a Play Console account + listing.
- `harvest:check` expects ≥100 licensed sheets; re-check after the first bass harvest.

## 8. How to resume in a fresh session
1. `git pull` (+ `git lfs pull`), `npm install`, `npm test`, `npm start`. Starter sheets are in the repo; `npm run harvest` / `npm run soundfonts` are only for adding NEW content (then commit the results).
2. Read `CLAUDE.md` (rules), this file, `docs/GUIDELINES.md` (decisions), `FEATURES.md` / `CHANGELOG.md`.
3. Pick from §7, implement, add tests, update docs (FEATURES, CHANGELOG, GUIDELINES, help page text in `public/js/ui/help.js`, this file), run `npm test`, run `npm run media` if the UI changed, commit + push.
4. For UI verification use the in-app browser against http://localhost:3021 (hard-reload after edits).

## 9. Change log of this doc
- 2026-12-02: forked from an earlier prototype and converted to Bahista (bass guitar). Docs rewritten for bass; harvest state reset; backlog reset to the bass items above.
- 2026-12-01: 0.17.0 backlog sweep of the earlier app (mxl, engraver, moderation/profile, anti-cheat timing, hymn levels, Play release build) — earlier history is not carried into this repo.
- Note: `npm run harvest` has not been run yet; only the 23 starter sheets exist.
