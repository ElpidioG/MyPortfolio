/* Per-character ambient music, synthesized live with Web Audio.
   Every theme is an original composition written for this site: no samples,
   no recordings and nothing licensed, so there is no copyright to clear.
   Off until the visitor turns sound on.

     helix   · lab ambient: soft pads, a bell that "reads" a DNA sequence, a heartbeat
     pixel   · lo-fi chiptune: swung beat, electric piano, a little square-wave melody
     cipher  · dark synthwave: pulsing bass, 16th arpeggio, four-on-the-floor
     elpidio · bachata: requinto and segunda guitars, bass, bongó and güira
     home    · title screen: slow music box over warm pads, soft bass, vinyl crackle */

export type ThemeId = 'home' | 'helix' | 'pixel' | 'cipher' | 'elpidio';

let ctx: BaseAudioContext | null = null;
let out: GainNode | null = null;      // everything ends here
let verb: ConvolverNode | null = null; // shared room reverb
let noise: AudioBuffer | null = null;
const plucks = new Map<string, AudioBuffer>();

const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);

function boot(make?: () => BaseAudioContext) {
  if (ctx) return ctx;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  ctx = make ? make() : new AC();
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18; comp.ratio.value = 3;
  out = ctx.createGain(); out.gain.value = 0.9;
  comp.connect(ctx.destination); out.connect(comp);
  // generated impulse response: 1.8 s of decaying stereo noise
  const sr = ctx.sampleRate, len = Math.floor(sr * 1.8);
  const ir = ctx.createBuffer(2, len, sr);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2.6; }
  verb = ctx.createConvolver(); verb.buffer = ir;
  const wet = ctx.createGain(); wet.gain.value = 0.32; verb.connect(wet).connect(out);
  noise = ctx.createBuffer(1, sr, sr);
  const n = noise.getChannelData(0); for (let i = 0; i < sr; i++) n[i] = Math.random() * 2 - 1;
  return ctx;
}

/* ---------- instruments ---------- */
// Each takes the song's bus so a theme can fade out as a whole.
type Bus = { dry: GainNode; send: GainNode };

function env(g: GainNode, t: number, peak: number, a: number, d: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
}
function route(node: AudioNode, b: Bus, send = 0.3) {
  node.connect(b.dry);
  if (send > 0) { const s = ctx!.createGain(); s.gain.value = send; node.connect(s).connect(b.send); }
}

