// Sound of the 3D films: soft music and sound effects, all made by the browser (no sound files, nothing to download).
// Everything follows the time of the film, so pausing, jumping and the MP4 stay in step with the picture.
import { CUES } from "./cues.js";
import { VOICES } from "./voices.js";

const TAU = Math.PI * 2, midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
const seedOf = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 2147483647; return h || 1; };
const rng = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

// ---- building blocks: k = { c: audio context, out: node, noise: buffer, keep: (source) => void }
function env(k, at, a, peak, d) { const g = k.c.createGain(); g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(peak, at + a); g.gain.exponentialRampToValueAtTime(0.0001, at + a + d); g.connect(k.out); return g; }
function osc(k, type, f0, f1, at, d, to) { const o = k.c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, at); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, at + d); o.connect(to); o.start(at); o.stop(at + d + 0.05); k.keep(o); return o; }
function note(k, type, f0, f1, at, a, peak, d) { osc(k, type, f0, f1, at, a + d, env(k, at, a, peak, d)); }
function hiss(k, at, d, to, rate = 1) { const s = k.c.createBufferSource(); s.buffer = k.noise; s.loop = true; s.playbackRate.value = rate; s.connect(to); s.start(at, (at * 0.37) % 1.5); s.stop(at + d + 0.05); k.keep(s); return s; }
function filt(k, type, f, q, to) { const b = k.c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; }
function puff(k, type, f0, f1, q, at, a, peak, d) { const b = filt(k, type, f0, q, env(k, at, a, peak, d)); b.frequency.setValueAtTime(f0, at); b.frequency.exponentialRampToValueAtTime(f1, at + a + d); hiss(k, at, a + d, b); }
/** a lasting sound: fades in and out, v = [from, to] */
function bed(k, at, d, v) { const g = k.c.createGain(), e = Math.min(0.35, d / 3), [v0, v1] = v; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v0 + (v1 - v0) * e / d, at + e); g.gain.linearRampToValueAtTime(v0 + (v1 - v0) * (d - e) / d, at + d - e); g.gain.linearRampToValueAtTime(0, at + d); g.connect(k.out); return g; }
function wobble(k, param, f, depth, at, d) { const o = k.c.createOscillator(), g = k.c.createGain(); o.frequency.value = f; g.gain.value = depth; o.connect(g); g.connect(param); o.start(at); o.stop(at + d + 0.05); k.keep(o); }
/** many small sounds inside a lasting one; the same ones every time */
function many(k, at, d, v, per, one) { const R = rng(seedOf(d.toFixed(2)) + 3), to = bed(k, at, d, v), kk = Object.assign({}, k, { out: to }); for (let t = 0.05 + R() / per; t < d - 0.25; t += (0.4 + 1.2 * R()) / per) one(kk, at + t, R); }
const chirp = (k, t, R) => { const f = 2300 + 1500 * R(), n = 2 + Math.floor(3 * R()); for (let i = 0; i < n; i++) note(k, "sine", f * (1 + 0.08 * R()), f * 1.35, t + i * 0.11, 0.012, 0.16, 0.07); };
const blub = (k, t, R) => { const f = 260 + 420 * R(); note(k, "sine", f, f * 2.1, t, 0.008, 0.35, 0.07); };

