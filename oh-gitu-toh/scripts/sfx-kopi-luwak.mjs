// Synthesizes the ambient / contextual sound effects in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-kopi-luwak.mjs
import {mkdirSync, writeFileSync} from 'node:fs';
import path from 'node:path';

const SR = 44100;
const OUT = path.join(import.meta.dirname, '..', 'public', 'sfx');
mkdirSync(OUT, {recursive: true});

// ---------- building blocks ----------

const mulberry32 = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const samples = (seconds) => Math.round(seconds * SR);
const gen = (seconds, fn) => Float32Array.from({length: samples(seconds)}, (_, i) => fn(i / SR, i));

const white = (seconds, seed) => {
  const r = mulberry32(seed);
  return gen(seconds, () => r() * 2 - 1);
};

// Paul Kellet's pink noise filter.
const pink = (seconds, seed) => {
  const w = white(seconds, seed);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  return w.map((x) => {
    b0 = 0.99886 * b0 + x * 0.0555179;
    b1 = 0.99332 * b1 + x * 0.0750759;
    b2 = 0.969 * b2 + x * 0.153852;
    b3 = 0.8665 * b3 + x * 0.3104856;
    b4 = 0.55 * b4 + x * 0.5329522;
    b5 = -0.7616 * b5 - x * 0.016898;
    const y = b0 + b1 + b2 + b3 + b4 + b5 + b6 + x * 0.5362;
    b6 = x * 0.115926;
    return y * 0.11;
  });
};

const brown = (seconds, seed) => {
  const w = white(seconds, seed);
  let last = 0;
  return w.map((x) => {
    last = (last + 0.02 * x) / 1.02;
    return last * 3.5;
  });
};