// Karplus-Strong plucked string, rendered once per pitch and cached.
function pluckBuf(m: number, bright: number) {
  const key = `${m}:${bright}`;
  let b = plucks.get(key);
  if (b) return b;
  const sr = ctx!.sampleRate, N = Math.round(sr / hz(m)), len = Math.floor(sr * 1.6);
  b = ctx!.createBuffer(1, len, sr);
  const y = b.getChannelData(0);
  let prev = 0;
  for (let i = 0; i < N; i++) { const r = Math.random() * 2 - 1; prev = prev + bright * (r - prev); y[i] = prev; }
  y[N] = y[0] * 0.5;
  for (let i = N + 1; i < len; i++) y[i] = 0.4985 * (y[i - N] + y[i - N - 1]);
  plucks.set(key, b);
  return b;
}
function pluck(b: Bus, t: number, m: number, v: number, dur = 1.2, bright = 0.6, send = 0.25) {
  const s = ctx!.createBufferSource(); s.buffer = pluckBuf(m, bright);
  const g = ctx!.createGain(); g.gain.setValueAtTime(v, t); g.gain.setTargetAtTime(0, t + dur, 0.04);
  s.connect(g); route(g, b, send); s.start(t); s.stop(t + dur + 0.3);
}
function osc(b: Bus, t: number, m: number, v: number, type: OscillatorType, a: number, d: number, cut = 4000, send = 0.2, detune = 0) {
  const o = ctx!.createOscillator(); o.type = type; o.frequency.value = hz(m); o.detune.value = detune;
  const f = ctx!.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut;
  const g = ctx!.createGain(); env(g, t, v, a, d);
  o.connect(f).connect(g); route(g, b, send); o.start(t); o.stop(t + a + d + 0.05);
}
function pad(b: Bus, t: number, notes: number[], v: number, len: number, cut = 900) {
  for (const m of notes) for (const dt of [-7, 7]) {
    const o = ctx!.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = dt;
    const f = ctx!.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut;
    const g = ctx!.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + len * 0.35);
    g.gain.setValueAtTime(v, t + len * 0.7); g.gain.linearRampToValueAtTime(0.0001, t + len + 0.4);
    o.connect(f).connect(g); route(g, b, 0.5); o.start(t); o.stop(t + len + 0.5);
  }
}
function fm(b: Bus, t: number, m: number, v: number, ratio: number, index: number, d: number, send = 0.35) {
  const car = ctx!.createOscillator(), mod = ctx!.createOscillator(), mg = ctx!.createGain(), g = ctx!.createGain();
  car.frequency.value = hz(m); mod.frequency.value = hz(m) * ratio;
  mg.gain.setValueAtTime(hz(m) * index, t); mg.gain.exponentialRampToValueAtTime(1, t + d);
  mod.connect(mg).connect(car.frequency);
  env(g, t, v, 0.004, d); car.connect(g); route(g, b, send);
  car.start(t); mod.start(t); car.stop(t + d + 0.05); mod.stop(t + d + 0.05);
}
function hit(b: Bus, t: number, v: number, type: BiquadFilterType, freq: number, d: number, q = 0.8, send = 0.1) {
  const s = ctx!.createBufferSource(); s.buffer = noise; s.playbackRate.value = 0.9 + Math.random() * 0.2;
  const f = ctx!.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = ctx!.createGain(); env(g, t, v, 0.002, d);
  s.connect(f).connect(g); route(g, b, send); s.start(t, Math.random() * 0.5); s.stop(t + d + 0.05);
}
function drum(b: Bus, t: number, v: number, from: number, to: number, d: number, send = 0.05) {
  const o = ctx!.createOscillator(); o.type = 'sine';
  o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + d * 0.4);
  const g = ctx!.createGain(); env(g, t, v, 0.002, d);
  o.connect(g); route(g, b, send); o.start(t); o.stop(t + d + 0.05);
}
const kick = (b: Bus, t: number, v: number) => drum(b, t, v, 140, 42, 0.32);
const snare = (b: Bus, t: number, v: number) => { hit(b, t, v, 'highpass', 1400, 0.16, 0.7, 0.25); drum(b, t, v * 0.5, 220, 170, 0.08); };
const hat = (b: Bus, t: number, v: number, open = false) => hit(b, t, v, 'highpass', 7500, open ? 0.18 : 0.035, 0.7, 0.05);

/* ---------- themes ---------- */
type Song = { bpm: number; bars: number; swing?: number; vol?: number; play: (b: Bus, bar: number, s: number, t: number, step: number) => void };

const pick = <T,>(a: T[], i: number) => a[((i % a.length) + a.length) % a.length];

// Bachata in A minor. Chords: Am Dm Am E7 | Am Dm E7 Am.
const BACHATA = (() => {
  const C = {
    Am: { r: 45, t: [57, 60, 64] }, Dm: { r: 50, t: [62, 65, 69] },
    E7: { r: 40, t: [56, 59, 62, 64] },
  };
  const prog = [C.Am, C.Dm, C.Am, C.E7, C.Am, C.Dm, C.E7, C.Am];
  // requinto: 16th-note arpeggios over chord tones (index into tones, -1 = rest)
  const runA = [0, -1, 1, 2, 3, -1, 2, 1, 4, -1, 3, 2, 3, 2, 1, -1];
  const runB = [4, 3, 2, -1, 3, 2, 1, -1, 2, 1, 0, -1, 1, 2, 3, 4];
  const bongo: [number, number][] = [[0, 1], [2, 0], [4, 2], [6, 0], [8, 1], [10, 0], [12, 2], [13, 0], [14, 2]];
  return {
    bpm: 128, bars: 8,
    play(b, bar, s, t) {
      const ch = prog[bar], nx = prog[(bar + 1) % 8];
      const tones = [...ch.t, ch.t[0] + 12, ch.t[1] + 12].map(n => n + 12);
      const i = (bar % 2 ? runB : runA)[s];
      if (i >= 0) pluck(b, t, tones[Math.min(i, tones.length - 1)], s % 4 === 0 ? 0.34 : 0.24, 0.5, 0.75, 0.3);
      // segunda: short muted chord on the off-beats
      if (s % 4 === 2) ch.t.forEach((n, k) => pluck(b, t + k * 0.008, n, 0.13, 0.11, 0.45, 0.12));
      // bass: 1, the "and" of 2, 3, and an anticipation of the next chord on the "and" of 4
      if (s === 0) osc(b, t, ch.r, 0.42, 'triangle', 0.005, 0.32, 900, 0.05);
      if (s === 6) osc(b, t, ch.r + 7, 0.3, 'triangle', 0.005, 0.22, 900, 0.05);
      if (s === 8) osc(b, t, ch.r + 12, 0.3, 'triangle', 0.005, 0.22, 900, 0.05);
      if (s === 14) osc(b, t, nx.r, 0.34, 'triangle', 0.005, 0.25, 900, 0.05);
      // bongó (martillo feel): 1 = high open, 2 = low, 0 = soft finger tap
      for (const [st, k] of bongo) if (st === s) drum(b, t, k === 0 ? 0.12 : 0.26, k === 2 ? 300 : 460, k === 2 ? 250 : 380, k === 0 ? 0.07 : 0.16, 0.12);
      // güira: long scrape on each beat, two short ones between
      if (s % 4 === 0) hit(b, t, 0.1, 'bandpass', 6500, 0.13, 0.9, 0.05);
      else if (s % 4 !== 1) hit(b, t, 0.06, 'bandpass', 7000, 0.035, 0.9, 0.05);
    },
  } as Song;
})();