// ---- effects that happen once: (k, time, pitch)
export const ONCE = {
  pop: (k, t, p) => note(k, "sine", 420 * p, 760 * p, t, 0.006, 0.4, 0.09),
  tap: (k, t, p) => { note(k, "triangle", 620 * p, 380 * p, t, 0.002, 0.4, 0.07); puff(k, "bandpass", 2600, 1800, 1, t, 0.001, 0.25, 0.03); },
  click: (k, t, p) => { puff(k, "bandpass", 3400 * p, 2600 * p, 2, t, 0.001, 0.7, 0.025); note(k, "square", 1500 * p, 900 * p, t, 0.001, 0.05, 0.02); },
  clack: (k, t, p) => { note(k, "triangle", 980 * p, 760 * p, t, 0.001, 0.5, 0.06); note(k, "sine", 1950 * p, 1700 * p, t, 0.001, 0.2, 0.03); puff(k, "bandpass", 3000, 2000, 1.2, t, 0.001, 0.4, 0.025); },
  knock: (k, t, p) => { note(k, "sine", 260 * p, 170 * p, t, 0.002, 0.8, 0.12); puff(k, "lowpass", 1400, 500, 0.7, t, 0.001, 0.5, 0.05); },
  thud: (k, t, p) => { note(k, "sine", 150 * p, 62 * p, t, 0.004, 1, 0.24); puff(k, "lowpass", 900, 200, 0.7, t, 0.002, 0.6, 0.1); },
  drum: (k, t, p) => { note(k, "sine", 240 * p, 130 * p, t, 0.002, 0.9, 0.5); note(k, "sine", 385 * p, 300 * p, t, 0.002, 0.35, 0.25); puff(k, "bandpass", 1800, 700, 0.8, t, 0.001, 0.5, 0.07); },
  bell: (k, t, p) => [[1, 0.4, 1.7], [2.01, 0.24, 1.2], [2.99, 0.14, 0.8], [4.2, 0.08, 0.5]].forEach(([m, a, d]) => note(k, "sine", 660 * p * m, 660 * p * m, t, 0.003, a, d)),
  ding: (k, t, p) => { note(k, "sine", 1047 * p, 1047 * p, t, 0.003, 0.32, 0.7); note(k, "sine", 2094 * p, 2094 * p, t, 0.003, 0.09, 0.4); },
  glass: (k, t, p) => [[1, 0.26, 0.5], [2.32, 0.15, 0.32], [3.85, 0.08, 0.2]].forEach(([m, a, d]) => note(k, "sine", 1850 * p * m, 1850 * p * m, t, 0.001, a, d)),
  metal: (k, t, p) => [[1, 0.24, 0.6], [1.51, 0.18, 0.45], [2.76, 0.14, 0.3], [4.1, 0.08, 0.2]].forEach(([m, a, d]) => note(k, "triangle", 520 * p * m, 515 * p * m, t, 0.001, a, d)),
  coin: (k, t, p) => { note(k, "square", 988 * p, 988 * p, t, 0.002, 0.1, 0.09); note(k, "square", 1319 * p, 1319 * p, t + 0.08, 0.002, 0.1, 0.32); },
  whoosh: (k, t, p) => puff(k, "bandpass", 380 * p, 1500 * p, 0.9, t, 0.18, 0.6, 0.3),
  swish: (k, t, p) => puff(k, "bandpass", 2600 * p, 900 * p, 0.8, t, 0.06, 0.4, 0.2),
  page: (k, t, p) => { puff(k, "highpass", 1500 * p, 3200 * p, 0.6, t, 0.09, 0.3, 0.16); puff(k, "bandpass", 2400 * p, 1200 * p, 0.8, t + 0.19, 0.01, 0.35, 0.07); },
  press: (k, t, p) => { note(k, "sine", 190 * p, 110 * p, t, 0.01, 0.6, 0.12); puff(k, "lowpass", 1800, 500, 0.7, t, 0.01, 0.5, 0.11); },
  drip: (k, t, p) => { note(k, "sine", 620 * p, 1500 * p, t, 0.004, 0.45, 0.09); note(k, "sine", 900 * p, 1900 * p, t + 0.12, 0.004, 0.14, 0.06); },
  splash: (k, t, p) => { puff(k, "bandpass", 1100 * p, 2600 * p, 0.6, t, 0.02, 0.8, 0.45); blub(k, t + 0.12, () => 0.3); blub(k, t + 0.22, () => 0.7); },
  boing: (k, t, p) => { const g = env(k, t, 0.004, 0.45, 0.5), o = osc(k, "triangle", 230 * p, 180 * p, t, 0.55, g); wobble(k, o.frequency, 17, 60 * p, t, 0.55); },
  snap: (k, t, p) => { puff(k, "highpass", 2200 * p, 1200 * p, 0.7, t, 0.001, 0.9, 0.05); note(k, "triangle", 700 * p, 260 * p, t, 0.001, 0.4, 0.05); },
  zap: (k, t, p) => { const g = env(k, t, 0.004, 0.2, 0.22), b = filt(k, "bandpass", 2200, 1.2, g); osc(k, "sawtooth", 1500 * p, 190 * p, t, 0.24, b); hiss(k, t, 0.22, b); },
  beep: (k, t, p) => note(k, "sine", 1000 * p, 1000 * p, t, 0.008, 0.35, 0.16),
  ping: (k, t, p) => { note(k, "sine", 1250 * p, 1235 * p, t, 0.006, 0.45, 1.1); },
  sparkle: (k, t, p) => [0, 4, 7, 12, 16].forEach((n, i) => note(k, "sine", midi(84 + n) * p, midi(84 + n) * p, t + i * 0.055, 0.003, 0.16, 0.3)),
  rise: (k, t, p) => note(k, "triangle", 300 * p, 900 * p, t, 0.05, 0.28, 0.4),
  fall: (k, t, p) => note(k, "triangle", 800 * p, 260 * p, t, 0.05, 0.28, 0.4),
  step: (k, t, p) => { note(k, "sine", 170 * p, 90 * p, t, 0.004, 0.6, 0.09); puff(k, "bandpass", 900, 500, 0.8, t, 0.004, 0.4, 0.07); },
  shutter: (k, t) => { ONCE.click(k, t, 1); ONCE.click(k, t + 0.09, 0.8); },
  flap: (k, t, p) => puff(k, "lowpass", 900 * p, 350 * p, 0.8, t, 0.04, 0.9, 0.12),
  creak: (k, t, p) => { const d = 0.85, g = env(k, t, 0.12, 0.9, d), b = filt(k, "bandpass", 900 * p, 3, g), o = osc(k, "sawtooth", 95 * p, 150 * p, t, d + 0.1, b); wobble(k, o.frequency, 7, 22, t, d); },
  bubble: (k, t, p) => note(k, "sine", 380 * p, 850 * p, t, 0.008, 0.45, 0.08),
  twang: (k, t, p) => { [[1, 0.5, 1.5], [2, 0.3, 1.1], [3, 0.2, 0.8], [5, 0.08, 0.4]].forEach(([m, a, d]) => note(k, "triangle", 150 * p * m, 150 * p * m, t, 0.003, a, d)); ONCE.tap(k, t, 0.7); },
  reveal: (k, t) => [72, 76, 79, 84].forEach((n, i) => { const x = t + i * 0.09; note(k, "sine", midi(n), midi(n), x, 0.004, 0.3, 0.75); note(k, "sine", midi(n) * 2, midi(n) * 2, x, 0.004, 0.07, 0.35); }),
  tear: (k, t, p) => { for (let i = 0; i < 14; i++) puff(k, "bandpass", (2400 + 110 * i) * p, 2000 * p, 1.2, t + i * 0.027, 0.002, 0.45, 0.03); },
  cut: (k, t, p) => { puff(k, "bandpass", 3600 * p, 1500 * p, 1.4, t, 0.05, 0.45, 0.07); ONCE.tap(k, t + 0.12, 0.6 * p); },
  crunch: (k, t, p) => { for (let i = 0; i < 6; i++) puff(k, "bandpass", (1500 + 420 * ((i * 7) % 5)) * p, 900 * p, 1.1, t + i * 0.022, 0.002, 0.6 - 0.07 * i, 0.035); },
  match: (k, t, p) => { puff(k, "highpass", 3400 * p, 2200 * p, 0.7, t, 0.1, 0.35, 0.12); puff(k, "bandpass", 900, 500, 0.6, t + 0.2, 0.06, 0.5, 0.35); },
  coo: (k, t, p) => [[430, 0.16, 0], [520, 0.3, 0.24], [420, 0.22, 0.62]].forEach(([f, d, x]) => note(k, "sine", f * p, f * 0.9 * p, t + x, 0.05, 0.3, d)),
  croak: (k, t, p) => { for (let i = 0; i < 7; i++) note(k, "triangle", 330 * p, 260 * p, t + i * 0.035, 0.004, 0.35, 0.028); },
  tick: (k, t, p) => { note(k, "sine", 1150 * p, 900 * p, t, 0.001, 0.3, 0.035); puff(k, "bandpass", 4200, 3000, 2, t, 0.001, 0.25, 0.015); }
};

