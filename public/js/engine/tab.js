// Bass guitar fretboard model + automatic tab. Standard tuning E1 A1 D2 G2 (an optional low-B 5th string appears when a
// sheet goes below E1). Sheets store plain MIDI notes; this module decides WHERE to play each one (string + fret) and
// which fretting-hand finger (1 index .. 4 pinky, 0 = open string) fits, so the lane, the fret number and the finger
// badge on the falling note all agree. A note's own `s` (string index, 0 = lowest) and `f` (fret) always win.
export const FRETS = 24;
export const TUNING4 = [{ name: 'E', midi: 28 }, { name: 'A', midi: 33 }, { name: 'D', midi: 38 }, { name: 'G', midi: 43 }];
export const TUNING5 = [{ name: 'B', midi: 23 }, ...TUNING4];
export const stringsFor = (minMidi) => (minMidi != null && minMidi < 28 ? TUNING5 : TUNING4);
/** Lowest / highest pitch the fretboard can sound for the given strings. */
export const fretRange = (strings) => [strings[0].midi, strings[strings.length - 1].midi + FRETS];
export const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const noteName = (m) => NAMES[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);

/** Every (string, fret) that sounds `midi`. */
export function positions(midi, strings = TUNING4) {
  const out = [];
  strings.forEach((s, i) => { const f = midi - s.midi; if (f >= 0 && f <= FRETS) out.push({ s: i, f }); });
  return out;
}

const cost = (opt, prev) => {
  let c = 0; const fr = opt.a.filter((p) => p.f > 0).map((p) => p.f);
  for (const p of opt.a) { c += p.f * 0.12 + (p.f > 12 ? (p.f - 12) * 0.2 : 0); /* low positions are easier */ }
  if (fr.length > 1 && Math.max(...fr) - Math.min(...fr) > 4) c += 12; // cannot stretch past 4 frets
  if (prev && fr.length && prev.pos != null) {
    c += Math.abs(opt.pos - prev.pos) * 1.2; // shifting the hand
    const ps = prev.a.map((p) => p.s); const mean = (x) => x.reduce((a, b) => a + b, 0) / x.length;
    c += Math.abs(mean(opt.a.map((p) => p.s)) - mean(ps)) * 0.3; // string crossings
  }
  return c;
};
const posOf = (a, prevPos) => { const fr = a.filter((p) => p.f > 0).map((p) => p.f); return fr.length ? fr.reduce((x, y) => x + y, 0) / fr.length : prevPos; };

function groupOptions(evs, strings) { // evs sorted by midi; all combos with distinct strings
  const cands = evs.map((e) => {
    if (Number.isInteger(e.s) && e.s >= 0 && e.s < strings.length) return [{ s: e.s, f: Number.isInteger(e.f) ? e.f : e.midi - strings[e.s].midi }];
    return positions(e.midi, strings);
  });
  if (cands.some((c) => !c.length)) return null;
  let combos = [[]];
  for (const c of cands) { const next = []; for (const base of combos) for (const p of c) if (!base.some((q) => q.s === p.s)) next.push([...base, p]); combos = next; if (combos.length > 400) combos.length = 400; }
  return combos.length ? combos : null;
}

/** Sets `string` (index into `strings`, 0 = lowest), `fret` and `finger` on every event of {t, midi, s?, f?}. Notes the neck cannot play get string = -1. */
export function assignTab(events, strings = TUNING4) {
  const groups = [];
  for (const e of events) {
    const g = groups[groups.length - 1];
    if (g && Math.abs(g.t - e.t) < 0.02) g.evs.push(e); else groups.push({ t: e.t, evs: [e] });
  }
  const steps = []; // playable groups only
  for (const g of groups) {
    const evs = g.evs.slice().sort((a, b) => a.midi - b.midi).slice(0, strings.length); // a bass plays at most one note per string
    for (const e of g.evs) { e.string = -1; e.fret = null; e.finger = 0; }
    const opts = groupOptions(evs, strings);
    if (opts) steps.push({ evs, opts: opts.map((a) => ({ a })) });
  }
  if (!steps.length) return events;
  const best = steps.map((st) => st.opts.map(() => ({ cost: 0, from: -1 })));
    steps.forEach((st, i) => {
    st.opts.forEach((o, j) => {
      o.pos = posOf(o.a, null);
      if (i === 0) { best[i][j] = { cost: cost(o, null), from: -1 }; return; }
      let bc = Infinity, bk = 0;
      steps[i - 1].opts.forEach((q, k) => { const pp = { a: q.a, pos: q.pos }; const c = best[i - 1][k].cost + cost({ ...o, pos: o.pos ?? q.pos }, pp); if (c < bc) { bc = c; bk = k; } });
      o.pos ??= steps[i - 1].opts[bk].pos; best[i][j] = { cost: bc, from: bk };
    });
  });
  let j = 0; const last = best[steps.length - 1]; last.forEach((b, k) => { if (b.cost < last[j].cost) j = k; });
  for (let i = steps.length - 1; i >= 0; i--) {
    const { evs, opts } = steps[i]; const o = opts[j]; const base = Math.max(1, Math.round(o.pos ?? 1) - 1);
    evs.forEach((e, k) => {
      const p = o.a[k]; e.string = p.s; e.fret = p.f;
      e.finger = p.f === 0 ? 0 : Math.max(1, Math.min(4, p.f - base + 1));
    });
    j = best[i][j].from;
  }
  return events;
}