// Lab ambient in D. A bell "reads" a DNA sequence: A, C, G, T pick the chord tone.
const LAB = (() => {
  const prog = [
    { r: 38, t: [62, 66, 69, 73] }, { r: 38, t: [62, 66, 69, 73] },
    { r: 35, t: [62, 66, 69, 71] }, { r: 35, t: [62, 66, 69, 71] },
    { r: 43, t: [62, 66, 67, 71] }, { r: 43, t: [62, 66, 67, 71] },
    { r: 45, t: [61, 64, 69, 71] }, { r: 45, t: [61, 64, 69, 71] },
  ];
  const DNA = 'ATGGCGTACGTTAGCCATGACGTAGGCTTACG';
  const idx: Record<string, number> = { A: 0, C: 1, G: 2, T: 3 };
  return {
    bpm: 76, bars: 8, vol: 1.6,
    play(b, bar, s, t, step) {
      const ch = prog[bar];
      if (s === 0 && bar % 2 === 0) pad(b, t, ch.t, 0.018, (60 / 76) * 8, 1100);
      if (s === 0 || s === 8) osc(b, t, ch.r + 12, 0.16, 'sine', 0.05, 1.2, 400, 0.1);
      if (s % 2 === 0 && (step / 2) % 5 !== 4) {
        const base = pick(DNA.split(''), step / 2);
        fm(b, t, ch.t[idx[base]] + 12, 0.11, 3.5, 2.2, 0.9, 0.5);
      }
      // heartbeat: lub-dub at the start of each bar
      if (s === 0) drum(b, t, 0.2, 90, 50, 0.18, 0);
      if (s === 2) drum(b, t, 0.13, 80, 48, 0.16, 0);
      // monitor beep every other bar
      if (s === 12 && bar % 2 === 1) osc(b, t, 96, 0.035, 'sine', 0.003, 0.09, 8000, 0.4);
    },
  } as Song;
})();