// ---- effects that last: (k, time, seconds, [volume from, to], pitch)
export const LONG = {
  rain: (k, t, d, v) => { const g = bed(k, t, d, [v[0] * 0.34, v[1] * 0.34]); hiss(k, t, d, filt(k, "highpass", 1200, 0.5, filt(k, "lowpass", 7500, 0.5, g))); many(k, t, d, [v[0] * 0.3, v[1] * 0.3], 9, (q, x, R) => note(q, "sine", 1600 + 2200 * R(), 1300, x, 0.001, 0.25, 0.025)); },
  sea: (k, t, d, v) => { const g = bed(k, t, d, [v[0] * 0.42, v[1] * 0.42]), a = k.c.createGain(); a.gain.value = 0.55; a.connect(g); wobble(k, a.gain, 0.17, 0.4, t, d); hiss(k, t, d, filt(k, "lowpass", 1100, 0.4, a), 0.8); },
  wind: (k, t, d, v, p) => { const b = filt(k, "bandpass", 520 * p, 1.6, bed(k, t, d, [v[0] * 0.8, v[1] * 0.8])); wobble(k, b.frequency, 0.23, 210 * p, t, d); hiss(k, t, d, b, 0.7); },
  stream: (k, t, d, v) => { hiss(k, t, d, filt(k, "bandpass", 1500, 0.7, bed(k, t, d, [v[0] * 0.2, v[1] * 0.2]))); many(k, t, d, [v[0] * 0.4, v[1] * 0.4], 11, blub); },
  bubbles: (k, t, d, v) => many(k, t, d, [v[0] * 0.8, v[1] * 0.8], 8, blub),
  pour: (k, t, d, v) => { const b = filt(k, "bandpass", 700, 1.1, bed(k, t, d, [v[0] * 0.5, v[1] * 0.5])); b.frequency.setValueAtTime(650, t); b.frequency.linearRampToValueAtTime(1500, t + d); hiss(k, t, d, b); many(k, t, d, [v[0] * 0.4, v[1] * 0.4], 13, blub); },
  fizz: (k, t, d, v) => { hiss(k, t, d, filt(k, "highpass", 4200, 0.6, bed(k, t, d, [v[0] * 0.3, v[1] * 0.3]))); },
  steam: (k, t, d, v) => { hiss(k, t, d, filt(k, "bandpass", 3600, 0.8, bed(k, t, d, [v[0] * 0.4, v[1] * 0.4]))); },
  fire: (k, t, d, v) => { hiss(k, t, d, filt(k, "lowpass", 480, 0.5, bed(k, t, d, [v[0] * 0.6, v[1] * 0.6])), 0.6); many(k, t, d, [v[0] * 0.6, v[1] * 0.6], 7, (q, x, R) => puff(q, "bandpass", 1800 + 2500 * R(), 1500, 2, x, 0.001, 0.4 + 0.6 * R(), 0.02)); },
  birds: (k, t, d, v) => many(k, t, d, [v[0] * 0.8, v[1] * 0.8], 1.1, chirp),
  crickets: (k, t, d, v) => many(k, t, d, [v[0] * 0.8, v[1] * 0.8], 1.6, (q, x) => { for (let i = 0; i < 4; i++) note(q, "sine", 4300, 4300, x + i * 0.05, 0.008, 0.2, 0.03); }),
  hum: (k, t, d, v, p) => { const g = bed(k, t, d, [v[0] * 0.2, v[1] * 0.2]); osc(k, "triangle", 180 * p, 180 * p, t, d, g); osc(k, "sine", 361 * p, 361 * p, t, d, g); },
  engine: (k, t, d, v, p) => { const b = filt(k, "lowpass", 650, 1, bed(k, t, d, [v[0] * 0.16, v[1] * 0.16])), o = osc(k, "sawtooth", 85 * p, 85 * p, t, d, b); wobble(k, o.frequency, 11, 5, t, d); osc(k, "square", 170 * p, 170 * p, t, d, b); },
  tone: (k, t, d, v, p) => { const g = bed(k, t, d, [v[0] * 0.35, v[1] * 0.35]); osc(k, "sine", 440 * p, 440 * p, t, d, g); },
  ringer: (k, t, d, v, p) => { const g = bed(k, t, d, [v[0] * 0.6, v[1] * 0.6]), a = k.c.createGain(); a.gain.value = 0.5; a.connect(g); wobble(k, a.gain, 16, 0.5, t, d); [[1, 0.3], [1.48, 0.22], [2.7, 0.12]].forEach(([m, x]) => { const h = k.c.createGain(); h.gain.value = x; h.connect(a); osc(k, "sine", 1420 * p * m, 1420 * p * m, t, d, h); }); },
  roll: (k, t, d, v, p) => { const b = filt(k, "bandpass", 420 * p, 1.4, bed(k, t, d, [v[0] * 0.9, v[1] * 0.9])); wobble(k, b.frequency, 9, 90, t, d); hiss(k, t, d, b, 0.6); },
  paper: (k, t, d, v) => { hiss(k, t, d, filt(k, "bandpass", 3000, 0.6, bed(k, t, d, [v[0] * 0.13, v[1] * 0.13]))); many(k, t, d, [v[0] * 0.6, v[1] * 0.6], 16, (q, x, R) => puff(q, "bandpass", 2200 + 3000 * R(), 2000, 1.4, x, 0.002, 0.25 + 0.4 * R(), 0.03)); },
  pencil: (k, t, d, v) => { const g = bed(k, t, d, [v[0] * 0.3, v[1] * 0.3]), a = k.c.createGain(); a.gain.value = 0.55; a.connect(g); wobble(k, a.gain, 6.5, 0.45, t, d); hiss(k, t, d, filt(k, "bandpass", 3900, 1.3, a)); },
  heart: (k, t, d, v) => { const q = Object.assign({}, k, { out: bed(k, t, d, v) }); for (let x = 0.2; x < d - 0.4; x += 0.86) { note(q, "sine", 125, 70, t + x, 0.008, 1, 0.16); note(q, "sine", 150, 85, t + x + 0.27, 0.008, 0.7, 0.13); } },
  clock: (k, t, d, v) => { const q = Object.assign({}, k, { out: bed(k, t, d, v) }); for (let x = 0.1, i = 0; x < d - 0.1; x += 0.5, i++) ONCE.tick(q, t + x, i % 2 ? 0.8 : 1); },
  rumble: (k, t, d, v) => { const g = bed(k, t, d, [v[0] * 0.9, v[1] * 0.9]); hiss(k, t, d, filt(k, "lowpass", 210, 0.7, g), 0.5); const h = k.c.createGain(); h.gain.value = 0.25; h.connect(g); const o = osc(k, "triangle", 62, 62, t, d, h); wobble(k, o.frequency, 3.1, 9, t, d); },
  chuff: (k, t, d, v, p) => { const q = Object.assign({}, k, { out: bed(k, t, d, v) }), e = 0.42 / p; for (let x = 0.05, i = 0; x < d - 0.3; x += e, i++) puff(q, "bandpass", 1100, 420, 0.7, t + x, 0.03, i % 4 ? 0.45 : 0.75, e * 0.55); },
  breath: (k, t, d, v, p) => { const g = k.c.createGain(), b = filt(k, "bandpass", 900 * p, 0.9, g); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.42 * v[0], t + d * 0.45); g.gain.linearRampToValueAtTime(0, t + d); g.connect(k.out); hiss(k, t, d, b); },
  buzz: (k, t, d, v, p) => { const b = filt(k, "bandpass", 700 * p, 0.8, bed(k, t, d, [v[0] * 0.3, v[1] * 0.3])), o = osc(k, "sawtooth", 210 * p, 210 * p, t, d, b); wobble(k, o.frequency, 5.3, 14 * p, t, d); },
  grains: (k, t, d, v) => { hiss(k, t, d, filt(k, "highpass", 3200, 0.6, bed(k, t, d, [v[0] * 0.12, v[1] * 0.12]))); many(k, t, d, [v[0] * 0.5, v[1] * 0.5], 30, (q, x, R) => puff(q, "bandpass", 3000 + 3500 * R(), 2600, 2.5, x, 0.001, 0.25 + 0.4 * R(), 0.018)); },
  saw: (k, t, d, v) => { const g = bed(k, t, d, [v[0] * 0.4, v[1] * 0.4]), a = k.c.createGain(); a.gain.value = 0.5; a.connect(g); wobble(k, a.gain, 2.6, 0.5, t, d); hiss(k, t, d, filt(k, "bandpass", 1900, 1.6, a)); },
  brush: (k, t, d, v) => { const g = bed(k, t, d, [v[0] * 0.3, v[1] * 0.3]), a = k.c.createGain(); a.gain.value = 0.5; a.connect(g); wobble(k, a.gain, 1.6, 0.45, t, d); hiss(k, t, d, filt(k, "bandpass", 1500, 0.8, a)); },
  stir: (k, t, d, v) => many(k, t, d, [v[0] * 0.55, v[1] * 0.55], 3.2, (q, x, R) => { note(q, "sine", 2300 + 500 * R(), 2300, x, 0.001, 0.22, 0.12); puff(q, "bandpass", 800, 1200, 0.8, x + 0.05, 0.08, 0.22, 0.12); }),
  gulls: (k, t, d, v) => many(k, t, d, [v[0] * 0.5, v[1] * 0.5], 0.55, (q, x, R) => { for (let i = 0; i < 3; i++) note(q, "triangle", 1150 + 120 * R(), 820, x + i * 0.26, 0.03, 0.22, 0.17); }),
  clapping: (k, t, d, v) => many(k, t, d, [v[0] * 0.7, v[1] * 0.7], 34, (q, x, R) => puff(q, "bandpass", 1000 + 1300 * R(), 1000, 1.1, x, 0.001, 0.3 + 0.4 * R(), 0.035))
};

