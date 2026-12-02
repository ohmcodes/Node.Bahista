# Features

## Done
- Falling-notes player on four string lanes (E A D G, plus a low-B lane when a sheet goes below E1) with a tappable fretboard strip (top row = open string, each row down = one fret, frets 0-12)
- Note names, fret numbers or solfege on the falling notes; optional fretting-finger badges 1-4 (index to pinky), 0 = open string
- Wait-for-me and Play-along modes; Perfect / Good / Bad / Missed judging, combo, score, 1-5 star result
- Microphone note detection with a YIN pitch tracker (works with a weak or missing fundamental, forgives octave slips), device picker (PC / tablet / USB-C), sensitivity, rhythm-only check
- Parts: bass line (you play, role `bassline`) and backing (chords/melody the app plays, role `backing`); backing sound toggle
- Toggles: note names / solfege / fret numbers / off, speed, string colors, hit effects
- Built-in bass sounds (electric, pick, fretless, synth bass, upright) plus organ, strings, lead and pluck for backing; SoundFont GeneralUser GS banks
- Library: 23 starter sheets (scales, root-fifth, rock, disco octaves, funk, reggae, 12-bar blues walking bass, jazz ii-V-I, Canon in D ground bass, Amazing Grace and public-domain tunes in the bass register), search, genre/level/parts filters, personal star ratings, local progress
- Moving background (drifting aurora glows + parallax stars, pulses on hits; toggleable)
- Dark/light theme with accent color dropdown
- Accounts: guest (local), Google, itch.io sign-in (needs client IDs in .env); Bearer-token sessions; progress syncs to the account (max-merge, offline-safe)
- Community ratings (average shown on cards) and per-sheet comments
- Sheet editor (#/edit): blank template or fork any sheet; note grid with draggable/resizable notes, part colors, snap, zoom, note names, lyrics; neck select (4-string E1-G4, 5-string, low register, wide) with open-string rows glowing in string colors; preview playback; save on device, import/export JSON
- Print / save as PDF: bass-clef staff (written an octave above sounding pitch) plus a 4/5-line TAB staff with fret numbers; only the bass line is engraved
- Share to community (signed in): validated, license required, owner-only updates; shows in the library with creator
- Full-screen button and hide-panel button in the player (iOS fallback included)
- LAN HTTPS (self-signed) so tablets/phones can use the microphone: https://<pc-ip>:3022
- Compose studio (#/compose): multi-track note grid, built-in instruments per track, volume/mute/solo, record from mic or MIDI input with count-in, export **MP3 / WAV / MIDI**, "Make lesson" to turn tracks into a bass practice sheet
- Tap-to-play fretboard: multi-touch notes, held notes that sustain, slide across strings; USB/Bluetooth MIDI input (Web MIDI)
- Game: challenge mode (play-along with fixed rules, speed multiplier), daily challenge, quick picks, per-sheet and global leaderboards (server, signed-in)
- Listen button: the whole sheet plays itself without stopping (both parts) as a demo
- "Mute my sounds": hear only your own bass (auto-enabled with the mic)
- Accent color picker as colored circles
- Import (#/import): MIDI, MusicXML, Bahista JSON, audio/video (beta offline transcriber, optional vocal reduction, tempo guess) and record-yourself-to-lesson
- 9 animated stage backgrounds (aurora, warp, synthwave, waves, fireflies, floating notes, equalizer, mix) that react to tempo and hits
- Volume slider; string colors; icon theme toggle; colored accent dropdown
- 8 hit-effect styles (sparks, ripples, fireworks, light beam, confetti, shockwave, stars, mix) scaled by Perfect/Good/Bad, red miss flash, combo milestone banner every 10
- Backing selector (bass line / metronome / both / off); "Hear only my bass" mutes everything the app plays (Listen still plays)
- SoundFonts: free GeneralUser GS bass programs via `npm run soundfonts`, plus upload your own .sf2 (kept on the device); used in the player, editor and composer
- Practice loop (A-B repeat), installable PWA with offline support (network-first service worker), generated icons
- Settings apply live while playing (switching parts mid-song re-requests the notes of the part you now play)
- Note grid view controls: size 60/65/75/80/100%, neck range, pan (pan tool, Space-drag, middle mouse), ctrl+wheel and pinch zoom, Fit to notes
- PC keys as a bass (player, editor, composer; default layout = one row per string, `[` / `]` slide the window by 5 frets) and Web MIDI input; **Step input** (type notes with keys/MIDI), record to a track from PC keys or MIDI
- Builds: itch.io HTML5 zip, Windows portable .exe (Electron), Android debug APK (Capacitor), all talking to bahista.ohmcodes.com
- Help page, footer with GitHub + donation links
- Daily incremental sheet harvester (separate worker, resumable, polite rate limit) with a **Mutopia Project** adapter (solo cello and double bass pieces, e.g. Bach cello suites) and an **Open Hymnal** adapter (hymns, bass voice = bass line), per-sheet license + source attribution, "New" badge and "Added today / this week" filter

## Planned
- **Verify on hardware:** real bass mic calibration (YIN thresholds on a real instrument), tablet/phone and itch embed microphone checks
- Optional double-stop detection (two-note chords through the mic)
- 5-string tuning option (low B lane as a full lane) and drop-D tuning option
- Slap / pop notation
- Backing drums
- Run the harvester once (`npm run harvest`) and commit the new bass sheets; regenerate media (`npm run media`) for the bass UI
- Builds still to run: itch zip, Windows exe, Android APK