// Lo-fi chiptune in C: Fmaj7 Em7 Dm7 Cmaj7, swung.
const LOFI = (() => {
  const prog = [
    { r: 41, t: [64, 67, 69, 72] }, { r: 40, t: [62, 64, 67, 71] },
    { r: 38, t: [60, 62, 65, 69] }, { r: 36, t: [59, 62, 64, 67] },
  ];
  const mel: [number, number, number][][] = [
    [[0, 72, 2], [2, 74, 2], [4, 76, 5], [10, 74, 2], [12, 72, 4]],
    [[2, 71, 2], [4, 72, 2], [6, 74, 7], [14, 71, 2]],
    [[0, 69, 4], [6, 72, 2], [8, 74, 3], [12, 77, 4]],
    [[0, 76, 6], [8, 74, 2], [10, 72, 6]],
  ];
  return {
    bpm: 84, bars: 8, swing: 0.2,
    play(b, bar, s, t) {
      const ch = prog[bar % 4], sd = 60 / 84 / 4;
      if (s === 0) ch.t.forEach(n => fm(b, t, n, 0.06, 1, 0.9, sd * 14, 0.3));
      if (s === 10) ch.t.slice(1).forEach(n => fm(b, t, n, 0.035, 1, 0.7, sd * 4, 0.3));
      if (s === 0 || s === 10) osc(b, t, ch.r, 0.34, 'sine', 0.01, s ? 0.4 : 0.7, 500, 0);
      if (s === 0 || s === 7 || s === 10) kick(b, t, s === 7 ? 0.4 : 0.6);
      if (s === 4 || s === 12) snare(b, t, 0.18);
      if (s % 2 === 0) hat(b, t, s % 4 === 0 ? 0.06 : 0.035);
      if (bar < 4) for (const [st, m, len] of mel[bar]) if (st === s) osc(b, t, m, 0.045, 'square', 0.01, sd * len, 2200, 0.35);
      if (bar >= 4 && s % 4 === 3) osc(b, t, ch.t[(s / 4 | 0) % 4] + 12, 0.02, 'square', 0.005, 0.12, 2500, 0.4);
    },
  } as Song;
})();

// Dark synthwave in E minor: Em C Am B.
const SYNTH = (() => {
  const prog = [
    { r: 28, t: [64, 67, 71] }, { r: 28, t: [64, 67, 71] }, { r: 24, t: [60, 64, 67] }, { r: 24, t: [60, 64, 67] },
    { r: 33, t: [60, 64, 69] }, { r: 33, t: [60, 64, 69] }, { r: 35, t: [63, 66, 71] }, { r: 35, t: [63, 66, 71] },
  ];
  const arp = [0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 4, 3, 2, 1, 2, 3];
  return {
    bpm: 104, bars: 8,
    play(b, bar, s, t) {
      const ch = prog[bar], tones = [...ch.t, ch.t[0] + 12, ch.t[1] + 12];
      if (s === 0 && bar % 2 === 0) pad(b, t, ch.t.map(n => n - 12), 0.014, (60 / 104) * 8, 700);
      osc(b, t, ch.r + 12 + (s % 2 ? 12 : 0), s % 4 === 0 ? 0.2 : 0.13, 'sawtooth', 0.003, 0.11, 520 + (s % 4 === 0 ? 200 : 0), 0.05);
      osc(b, t, tones[arp[s]] + 12, 0.03, 'square', 0.003, 0.1, 1800 + 600 * Math.sin(bar), 0.45);
      if (s % 4 === 0) kick(b, t, 0.55);
      if (s === 4 || s === 12) snare(b, t, 0.2);
      if (s % 4 === 2) hat(b, t, 0.05, true);
      if (bar % 4 === 3 && s >= 13) osc(b, t, 100 + s, 0.018, 'square', 0.002, 0.04, 6000, 0.3);
    },
  } as Song;
})();

// Title screen: relaxing music box in C. Cmaj9 Am9 Fmaj7 G6, two bars each.
const HOME = (() => {
  const prog = [
    { r: 36, t: [55, 59, 62, 64] }, { r: 36, t: [55, 59, 62, 64] },
    { r: 33, t: [55, 59, 60, 64] }, { r: 33, t: [55, 59, 60, 64] },
    { r: 41, t: [57, 60, 64, 69] }, { r: 41, t: [57, 60, 64, 69] },
    { r: 43, t: [55, 59, 62, 64] }, { r: 43, t: [57, 59, 62, 67] },
  ];
  // music box: 8th-note pattern over the chord, a little different on odd bars
  const boxA = [3, -1, 2, -1, 1, -1, 2, -1, 0, -1, 1, -1, 2, -1, -1, -1];
  const boxB = [-1, -1, 3, -1, 2, -1, 3, -1, 4, -1, 3, -1, 2, -1, 1, -1];
  const tune: Record<number, [number, number][]> = { 1: [[8, 76], [12, 74]], 3: [[0, 72], [8, 76]], 5: [[0, 77], [6, 76], [12, 72]], 7: [[0, 74], [8, 71]] };
  return {
    bpm: 66, bars: 8, vol: 1.5,
    play(b, bar, s, t) {
      const ch = prog[bar], tones = [...ch.t, ch.t[1] + 12].map(n => n + 12);
      if (s === 0 && bar % 2 === 0) pad(b, t, ch.t.map(n => n - 12), 0.016, (60 / 66) * 8, 700);
      if (s === 0) osc(b, t, ch.r, 0.2, 'sine', 0.08, 2.6, 300, 0.05);
      const i = (bar % 2 ? boxB : boxA)[s];
      if (i >= 0) fm(b, t, tones[i], 0.07, 4, 1.4, 1.6, 0.6);
      for (const [st, m] of tune[bar] || []) if (st === s) fm(b, t, m, 0.05, 1, 0.6, 2.4, 0.6);
      if (Math.random() < 0.18) hit(b, t + Math.random() * 0.1, 0.012 + Math.random() * 0.02, 'highpass', 3000, 0.01, 0.5, 0);
    },
  } as Song;
})();