// ---- music: slow chords and a few soft notes; every film has its own tune
const TUNES = [[0, 7, 9, 5], [0, 9, 5, 7], [9, 5, 0, 7], [0, 5, 9, 7], [5, 0, 7, 9]], MINOR = [2, 4, 9], BEAT = 0.8, BAR = BEAT * 4;
const VOICE = {
  pad: (k, t, e) => { const g = k.c.createGain(), b = filt(k, "lowpass", 1250, 0.4, g), d = e.d; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.05 * e.v, t + d * 0.3); g.gain.setValueAtTime(0.05 * e.v, t + d * 0.65); g.gain.linearRampToValueAtTime(0, t + d); g.connect(k.out); e.f.forEach((n, i) => { osc(k, "triangle", midi(n) * 1.002, midi(n) * 1.002, t, d, b); osc(k, i ? "sine" : "triangle", midi(n) * 0.998, midi(n) * 0.998, t, d, b); }); },
  wood: (k, t, e) => { const f = midi(e.f); note(k, "sine", f, f, t, 0.004, 0.2 * e.v, 0.55); note(k, "sine", f * 3.93, f * 3.93, t, 0.001, 0.045 * e.v, 0.09); },
  box: (k, t, e) => { const f = midi(e.f); note(k, "sine", f, f, t, 0.002, 0.16 * e.v, 1.1); note(k, "sine", f * 2.99, f * 2.99, t, 0.001, 0.04 * e.v, 0.45); },
  keys: (k, t, e) => { const f = midi(e.f); note(k, "triangle", f, f, t, 0.006, 0.17 * e.v, 0.95); note(k, "sine", f * 2, f * 2, t, 0.003, 0.05 * e.v, 0.4); }
};
function music(film, starts, total, hush) {
  const R = rng(seedOf(film.id)), key = 48 + [0, 2, 5, 7, 9][Math.floor(R() * 5)] % 12, tune = TUNES[Math.floor(R() * TUNES.length)], lead = { e: "keys", s: "wood" }[String(film.book)[0]] || "box", out = [];
  const last = film.scenes.length - 1, q = film.scenes[last].quiz, think = q ? [starts[last] + q[0], starts[last] + q[1]] : [total, total], quiet = (t) => hush.some(([a, b]) => t >= a && t < b);
  const shape = [0, 1, 2, 3, 4, 5, 6, 7].map(() => R());
  for (let b = 0, t = 0; t < total - 1.5; b++, t += BAR) {
    const r = tune[b % 4], c = [0, MINOR.includes(r) ? 3 : 4, 7], base = key + (r > 6 ? r - 12 : r), d = Math.min(BAR + 0.9, total - t);
    if (!quiet(t) && !quiet(t + BAR * 0.6)) out.push({ t, n: "pad", music: true, v: 1, d, f: [base, base + 7, base + 12 + c[1], base + 19] });
    for (let i = 0; i < 8; i++) {
      const x = t + i * BEAT / 2, soft = x >= think[0] - 0.2 && x < think[1]; if (soft || quiet(x) || x > total - 1.6 || (i && shape[i] < 0.42) || R() < 0.18) continue;
      const s = Math.floor(R() * 5), n = [c[0], c[1], c[2], 12, 12 + c[1]][s]; out.push({ t: x, n: lead, music: true, v: i % 4 ? 0.7 : 1, d: 1.2, f: base + 24 + n - (base + 24 + n > 86 ? 12 : 0) });
    }
  }
  return out;
}

