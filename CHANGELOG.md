# Changelog

## 0.1.0 - initial release: first release
- Bass guitar learning app: falling notes on four string lanes (E A D G, low-B lane when needed) onto a tappable fretboard strip (frets 0-12).
- Notes show names, fret numbers or solfege; optional fretting-finger badges 1-4 (0 = open string); tab solver (`public/js/engine/tab.js`) assigns string, fret and fretting finger per note with low-position, small-shift and 4-fret-stretch preferences.
- Parts: `B` bass line (the part you practise) and `K` backing (chords/melody the app plays); lesson note range 23 (low B) to 96.
- Microphone: YIN monophonic pitch tracker (`detectPitch`) with octave-slip forgiveness toward the expected note; the FFT `detectNotes` remains for tests. Audio transcriber is YIN-based and monophonic.
- Sounds: built-in WebAudio bass voices and backing voices; SoundFont GeneralUser GS bass programs (electric bass default, upright, pick, fretless, synth bass).
- PC keys in the default "4 rows = 4 strings" layout (`[` / `]` slide by 5 frets); 3-row and 2-row layouts available. Web MIDI input.
- Print/PDF: bass-clef staff plus a TAB staff with fret numbers (only the bass line is engraved).
- MIDI / MusicXML import: lowest-sounding track or staff = bass line, the rest = backing; off-neck lines are octave-folded onto E1-G4.
- Note grid editor with neck select (4-string, 5-string, low register, wide).
- 23 starter sheets (public domain or CC0 originals) in the library; community publishing, accounts, progress sync, challenge mode and leaderboards carried over from the base app.
- Harvester adapters: Mutopia (solo cello and double bass) and Open Hymnal (bass voice = bass line). Harvest state was reset; the harvester has not been run yet.
- Web, itch.io HTML5, Electron (Windows) and Capacitor (Android) builds from one `/public` frontend; Docker image is lean.