// RBJ cookbook biquad.
const biquad = (x, type, freq, q = 0.707) => {
  const w0 = (2 * Math.PI * freq) / SR;
  const cos = Math.cos(w0);
  const alpha = Math.sin(w0) / (2 * q);
  let b0, b1, b2;
  if (type === 'lowpass') [b0, b1, b2] = [(1 - cos) / 2, 1 - cos, (1 - cos) / 2];
  else if (type === 'highpass') [b0, b1, b2] = [(1 + cos) / 2, -(1 + cos), (1 + cos) / 2];
  else throw new Error(type);
  const a0 = 1 + alpha, a1 = -2 * cos, a2 = 1 - alpha;
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return x.map((x0) => {
    const y0 = (b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
    [x2, x1, y2, y1] = [x1, x0, y1, y0];
    return y0;
  });
};
const lowpass = (x, f) => biquad(biquad(x, 'lowpass', f), 'lowpass', f); // 24 dB/oct
const highpass = (x, f) => biquad(biquad(x, 'highpass', f), 'highpass', f);

const shape = (x, fn) => x.map((v, i) => v * fn(i / SR));
const mix = (...tracks) => {
  const out = new Float32Array(Math.max(...tracks.map((t) => t.length)));
  for (const t of tracks) t.forEach((v, i) => (out[i] += v));
  return out;
};

const fade = (x, inSec, outSec) => {
  const total = x.length / SR;
  return shape(x, (t) => Math.min(1, t / inSec, (total - t) / outSec));
};

const echo = (x, taps) => {
  const out = Float32Array.from(x);
  for (const [delaySec, gain] of taps) {
    const d = samples(delaySec);
    for (let i = d; i < out.length; i++) out[i] += x[i - d] * gain;
  }
  return out;
};

const normalize = (x, peakDb) => {
  const peak = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1;
  const g = 10 ** (peakDb / 20) / peak;
  return x.map((v) => v * g);
};

const writeWav = (name, left, right = left) => {
  const n = left.length;
  const buf = Buffer.alloc(44 + n * 4);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + n * 4, 4);
  buf.write('WAVEfmt ', 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(2, 22); // stereo
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(n * 4, 40);
  const clip = (v) => Math.round(Math.max(-1, Math.min(1, v)) * 32767);
  for (let i = 0; i < n; i++) {
    buf.writeInt16LE(clip(left[i]), 44 + i * 4);
    buf.writeInt16LE(clip(right[i]), 46 + i * 4);
  }
  writeFileSync(path.join(OUT, name), buf);
  console.log(`  ${name}  ${(n / SR).toFixed(2)}s`);
};

// ---------- sounds ----------

// Ombak laut (11s): low rolling surf + foam hiss that swells every ~3.4s.
const ombak = (seed) => {
  const surf = shape(lowpass(brown(11, seed), 450), (t) => 0.25 + 0.75 * Math.sin((Math.PI * t) / 3.4) ** 4);
  const foam = shape(
    lowpass(highpass(pink(11, seed + 100), 1500), 6000),
    (t) => 0.35 * (0.05 + 0.95 * Math.sin((Math.PI * (t - 0.5)) / 3.4) ** 8),
  );
  return fade(mix(surf, foam), 1.2, 1.7);
};
writeWav('ombak.wav', normalize(ombak(7), -3), normalize(ombak(8), -3));

// Klakson kapal (3.6s): two low sawtooth tones (F2 + A2), slow attack, harbour echo.
{
  const saw = (f, t) => {
    let s = 0;
    for (let k = 1; k <= 24; k++) s += Math.sin(2 * Math.PI * k * f * t) / k;
    return s;
  };
  const tone = gen(3.6, (t) => {
    const vib = 1 + 0.003 * Math.sin(2 * Math.PI * 5 * t);
    const env = Math.max(0, Math.min(1, t / 0.15, (2.4 - t) / 0.5));
    return (saw(87 * vib, t) + saw(110 * vib, t)) * env;
  });
  const horn = normalize(echo(lowpass(tone, 1200), [[0.14, 0.35], [0.29, 0.18], [0.45, 0.08]]), -3);
  writeWav('klakson-kapal.wav', horn);
}

// Jangkrik malam (10s): three crickets at different pitches and rhythms, panned apart.
{
  const cricket = (freq, pulse, rate, phase, threshold) => (t) =>
    Math.sin(2 * Math.PI * freq * t) *
    (0.5 + 0.5 * Math.sin(2 * Math.PI * pulse * t)) ** 6 *
    (Math.sin(2 * Math.PI * rate * t + phase) > threshold ? 1 : 0);
  const c1 = gen(10, cricket(4700, 28, 0.9, 0, 0.2));
  const c2 = gen(10, cricket(4100, 33, 0.7, 1.7, 0.4));
  const c3 = gen(10, (t) => 0.5 * cricket(5200, 24, 1.3, 0.5, 0.5)(t));
  const taps = [[0.06, 0.3], [0.11, 0.2]];
  const l = fade(echo(mix(c1, c2.map((v) => v * 0.4), c3.map((v) => v * 0.7)), taps), 1, 1.5);
  const r = fade(echo(mix(c1.map((v) => v * 0.4), c2, c3.map((v) => v * 0.7)), taps), 1, 1.5);
  writeWav('jangkrik.wav', normalize(l, -6), normalize(r, -6));
}

// Uap kopi (11s): soft breathy hiss that rises and falls.
{
  const uap = (seed) =>
    fade(shape(lowpass(highpass(pink(11, seed), 2500), 7000), (t) => 0.55 + 0.45 * Math.sin((2 * Math.PI * t) / 2.6)), 1.5, 1.5);
  writeWav('uap.wav', normalize(uap(11), -9), normalize(uap(12), -9));
}

// Sangrai (2.8s): crackling beans (random decaying clicks) over a frying hiss.
{
  const sangrai = (seed) => {
    const r = mulberry32(seed);
    const crackle = new Float32Array(samples(2.8));
    for (let i = 0; i < crackle.length; i++) {
      if (r() < 0.0025) {
        const amp = (0.3 + 0.7 * r()) * (r() < 0.5 ? -1 : 1);
        const decay = samples(0.001 + 0.003 * r());
        for (let j = 0; j < decay * 5 && i + j < crackle.length; j++) crackle[i + j] += amp * Math.exp(-j / decay) * (r() * 2 - 1);
      }
    }
    const hiss = lowpass(highpass(white(2.8, seed + 1), 3000), 9000).map((v) => v * 0.12);
    return fade(mix(highpass(crackle, 900), hiss), 0.2, 0.8);
  };
  writeWav('sangrai.wav', normalize(sangrai(5), -3), normalize(sangrai(6), -3));
}