/** every sound of a film in order: { t, n, v: [from, to], d, p } for effects, music notes have music: true */
export function plan(film, own = CUES[film.id] || {}) {
  let acc = 0; const starts = film.scenes.map((s) => { const a = acc; acc += s.dur; return a; }), total = acc, out = [], hush = [];
  film.scenes.forEach((s, i) => {
    const at = starts[i], mine = [];
    ((own.s || {})[i] || []).forEach(([t, n, o = {}]) => {
      if (n === "hush") { hush.push([at + t, at + t + o.d]); return; }
      const d = o.d || 0, v = [].concat(o.v === undefined ? 1 : o.v).map((x) => (LONG[n] && d > 5 ? Math.min(x, 0.6) : x));   // a long sound must not tire the listener for (let j = 0; j < (o.x || 1); j++) { const u = t + j * (o.e || 0); if (u < s.dur) mine.push({ t: at + u, n, v: [v[0], v[v.length - 1]], d: Math.min(d, s.dur - u), p: o.p || 1 }); }
    });
    const add = (t, n, v, p = 1) => { if (!mine.some((m) => !LONG[m.n] && Math.abs(m.t - t) < 0.3)) out.push({ t, n, v: [v, v], d: 0, p }); };
    if (i) add(at - 0.12, "whoosh", 0.16);
    s.caps.forEach((c) => { if (!s.quiz || c[0] < s.quiz[1]) add(at + c[0] + 0.1, "pop", 0.22); });
    if (s.quiz) { for (let x = s.quiz[0]; x < s.quiz[1] - 0.2; x++) out.push({ t: at + x, n: "tick", v: [0.4, 0.4], d: 0, p: (x - s.quiz[0]) % 2 ? 0.85 : 1 }); out.push({ t: at + s.quiz[1] + 0.15, n: "reveal", v: [0.55, 0.55], d: 0, p: 1 }); }
    out.push(...mine);
  });
  if (own.music !== 0) out.push(...music(film, starts, total, hush));
  return { total, events: out.sort((a, b) => a.t - b.t) };
}

