/** Built-in instruments (WebAudio, no samples). SoundFont engines plug in via setEngine(). Works on a live or Offline context. */
export const INSTRUMENTS = { bass: 'Electric bass (fingers)', pick: 'Electric bass (pick)', fretless: 'Fretless bass', synthbass: 'Synth bass', upright: 'Upright bass', organ: 'Organ', strings: 'Strings', lead: 'Synth lead', pluck: 'Guitar / pluck' };
export const DEFAULT_INSTRUMENT = 'bass';

export class Synth {
  /** @param ctx optional existing context (OfflineAudioContext for exporting) */
  constructor(ctx = null) { this.ctx = ctx; this.offline = !!ctx; this.engine = null; this.volume = 0.8; this.out = null; if (ctx) this.init(); }

  init() {
    if (this.master) return;
    this.ctx ||= new (window.AudioContext || window.webkitAudioContext)();
    this.master = this.ctx.createGain(); this.master.gain.value = this.muted ? 0 : this.volume;
    const comp = this.ctx.createDynamicsCompressor();
    this.master.connect(comp).connect(this.ctx.destination);
  }

  async resume() { this.init(); if (!this.offline && this.ctx.state !== 'running') await this.ctx.resume(); }
  setVolume(v) { this.volume = v; this.applyGain(); }
  /** Hard mute for 'hear only my own bass': silences every sound the app makes. */
  setMuted(m) { this.muted = !!m; this.applyGain(); }
  applyGain() { if (this.master) this.master.gain.value = this.muted ? 0 : this.volume; }
  setEngine(engine) { this.engine = engine; } // engine: {noteOn(midi, vel, dur, when, instrument)}

