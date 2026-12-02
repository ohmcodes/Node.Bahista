// Starter sheets in compact notation. Compiled by scripts/build-sheets.js.
// Token: NOTE[+NOTE...]:BEATS   (e.g. E1:1  F#1:0.5  C3+E3+G3:2  R:1 = rest). '|' is ignored (bar line).
// B = the bass line you practise (E1 = open low E string, G2 = open G string). K = backing (chords / melody the app plays for you).
// Only public-domain melodies or original exercises (CC0). Public-domain tunes are moved down into the bass register.
const PD = 'Public Domain';
const ORIG = 'CC0 (original exercise)';
const x = (tok, n) => Array.from({ length: n }, () => tok).join(' '); // repeat a token: x('A1:0.5', 8)

export default [
  {
    id: 'ode-to-joy', title: 'Ode to Joy (bass register)', composer: 'L. v. Beethoven', genre: 'classical', level: 'beginner',
    bpm: 100, key: 'C', license: PD,
    B: 'E2:1 E2:1 F2:1 G2:1 | G2:1 F2:1 E2:1 D2:1 | C2:1 C2:1 D2:1 E2:1 | E2:1.5 D2:0.5 D2:2 | E2:1 E2:1 F2:1 G2:1 | G2:1 F2:1 E2:1 D2:1 | C2:1 C2:1 D2:1 E2:1 | D2:1.5 C2:0.5 C2:2',
    K: 'C3+G3:4 | G2+D3:4 | C3+G3:4 | G2+D3:4 | C3+G3:4 | G2+D3:4 | C3+G3:4 | G2+C3:4',
  },
  {
    id: 'twinkle-twinkle', title: 'Twinkle, Twinkle, Little Star (bass register)', composer: 'Traditional', genre: 'nursery', level: 'beginner',
    bpm: 100, key: 'C', license: PD,
    B: 'C2:1 C2:1 G2:1 G2:1 | A2:1 A2:1 G2:2 | F2:1 F2:1 E2:1 E2:1 | D2:1 D2:1 C2:2 | G2:1 G2:1 F2:1 F2:1 | E2:1 E2:1 D2:2 | G2:1 G2:1 F2:1 F2:1 | E2:1 E2:1 D2:2 | C2:1 C2:1 G2:1 G2:1 | A2:1 A2:1 G2:2 | F2:1 F2:1 E2:1 E2:1 | D2:1 D2:1 C2:2',
    K: 'C3+E3+G3:4 | F3+A3+C4:2 C3+E3+G3:2 | F3+A3+C4:2 C3+E3+G3:2 | G2+B2+D3:2 C3+E3+G3:2 | C3+E3+G3:2 G2+B2+D3:2 | C3+E3+G3:2 G2+B2+D3:2 | C3+E3+G3:2 G2+B2+D3:2 | C3+E3+G3:2 G2+B2+D3:2 | C3+E3+G3:4 | F3+A3+C4:2 C3+E3+G3:2 | F3+A3+C4:2 C3+E3+G3:2 | G2+B2+D3:2 C3+E3+G3:2',
  },
  {
    id: 'mary-had-a-little-lamb', title: 'Mary Had a Little Lamb (bass register)', composer: 'Traditional', genre: 'nursery', level: 'beginner',
    bpm: 110, key: 'C', license: PD,
    B: 'E2:1 D2:1 C2:1 D2:1 | E2:1 E2:1 E2:2 | D2:1 D2:1 D2:2 | E2:1 G2:1 G2:2 | E2:1 D2:1 C2:1 D2:1 | E2:1 E2:1 E2:1 E2:1 | D2:1 D2:1 E2:1 D2:1 | C2:4',
    K: 'C3:4 | C3:4 | G2:4 | C3:4 | C3:4 | C3:4 | G2:2 G2:2 | C3:4',
  },
  {
    id: 'hot-cross-buns', title: 'Hot Cross Buns (bass register)', composer: 'Traditional', genre: 'nursery', level: 'beginner',
    bpm: 100, key: 'C', license: PD,
    B: 'E2:1 D2:1 C2:2 | E2:1 D2:1 C2:2 | C2:0.5 C2:0.5 C2:0.5 C2:0.5 D2:0.5 D2:0.5 D2:0.5 D2:0.5 | E2:1 D2:1 C2:2',
    K: 'C3:4 | C3:4 | C3:4 | C3:4',
  },
  {
    id: 'row-your-boat', title: 'Row, Row, Row Your Boat (bass register)', composer: 'Traditional', genre: 'nursery', level: 'beginner',
    bpm: 100, key: 'C', license: PD,
    B: 'C2:1 C2:1 C2:0.67 D2:0.33 E2:1 | E2:0.67 D2:0.33 E2:0.67 F2:0.33 G2:2 | C3:0.33 C3:0.33 C3:0.33 G2:0.33 G2:0.33 G2:0.33 E2:0.33 E2:0.33 E2:0.33 C2:0.33 C2:0.33 C2:0.33 | G2:0.67 F2:0.33 E2:0.67 D2:0.33 C2:2',
    K: 'C3+G3:3 | C3+G3:3 | C3+G3:3 | G2+B2:1 C3+G3:2',
  },
  {
    id: 'jingle-bells', title: 'Jingle Bells (chorus) (bass register)', composer: 'J. Pierpont', genre: 'holiday', level: 'beginner',
    bpm: 120, key: 'C', license: PD,
    B: 'E2:1 E2:1 E2:2 | E2:1 E2:1 E2:2 | E2:1 G2:1 C2:1.5 D2:0.5 | E2:4 | F2:1 F2:1 F2:1.5 F2:0.5 | F2:1 E2:1 E2:1 E2:0.5 E2:0.5 | E2:1 D2:1 D2:1 E2:1 | D2:2 G2:2',
    K: 'C3+E3:4 | C3+E3:4 | C3+E3:4 | C3+E3:4 | F3+A3:4 | C3+E3:4 | G2+B2:2 C3+E3:2 | G2+B2:4',
  },
  {
    id: 'frere-jacques', title: 'Frère Jacques (bass register)', composer: 'Traditional', genre: 'nursery', level: 'beginner',
    bpm: 110, key: 'C', license: PD,
    B: 'C2:1 D2:1 E2:1 C2:1 | C2:1 D2:1 E2:1 C2:1 | E2:1 F2:1 G2:2 | E2:1 F2:1 G2:2 | G2:0.5 A2:0.5 G2:0.5 F2:0.5 E2:1 C2:1 | G2:0.5 A2:0.5 G2:0.5 F2:0.5 E2:1 C2:1 | C2:1 G1:1 C2:2 | C2:1 G1:1 C2:2',
    K: 'C3:4 | C3:4 | C3:4 | C3:4 | C3:4 | C3:4 | C3+G3:2 G2+D3:2 | C3:4',
  },
  {
    id: 'happy-birthday', title: 'Happy Birthday to You (bass register)', composer: 'M. & P. Hill', genre: 'folk', level: 'beginner',
    bpm: 100, key: 'C', license: PD,
    B: 'G2:0.75 G2:0.25 A2:1 G2:1 C3:1 | B2:2 R:1 | G2:0.75 G2:0.25 A2:1 G2:1 D3:1 | C3:2 R:1 | G2:0.75 G2:0.25 G3:1 E3:1 C3:1 | B2:1 A2:1 R:1 | F3:0.75 F3:0.25 E3:1 C3:1 D3:1 | C3:2 R:1',
    K: 'C3+E3:3 | G2+B2:3 | G2+B2:3 | C3+E3:3 | C3+E3:3 | C3+E3:3 | F3+A3:3 | C3+E3:3',
  },
  {
    id: 'minuet-in-g', title: 'Minuet in G (simplified) (bass register)', composer: 'C. Petzold', genre: 'classical', level: 'intermediate',
    bpm: 120, key: 'G', license: PD,
    B: 'D3:1 G2:0.5 A2:0.5 B2:0.5 C3:0.5 | D3:1 G2:1 G2:1 | E3:1 C3:0.5 D3:0.5 E3:0.5 F#3:0.5 | G3:1 G2:1 G2:1 | C3:1 D3:0.5 C3:0.5 B2:0.5 A2:0.5 | B2:1 C3:0.5 B2:0.5 A2:0.5 G2:0.5 | F#2:1 G2:0.5 A2:0.5 B2:0.5 G2:0.5 | B2:3',
    K: 'G3+B3:3 | G3+B3:3 | C3+E3:3 | B2+D3:3 | A2+C3:3 | G2+D3:3 | D3+A3:3 | G2+D3:3',
  },
  {
    id: 'ex-open-strings', title: 'Open Strings (E A D G)', composer: 'Exercise', genre: 'technique', level: 'beginner',
    bpm: 70, key: 'E', license: ORIG,
    B: 'E1:1 A1:1 D2:1 G2:1 | G2:1 D2:1 A1:1 E1:1 | E1:2 A1:2 | D2:2 G2:2 | G2:2 D2:2 | A1:2 E1:2 | E1:1 E1:1 A1:1 A1:1 | E1:4',
  },
  {
    id: 'ex-first-frets', title: 'First Frets on the E String', composer: 'Exercise', genre: 'technique', level: 'beginner',
    bpm: 70, key: 'E', license: ORIG,
    B: 'E1:1 F1:1 F#1:1 G1:1 | G#1:1 G1:1 F#1:1 F1:1 | E1:1 F#1:1 G#1:1 A1:1 | G#1:1 F#1:1 E1:2 | E1:1 G1:1 A1:1 G1:1 | E1:4',
  },
  {
    id: 'ex-c-major-scale', title: 'C Major Scale (A string, 3rd fret)', composer: 'Exercise', genre: 'technique', level: 'beginner',
    bpm: 80, key: 'C', license: ORIG,
    B: 'C2:1 D2:1 E2:1 F2:1 | G2:1 A2:1 B2:1 C3:1 | B2:1 A2:1 G2:1 F2:1 | E2:1 D2:1 C2:2',
    K: 'C3+G3:4 | C3+G3:4 | C3+G3:4 | C3+G3:4',
  },
  {
    id: 'ex-e-major-scale', title: 'E Major Scale (one octave)', composer: 'Exercise', genre: 'technique', level: 'beginner',
    bpm: 80, key: 'E', license: ORIG,
    B: 'E1:1 F#1:1 G#1:1 A1:1 | B1:1 C#2:1 D#2:1 E2:1 | D#2:1 C#2:1 B1:1 A1:1 | G#1:1 F#1:1 E1:2',
  },
  {
    id: 'ex-minor-pentatonic', title: 'A Minor Pentatonic (box 1 and up)', composer: 'Exercise', genre: 'technique', level: 'intermediate',
    bpm: 90, key: 'Am', license: ORIG,
    B: 'A1:0.5 C2:0.5 D2:0.5 E2:0.5 G2:0.5 A2:0.5 C3:0.5 D3:0.5 | D3:0.5 C3:0.5 A2:0.5 G2:0.5 E2:0.5 D2:0.5 C2:0.5 A1:0.5 | A1:1 C2:1 D2:1 E2:1 | A1:4',
    K: 'A2+E3:4 | A2+E3:4 | A2+E3:4 | A2+E3:4',
  },
  {
    id: 'ex-root-fifth', title: 'Root–Fifth Pattern (C - Am - F - G)', composer: 'Exercise', genre: 'pop', level: 'beginner',
    bpm: 90, key: 'C', license: ORIG,
    B: 'C2:1 G2:1 C2:1 G2:1 | A1:1 E2:1 A1:1 E2:1 | F1:1 C2:1 F1:1 C2:1 | G1:1 D2:1 G1:1 D2:1',
    K: 'C3+E3+G3:4 | A2+C3+E3:4 | F2+A2+C3:4 | G2+B2+D3:4',
  },
  {
    id: 'ex-eighth-rock', title: 'Eighth-Note Rock Groove (A - D - E)', composer: 'Exercise', genre: 'rock', level: 'beginner',
    bpm: 110, key: 'A', license: ORIG,
    B: `${x('A1:0.5', 8)} | ${x('A1:0.5', 8)} | ${x('D2:0.5', 8)} | ${x('A1:0.5', 8)} | ${x('E2:0.5', 8)} | ${x('D2:0.5', 8)} | ${x('A1:0.5', 8)} | ${x('A1:0.5', 6)} E2:0.5 E2:0.5`,
    K: 'A2+E3:8 | D3+A3:4 A2+E3:4 | E3+B3:4 D3+A3:4 | A2+E3:8',
  },
  {
    id: 'ex-pop-octaves', title: 'Disco Octave Groove (E - A)', composer: 'Exercise', genre: 'pop', level: 'intermediate',
    bpm: 118, key: 'E', license: ORIG,
    B: `${x('E1:0.5 E2:0.5', 4)} | ${x('E1:0.5 E2:0.5', 4)} | ${x('A1:0.5 A2:0.5', 4)} | ${x('E1:0.5 E2:0.5', 4)}`,
    K: 'E3+B3:4 | E3+B3:4 | A3+E4:4 | E3+B3:4',
  },
  {
    id: 'ex-funk-groove', title: 'Funk Groove with Ghost Gaps (E)', composer: 'Exercise', genre: 'funk', level: 'intermediate',
    bpm: 100, key: 'E', license: ORIG,
    B: 'E1:0.5 R:0.5 E2:0.5 E1:0.5 R:0.5 E1:0.5 G1:0.5 A1:0.5 | E1:0.5 R:0.5 E2:0.5 E1:0.5 R:0.5 E1:0.5 G1:0.5 B1:0.5 | A1:0.5 R:0.5 A2:0.5 A1:0.5 R:0.5 A1:0.5 C2:0.5 D2:0.5 | E1:0.5 R:0.5 E2:0.5 E1:0.5 R:0.5 G1:0.5 F#1:0.5 E1:0.5',
    K: 'E3+G3+D4:4 | E3+G3+D4:4 | A3+C4+G4:4 | E3+G3+D4:4',
  },
  {
    id: 'ex-reggae-one-drop', title: 'Reggae One-Drop Groove (A minor)', composer: 'Exercise', genre: 'reggae', level: 'intermediate',
    bpm: 76, key: 'Am', license: ORIG,
    B: 'R:1 A1:1.5 R:0.5 C2:1 | R:1 A1:1.5 R:0.5 E2:1 | R:1 D2:1.5 R:0.5 F2:1 | R:1 E2:1.5 R:0.5 G1:1',
    K: 'R:1 A2+C3+E3:0.5 R:0.5 R:1 A2+C3+E3:0.5 R:0.5 | R:1 A2+C3+E3:0.5 R:0.5 R:1 A2+C3+E3:0.5 R:0.5 | R:1 D3+F3+A3:0.5 R:0.5 R:1 D3+F3+A3:0.5 R:0.5 | R:1 E3+G#3+B3:0.5 R:0.5 R:1 E3+G#3+B3:0.5 R:0.5',
  },
  {
    id: 'ex-blues-walking', title: '12-Bar Blues Walking Bass (E)', composer: 'Exercise', genre: 'blues', level: 'intermediate',
    bpm: 100, key: 'E', license: ORIG,
    B: 'E1:1 G#1:1 B1:1 C#2:1 | E1:1 G#1:1 B1:1 C#2:1 | E1:1 G#1:1 B1:1 C#2:1 | E1:1 G#1:1 B1:1 C#2:1 | A1:1 C#2:1 E2:1 F#2:1 | A1:1 C#2:1 E2:1 F#2:1 | E1:1 G#1:1 B1:1 C#2:1 | E1:1 G#1:1 B1:1 C#2:1 | B1:1 D#2:1 F#2:1 G#2:1 | A1:1 C#2:1 E2:1 F#2:1 | E1:1 G#1:1 B1:1 C#2:1 | B1:1 A1:1 G#1:1 B1:1',
    K: 'E3+G#3+D4:4 | E3+G#3+D4:4 | E3+G#3+D4:4 | E3+G#3+D4:4 | A3+C#4+G4:4 | A3+C#4+G4:4 | E3+G#3+D4:4 | E3+G#3+D4:4 | B3+D#4+A4:4 | A3+C#4+G4:4 | E3+G#3+D4:4 | B3+D#4+A4:4',
  },
  {
    id: 'ex-jazz-ii-v-i', title: 'Walking ii - V - I in C', composer: 'Exercise', genre: 'jazz', level: 'advanced',
    bpm: 120, key: 'C', license: ORIG,
    B: 'D2:1 F2:1 A2:1 C3:1 | G1:1 B1:1 D2:1 F2:1 | C2:1 E2:1 G2:1 B2:1 | C3:1 B2:1 A2:1 G2:1 | D2:1 A1:1 F2:1 D2:1 | G1:1 D2:1 B1:1 F2:1 | C2:1 G1:1 E2:1 C2:2',
    K: 'D3+F3+A3+C4:4 | G3+B3+D4+F4:4 | C3+E3+G3+B3:4 | C3+E3+G3+B3:4 | D3+F3+A3+C4:4 | G3+B3+D4+F4:4 | C3+E3+G3+B3:4',
  },
  {
    id: 'canon-bass-line', title: 'Canon in D (ground bass line)', composer: 'J. Pachelbel', genre: 'baroque', level: 'beginner',
    bpm: 72, key: 'D', license: PD,
    B: 'D2:2 A1:2 | B1:2 F#1:2 | G1:2 D2:2 | G1:2 A1:2 | D2:2 A1:2 | B1:2 F#1:2 | G1:2 D2:2 | G1:2 A1:2',
    K: 'D3+F#3+A3:4 | B2+D3+F#3:4 | G2+B2+D3:4 | G2+B2+D3:2 A2+C#3+E3:2 | D3+F#3+A3:4 | B2+D3+F#3:4 | G2+B2+D3:4 | G2+B2+D3:2 A2+C#3+E3:2',
  },
  {
    id: 'amazing-grace-bass', title: 'Amazing Grace (bass line)', composer: 'Traditional', genre: 'worship', level: 'beginner',
    bpm: 66, key: 'G', timeSig: [3, 4], license: PD,
    B: 'G1:1 C2:2 | C2:1 E2:0.5 C2:0.5 E2:1 | D2:2 B1:1 | G1:2 G1:1 | C2:1 E2:0.5 C2:0.5 E2:1 | D2:3',
    K: 'G2+D3+B3:3 | C3+E3+G3:3 | G2+D3+B3:3 | G2+D3+B3:3 | C3+E3+G3:3 | G2+D3+B3:3',
  },
];