// ---- the narrator: one recorded track per film (voice/<id>.m4a), as long as the film, so second 12 of the track is second 12 of the film
/** address of the narrator's track, or null. voices.js holds a short hash of each file, so a new recording is never mixed up with an old one */
export const voiceUrl = (id) => (VOICES[id] ? new URL("../../voice/" + id + ".m4a?v=" + VOICES[id], import.meta.url).href : null);
export async function loadVoice(c, id) {
  const u = voiceUrl(id); if (!u) return null;
  const r = await fetch(u); if (!r.ok) throw new Error("voice " + r.status); return c.decodeAudioData(await r.arrayBuffer());
}
const VOICE_LEVEL = 1.0, UNDER = { fx: 0.42, music: 0.36 };   // effects and music step back when somebody is speaking

/** tenths of a second in which nobody speaks (from 0.1 s before to 0.3 s after): there an effect may be as loud as in a film without a voice */
const pauses = new WeakMap();
function pause(buffer, t) {
  if (!pauses.has(buffer)) {
    const a = buffer.getChannelData(0), w = Math.round(buffer.sampleRate / 10), n = Math.floor(a.length / w), on = new Uint8Array(n);
    for (let i = 0; i < n; i++) { let q = 0; for (let j = i * w; j < (i + 1) * w; j += 8) q += a[j] * a[j]; on[i] = q / (w / 8) > 1e-4 ? 1 : 0; }
    pauses.set(buffer, on);
  }
  const on = pauses.get(buffer), k = Math.floor(t * 10); for (let i = k - 1; i <= k + 3; i++) if (on[i]) return false; return true;
}