const SONGS: Record<ThemeId, Song> = { home: HOME, elpidio: BACHATA, helix: LAB, pixel: LOFI, cipher: SYNTH };

/* Resume audio after the first user gesture (autoplay rules). */
export function unlockAudio() {
  try { if (ctx && 'resume' in ctx && (ctx as AudioContext).state === 'suspended') (ctx as AudioContext).resume(); } catch { /* ignore */ }
}

/* ---------- scheduler ---------- */
let playing: { id: ThemeId; bus: Bus; gain: GainNode; timer: ReturnType<typeof setInterval> } | null = null;

function stop(fade = 0.6) {
  if (!playing || !ctx) return;
  const p = playing; playing = null;
  clearInterval(p.timer);
  const now = ctx.currentTime;
  p.gain.gain.cancelScheduledValues(now);
  p.gain.gain.setValueAtTime(p.gain.gain.value, now);
  p.gain.gain.linearRampToValueAtTime(0, now + fade);
  setTimeout(() => { p.gain.disconnect(); p.bus.send.disconnect(); }, (fade + 2) * 1000);
}

export function playTheme(id: ThemeId | null) {
  if (playing?.id === id) return;
  stop();
  if (!id) return;
  try {
    const c = boot() as AudioContext;
    if (c.state === 'suspended') c.resume();
    const song = SONGS[id];
    const gain = c.createGain();
    gain.gain.setValueAtTime(0, c.currentTime);
    gain.gain.linearRampToValueAtTime(0.5 * (song.vol ?? 1), c.currentTime + 1.2);
    gain.connect(out!);
    const dry = c.createGain(); dry.connect(gain);
    const send = c.createGain(); send.connect(verb!);
    const bus = { dry, send };
    const sd = 60 / song.bpm / 4;
    let step = 0, next = c.currentTime + 0.1;
    const tick = () => {
      while (next < c.currentTime + 0.15) {
        const s = step % 16, bar = Math.floor(step / 16) % song.bars;
        const t = next + (song.swing && s % 4 === 2 ? sd * song.swing : 0);
        try { song.play(bus, bar, s, t, step); } catch { /* skip a bad step, keep playing */ }
        next += sd; step++;
      }
    };
    tick();
    playing = { id, bus, gain, timer: setInterval(tick, 25) };
  } catch { /* audio unavailable */ }
}

/* Offline render of a theme, used to preview and check the mix (not used by the site). */
export async function renderTheme(id: ThemeId, seconds: number, sr = 44100) {
  ctx = null; plucks.clear();
  const c = boot(() => new OfflineAudioContext(2, Math.floor(sr * seconds), sr));
  const song = SONGS[id], gain = c.createGain(); gain.gain.value = 0.5 * (song.vol ?? 1); gain.connect(out!);
  const dry = c.createGain(); dry.connect(gain);
  const send = c.createGain(); send.connect(verb!);
  const sd = 60 / song.bpm / 4;
  for (let step = 0, t = 0.05; t < seconds - 0.5; step++, t += sd) {
    const s = step % 16, bar = Math.floor(step / 16) % song.bars;
    song.play({ dry, send }, bar, s, t + (song.swing && s % 4 === 2 ? sd * song.swing : 0), step);
  }
  const buf = await (c as OfflineAudioContext).startRendering();
  ctx = null; plucks.clear();
  return buf;
}
