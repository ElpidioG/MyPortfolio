/* Per-room chiptune loop. Off until the visitor turns sound on. */
let ctx: AudioContext | null = null;
let timer: ReturnType<typeof setInterval> | null = null;

export type Track = { w: OscillatorType; ms: number; g: number; n: number[] };

function tone(midi: number, w: OscillatorType, g: number, d: number) {
  try {
    ctx = ctx || new AudioContext();
    if (ctx.state === 'suspended') ctx.resume();
    const o = ctx.createOscillator(), v = ctx.createGain(), now = ctx.currentTime;
    o.type = w; o.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    v.gain.setValueAtTime(g, now); v.gain.exponentialRampToValueAtTime(0.0001, now + d);
    o.connect(v).connect(ctx.destination); o.start(now); o.stop(now + d + 0.02);
  } catch { /* audio unavailable */ }
}

export function playTrack(t: Track | null) {
  if (timer) clearInterval(timer);
  timer = null;
  if (!t) return;
  let i = 0;
  timer = setInterval(() => { tone(t.n[i % t.n.length], t.w, t.g, (t.ms / 1000) * 1.6); i++; }, t.ms);
}