// ---- playing
function desk(c) {   // where all sounds meet: effects dry, music with a little room, then a limiter so that nothing is ever too loud
  const end = c.createDynamicsCompressor(); end.threshold.value = -10; end.knee.value = 8; end.ratio.value = 12; end.attack.value = 0.003; end.release.value = 0.2; end.connect(c.destination);
  const R = rng(99), n = Math.round(c.sampleRate * 2), noise = c.createBuffer(1, n, c.sampleRate), a = noise.getChannelData(0); for (let i = 0; i < n; i++) a[i] = R() * 2 - 1;
  const m = Math.round(c.sampleRate * 1.1), ir = c.createBuffer(2, m, c.sampleRate); for (let h = 0; h < 2; h++) { const z = ir.getChannelData(h); for (let i = 0; i < m; i++) z[i] = (R() * 2 - 1) * Math.pow(1 - i / m, 3); }
  const room = c.createConvolver(); room.buffer = ir; const wet = c.createGain(); wet.gain.value = 0.35; room.connect(wet); wet.connect(end);
  return { c, end, room, noise };
}
const FX = 1.1, MUSIC = 0.3;
function bus(D, spoken) {   // one per start of the film: stopping it silences everything that is still ringing
  const c = D.c, all = c.createGain(), fx = c.createGain(), mu = c.createGain(), live = new Set(); fx.gain.value = FX * (spoken ? UNDER.fx : 1); mu.gain.value = MUSIC * (spoken ? UNDER.music : 1); fx.connect(all); mu.connect(all); mu.connect(D.room); all.connect(D.end);
  const keep = (s) => { live.add(s); s.onended = () => live.delete(s); };
  return {
    put(e, at, late = 0) {
      if (e.music) { VOICE[e.n]({ c, out: mu, noise: D.noise, keep }, at, e); return; }
      if (LONG[e.n]) { const d = e.d - late; if (d < 0.2) return; const v0 = e.v[0] + (e.v[1] - e.v[0]) * late / e.d; LONG[e.n]({ c, out: fx, noise: D.noise, keep }, at, d, [v0, e.v[1]], e.p); return; }
      const g = c.createGain(); g.gain.value = e.v[0] * (spoken && spoken.getChannelData && pause(spoken, e.t) ? 1 / UNDER.fx : 1); g.connect(fx); ONCE[e.n]({ c, out: g, noise: D.noise, keep }, at, e.p);
    },
    say(buffer, at, from) { if (from >= buffer.duration - 0.05) return null; const s = c.createBufferSource(), g = c.createGain(); s.buffer = buffer; g.gain.value = VOICE_LEVEL; s.connect(g); g.connect(all); s.start(at, from); keep(s); return s; },
    end(fade) { const t = c.currentTime; [all.gain, mu.gain].forEach((g) => { g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + fade); }); live.forEach((s) => { try { s.stop(t + fade + 0.02); } catch (e) { /* not started yet */ } }); setTimeout(() => { all.disconnect(); mu.disconnect(); }, fade * 1000 + 150); }
  };
}

