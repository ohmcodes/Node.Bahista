export function renderHelp(view) {
  view.innerHTML = `<div class="help" style="max-width:780px">
  <h1>Help &amp; how-to</h1>
  <h2>Play a lesson</h2><ul>
    <li>Pick a sheet in the <b>Library</b>. Notes fall down the four string lanes (<b>E A D G</b>) toward the fretboard; play each note when it reaches the line. The number on a note is its <b>fret</b> (0 = open string).</li>
    <li><b>Wait mode</b>: the song pauses until you play the right note. <b>Play along</b>: it keeps going and grades your timing as Perfect / Good / Bad / Missed.</li>
    <li>Tap <b>Start</b>, then <b>Enable microphone</b> and play your real bass: plug it into the computer or phone through an audio interface / USB-C adapter, or put a mic near your amp. No bass handy? Tap the on-screen fretboard.</li>
  </ul>
  <h2>Microphone</h2><ul>
    <li>Works with a PC mic, a phone mic, a USB audio interface or a USB-C adapter — choose it in the device list. A direct line from the bass is the most accurate.</li>
    <li>Bahista tracks one note at a time (a bass is a single-note instrument), including the low E string at 41 Hz. Double stops and chords are checked one note after another.</li>
    <li>Needs HTTPS (or localhost). If notes are missed, raise <b>Sensitivity</b>; if random notes trigger, lower it. Keep the app's own sound off (the player turns on <b>Hear only my bass</b> automatically) so it does not hear itself.</li>
    <li>Tune up first: the lanes assume standard tuning <b>E1 A1 D2 G2</b>. A sheet that dips below E1 adds a low <b>B</b> string (5-string bass).</li>
  </ul>
  <h2>Practice options</h2><ul>
    <li><b>Play</b>: everything, the <b>bass line only</b> (your part; the backing plays itself) or <b>backing only</b>. The <i>Backing</i> list sets what the app plays for you: the backing part, a metronome, both, or nothing.</li>
    <li><b>Check</b>: <i>Pitch</i> needs the right notes; <i>Rhythm only</i> just needs you to play at the right moment.</li>
    <li><b>Fingers</b> shows which fretting-hand finger (1 index – 4 pinky) fits each note; <b>Notes</b> switches the labels between note names, fret numbers and Do-Re-Mi. String colors and hit effects are all adjustable.</li>
    <li>Loop a hard section with <b>Loop A / Loop B</b> and slow it down with <b>Speed</b>.</li>
  </ul>
  <h2>Microphone on a tablet / phone</h2><ul><li>Browsers only allow the mic on <b>https://</b> or localhost. Run <code>npm start</code> on your PC and open the <b>https://&lt;pc-ip&gt;:3022</b> address it prints on the tablet (accept the certificate warning once). Plain <code>http://ip:3021</code> cannot use the mic.</li></ul>
  <h2>Create your own sheets</h2><ul>
    <li><b>Create</b> opens a blank note grid (or edit any sheet - it forks a copy). Click to add notes, drag to move, drag the right edge to resize, right-click to delete. The glowing rows are the open strings. Blue = bass line (the part you practise), orange = backing (chords the app plays).</li>
    <li>Select a note to type a <b>lyric</b>. Lyrics show on the falling notes and in print.</li>
    <li><b>Print / PDF</b> makes an engraved bass-clef staff with a <b>TAB</b> staff underneath (bass is written an octave above it sounds); choose "Save as PDF" in the print dialog.</li>
    <li><b>Share to community</b> (sign in first) publishes it for everyone; pick a license and confirm you have the right to share it.</li></ul>
  <h2>Sounds (SoundFonts)</h2><ul><li>Pick <b>Sound</b> in the player, editor or composer: the built-in bass, the free 128-instrument bank installed on the server (<code>npm run soundfonts</code>) — its fingered bass is used by default — or add your own <b>.sf2</b> file. VST plugins cannot run inside a web page, so SoundFonts are the way to change the sound.</li><li>The first load of a big bank takes a moment; it is cached afterwards. Credits and licenses show under the selector.</li></ul>
  <h2>Import</h2><ul><li><b>Import</b> accepts MIDI, MusicXML, audio and video. In a MIDI / MusicXML file the lowest-sounding part becomes the bass line and the rest becomes backing; bass lines that sit off the neck are moved by octaves. Audio is transcribed on your device (beta: best for one clean bass recording) - always check and clean it in the editor. You can also <b>record yourself</b> playing a memorized line and turn it into a lesson.</li><li><b>Sheet PDF or photo</b> (png/jpg): read by the server with optical music recognition when the host has it installed (about 1-2 minutes). Always check the result in the editor.</li></ul>
  <h2>Game &amp; leaderboards</h2><ul><li>Open <b>Game</b> for the daily challenge and quick picks, or press <b>Play as challenge</b> on any sheet. Challenges play along in real time; Perfect/Good/Bad/Missed, combos and speed set your score. Sign in to appear on the leaderboards.</li></ul>
  <h2>Listen &amp; mute</h2><ul><li><b>▶ Listen</b> plays the whole sheet by itself so you can hear it first.</li><li><b>Hear only my bass</b> stops the app from sounding the notes you play, so you only hear your real instrument (turned on automatically when the microphone starts).</li></ul>
  <h2>Compose &amp; export</h2><ul><li><b>Compose</b>: add tracks, pick an instrument per track (finger bass, pick bass, fretless, synth bass, upright…), click the grid to add notes. <b>Record</b> captures your playing (mic or MIDI) into the selected track. Export <b>MP3 / WAV / MIDI</b>, or <b>Make lesson</b> to practice and share it.</li></ul>
  <h2>Playing on a tablet screen</h2><ul><li>Tap the fretboard strip: each column is a string, the top row is the open string and every row down is one fret. Tap several strings at once for double stops, hold to sustain, slide a finger along the string to glide. A USB / Bluetooth MIDI controller or MIDI-capable bass works too (Chrome/Edge).</li></ul>
  <h2>Christmas &amp; worship</h2><ul><li>Use the <b>🎄 Christmas</b>, <b>🙏 Worship hymns</b> and <b>✝ Easter</b> buttons in the Library. The hymns are public-domain four-part settings: the bass voice is your bass line, the other voices are the backing. Modern worship songs are copyrighted and cannot be included.</li></ul>
  <h2>Record yourself</h2><ul><li>In <b>Create</b> and <b>Compose</b> press <b>● Record</b> and choose <b>Real bass (microphone)</b> or <b>PC keys or MIDI</b>. After a 4-beat count-in your playing is written into the selected track.</li></ul>
  <h2>PC keys &amp; MIDI</h2><ul><li><b>PC keyboard</b> (default: <i>4 rows = 4 strings</i>): the <b>Z</b> row is the E string, the <b>A</b> row the A string, the <b>Q</b> row the D string and the <b>1</b> row the G string. The first key of each row is the open string, the next keys are frets 1–9. <code>[</code> and <code>]</code> slide the whole window up or down the neck (fret 0–9, 5–14, 10–19). Prefer notes? Switch <b>PC keys</b> to <i>3 rows</i> or <i>2 rows with sharps</i>. Works in the player, editor and composer.</li><li><b>MIDI</b>: plug in (USB or Bluetooth) and play — Chrome, Edge and Android Chrome support it. In <b>Create</b>, tick <b>Step input</b> to type notes with the PC keyboard or MIDI (Space = rest, Backspace = back).</li></ul>
  <h2>Note grid view</h2><ul><li><b>Size</b> (60–100%) and <b>Neck</b> (4-string, 5-string, low register, wide with backing) decide which rows you see. Pan with the ✋ button, Space-drag or middle mouse; zoom with ctrl+wheel or pinch; <b>Fit</b> jumps to your notes.</li></ul>
  <h2>Full screen</h2><ul><li>Use the ⛶ button on the stage; ☰ hides or shows the settings panel.</li></ul>
  <h2>Progress &amp; ratings</h2><ul><li>Stars and best scores save on this device (guest). Click the stars on a sheet to rate it.</li></ul>
  <h2>Coming next</h2><p class="muted">Sheet editor, multi-track composer with MP3 export, mini-game leaderboard, import from MIDI/MusicXML/audio, accounts and community sharing. See FEATURES.md.</p>
  </div>`;
}