  /** Play one note. when = seconds from now (or from 0 on an offline context). */
  noteOn(midi, vel = 0.8, dur = 1.2, when = 0, instrument = DEFAULT_INSTRUMENT) {
    this.init();
    if (!this.offline && this.ctx.state !== 'running') this.ctx.resume();
    if (this.engine) return this.engine.noteOn(midi, vel, dur, when, instrument);
    const ctx = this.ctx; const t0 = (this.offline ? 0 : ctx.currentTime) + when;
    const f = 440 * 2 ** ((midi - 69) / 12);
    const dest = this.out || this.master;
    const env = ctx.createGain(); env.gain.value = 0;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';
    env.connect(lp).connect(dest);
    const osc = (type, freq, gain, stopAt, detune = 0) => {
      const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq; o.detune.value = detune;
      const g = ctx.createGain(); g.gain.value = gain; o.connect(g).connect(env); o.start(t0); o.stop(stopAt); return g;
    };
    const rel = Math.max(dur, 0.08);

    switch (instrument) {
      case 'organ': {
        lp.frequency.value = 6000; const end = t0 + rel + 0.12;
        env.gain.setValueAtTime(0, t0); env.gain.linearRampToValueAtTime(0.2 * vel, t0 + 0.01); env.gain.setValueAtTime(0.2 * vel, t0 + rel); env.gain.linearRampToValueAtTime(0, end);
        [[1, 1], [2, 0.7], [3, 0.4], [4, 0.3], [6, 0.18], [8, 0.12]].forEach(([k, g]) => f * k < 9000 && osc('sine', f * k, g * 0.5, end + 0.05));
        return;
      }
      case 'strings': {
        lp.frequency.value = Math.min(5000, 900 + f * 2); const end = t0 + rel + 0.5;
        env.gain.setValueAtTime(0, t0); env.gain.linearRampToValueAtTime(0.16 * vel, t0 + 0.18); env.gain.setValueAtTime(0.16 * vel, t0 + rel); env.gain.linearRampToValueAtTime(0, end);
        osc('sawtooth', f, 0.5, end + 0.05, -8); osc('sawtooth', f, 0.5, end + 0.05, 8); return;
      }
      case 'bass': // electric bass, fingerstyle: round, fast pluck, warm low-pass that closes as the note decays
      case 'pick': { // pick: brighter attack, a touch more bite
        const pick = instrument === 'pick';
        const end = t0 + Math.max(rel, 0.3) + 0.15; const dec = Math.min(Math.max(rel, 0.3), 1.6);
        lp.frequency.setValueAtTime((pick ? 2600 : 1300) + vel * 900, t0); lp.frequency.exponentialRampToValueAtTime(pick ? 500 : 320, t0 + dec); lp.Q.value = 1.5;
        env.gain.setValueAtTime(0, t0); env.gain.linearRampToValueAtTime(0.55 * vel, t0 + 0.006); env.gain.exponentialRampToValueAtTime(0.28 * vel, t0 + 0.25);
        env.gain.setValueAtTime(0.28 * vel, t0 + rel); env.gain.setTargetAtTime(0, t0 + rel, 0.06); // note off: short damp
        osc('sawtooth', f, pick ? 0.55 : 0.35, end + 0.1); osc('triangle', f, 0.7, end + 0.1); osc('sine', f * 2, 0.32, end + 0.1); // 2nd harmonic keeps low E audible on phone speakers
        return;
      }
      case 'fretless': {
        const end = t0 + rel + 0.3; lp.frequency.value = 1100 + vel * 500;
        env.gain.setValueAtTime(0, t0); env.gain.linearRampToValueAtTime(0.45 * vel, t0 + 0.03); env.gain.setValueAtTime(0.4 * vel, t0 + rel); env.gain.setTargetAtTime(0, t0 + rel, 0.12);
        osc('sine', f, 1, end + 0.2); osc('sawtooth', f, 0.28, end + 0.2); osc('sine', f * 2, 0.3, end + 0.2); return;
      }
      case 'synthbass': {
        const end = t0 + Math.max(rel, 0.2) + 0.1; lp.Q.value = 6;
        lp.frequency.setValueAtTime(2400 * vel + 400, t0); lp.frequency.exponentialRampToValueAtTime(260, t0 + 0.28);
        env.gain.setValueAtTime(0, t0); env.gain.linearRampToValueAtTime(0.5 * vel, t0 + 0.004); env.gain.setValueAtTime(0.45 * vel, t0 + rel); env.gain.setTargetAtTime(0, t0 + rel, 0.04);
        osc('square', f, 0.5, end + 0.1); osc('sawtooth', f, 0.4, end + 0.1, 7); osc('sine', f / 2, 0.5, end + 0.1); return;
      }
      case 'upright': { // acoustic upright: woody, short sustain, fingerboard thump
        lp.frequency.value = 900 + vel * 500; const dec = 0.9;
        env.gain.setValueAtTime(0, t0); env.gain.linearRampToValueAtTime(0.6 * vel, t0 + 0.012); env.gain.exponentialRampToValueAtTime(0.0008, t0 + Math.max(dec, rel * 0.9 + 0.2));
        osc('triangle', f, 1, t0 + dec + rel + 0.2); osc('sine', f * 2, 0.3, t0 + dec + rel + 0.2);
        const nb = ctx.createBuffer(1, 1024, ctx.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
        const ns = ctx.createBufferSource(); ns.buffer = nb; const ng = ctx.createGain(); ng.gain.value = 0.08 * vel; ns.connect(ng).connect(env); ns.start(t0); return;
      }
      case 'lead': {
        lp.frequency.value = 3200; const end = t0 + rel + 0.15;
        env.gain.setValueAtTime(0, t0); env.gain.linearRampToValueAtTime(0.2 * vel, t0 + 0.02); env.gain.setValueAtTime(0.2 * vel, t0 + rel); env.gain.linearRampToValueAtTime(0, end);
        osc('square', f, 0.35, end + 0.05, -6); osc('sawtooth', f, 0.35, end + 0.05, 6); return;
      }
      case 'pluck': {
        lp.frequency.value = 5000; const dec = 1.4;
        env.gain.setValueAtTime(0, t0); env.gain.linearRampToValueAtTime(0.4 * vel, t0 + 0.003); env.gain.exponentialRampToValueAtTime(0.0008, t0 + dec);
        osc('triangle', f, 1, t0 + dec + 0.1); osc('sine', f * 2, 0.4, t0 + dec + 0.1); return;
      }
      default: return this.noteOn(midi, vel, dur, when, DEFAULT_INSTRUMENT); // unknown instrument key: fall back to the finger bass
    }
  }
}

/** Sustained note for touch/MIDI input: sounds until release() (the plucked bass sounds still decay naturally). */
Synth.prototype.hold = function hold(midi, vel = 0.85, instrument = DEFAULT_INSTRUMENT) {
  this.init(); if (!this.offline && this.ctx.state !== 'running') this.ctx.resume();
  if (this.engine?.hold) return this.engine.hold(midi, vel, instrument);
  const g = this.ctx.createGain(); g.connect(this.out || this.master);
  const prev = this.out; this.out = g; this.noteOn(midi, vel, 20, 0, instrument); this.out = prev;
  return { release: () => { const t = this.ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, instrument === 'upright' || instrument === 'bass' || instrument === 'pick' ? 0.12 : 0.08); setTimeout(() => g.disconnect(), 2500); } };
};

const trackInstrument = (t) => t.instrument || DEFAULT_INSTRUMENT;

/** Scheduled playback of a lesson/project (preview). Honors per-track instrument/volume/mute/solo. */
export function playLesson(synth, lesson, fromBeat = 0) {
  synth.init(); synth.resume();
  const ctx = synth.ctx; const bus = ctx.createGain(); bus.connect(synth.master);
  const bps = lesson.bpm / 60; const t0 = ctx.currentTime + 0.1;
  const prev = synth.out; synth.out = bus;
  scheduleTracks(synth, lesson, fromBeat, 0.1);
  synth.out = prev;
  return { ctx, t0, fromBeat, bps, stop() { bus.gain.cancelScheduledValues(0); bus.gain.setTargetAtTime(0, ctx.currentTime, 0.03); setTimeout(() => bus.disconnect(), 300); }, beat() { return fromBeat + (ctx.currentTime - t0) * bps; } };
}

export function scheduleTracks(synth, lesson, fromBeat = 0, lead = 0) {
  const bps = lesson.bpm / 60; const solo = lesson.tracks.some((t) => t.solo);
  for (const tr of lesson.tracks) {
    if (tr.mute || (solo && !tr.solo)) continue;
    const vol = tr.vol ?? 0.8;
    for (const n of tr.notes) {
      if (n.t + n.d <= fromBeat) continue;
      synth.noteOn(n.midi, 0.75 * vol, n.d / bps, Math.max(0, (n.t - fromBeat) / bps) + lead, trackInstrument(tr));
    }
  }
}