const desks = new WeakMap(), AHEAD = 0.18;
/** the sound of one film on an audio context: start(t), pump(t) at every picture, stop() */
export function filmSound(c, film) {
  if (!desks.has(c)) desks.set(c, desk(c)); const D = desks.get(c), P = plan(film); let B = null, i = 0, off = 0, muted = false, talk = null, src = null;
  loadVoice(c, film.id).then((b) => { talk = b; }).catch((e) => console.warn("The narrator is not available:", e.message));   // the film plays on without the voice
  const start = (t) => {
    stop(0.05); if (muted) return; if (c.state !== "running") { c.resume(); return; }
    B = bus(D, talk || voiceUrl(film.id)); off = c.currentTime + 0.03 - t; i = 0; src = null;
    for (; i < P.events.length && P.events[i].t < t; i++) { const e = P.events[i]; const left = e.t + e.d - t; if (e.n === "pad" ? left > 0.8 : LONG[e.n] && left > 0.3) { if (e.music) B.put(Object.assign({}, e, { d: left }), off + t); else B.put(e, off + t, t - e.t); } }
  };
  const stop = (fade = 0.08) => { if (B) { B.end(fade); B = null; } };
  return {
    start, stop,
    pump(t) {
      if (muted || c.state !== "running") { if (c.state !== "running") stop(); return; }
      if (!B) { start(t); if (!B) return; }
      const now = c.currentTime; if (Math.abs(now - t - off) > 0.12) { off = now + 0.03 - t; if (src) { try { src.stop(); } catch (e) { /* over */ } src = null; } }   // the picture was late: follow it
      if (talk && !src) src = B.say(talk, Math.max(now, off + t), t) || {};
      for (; i < P.events.length && P.events[i].t < t + AHEAD; i++) B.put(P.events[i], Math.max(now, P.events[i].t + off));
    },
    mute(x, t, on) { muted = x; if (x) stop(); else if (on) start(t); }
  };
}

/** the whole sound track as an audio buffer (MP4, tests). only: function (event) → part of the sounds, without the voice; under: as quiet as they are below the voice */
export async function track(film, rate = 44100, only, under) {
  const P = plan(film), c = new OfflineAudioContext(2, Math.ceil(P.total * rate), rate), say = only ? null : await loadVoice(c, film.id).catch(() => null), B = bus(desk(c), say || under); if (say) B.say(say, 0, 0); P.events.filter((e) => !only || only(e)).forEach((e) => B.put(e, Math.max(0, e.t))); return c.startRendering();
}
