// Synthesizes the AC-themed sound effects in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-cara-kerja-ac.mjs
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

// Bip remote AC (0.35s): one short, clean beep.
{
  const bip = gen(0.35, (t) => {
    const env = Math.min(1, t / 0.005) * Math.exp(-Math.max(0, t - 0.12) / 0.03) * (t < 0.3 ? 1 : 0);
    return (Math.sin(2 * Math.PI * 2700 * t) + 0.2 * Math.sin(2 * Math.PI * 5400 * t)) * env;
  });
  writeWav('ac-bip.wav', normalize(bip, -6));
}

// Hembusan kipas indoor (9s): soft steady airflow.
{
  const angin = (seed) =>
    fade(shape(highpass(lowpass(pink(9, seed), 1400), 150), (t) => 0.85 + 0.15 * Math.sin(2 * Math.PI * 0.35 * t)), 1.2, 1.2);
  writeWav('kipas-indoor.wav', normalize(angin(21), -6), normalize(angin(22), -6));
}

// Kompresor (8s): relay clunk, then a low motor hum with slight vibration.
{
  const hum = gen(8, (t) => {
    let s = 0;
    for (let k = 1; k <= 10; k++) s += Math.sin(2 * Math.PI * 50 * k * t + k) / k ** 1.2;
    const start = Math.min(1, Math.max(0, (t - 0.15) / 0.5));
    return s * start * (0.9 + 0.1 * Math.sin(2 * Math.PI * 6 * t));
  });
  const clunk = gen(8, (t) => Math.sin(2 * Math.PI * (90 - 40 * Math.min(1, t / 0.2)) * t) * Math.exp(-t / 0.06));
  const click = shape(lowpass(white(8, 31), 2500), (t) => Math.exp(-t / 0.015));
  const mixL = fade(mix(lowpass(hum, 450).map((v) => v * 0.5), clunk, click.map((v) => v * 0.6)), 0.001, 1.0);
  writeWav('kompresor.wav', normalize(mixL, -4));
}

// Kipas outdoor (8s): whirring fan with blade-pass pulsing.
{
  const kipas = (seed) =>
    fade(
      mix(
        shape(highpass(lowpass(pink(8, seed), 900), 80), (t) => 0.75 + 0.25 * Math.sin(2 * Math.PI * 17 * t)),
        gen(8, (t) => 0.08 * Math.sin(2 * Math.PI * 100 * t)),
      ),
      0.8,
      1.0,
    );
  writeWav('kipas-outdoor.wav', normalize(kipas(41), -5), normalize(kipas(42), -5));
}

// Aliran freon (7s): gentle bubbling/gurgling in a pipe.
{
  const aliran = (seed) => {
    const r = mulberry32(seed);
    const out = new Float32Array(samples(7));
    for (let i = 0; i < out.length; i++) {
      if (r() < 9 / SR) {
        const f0 = 350 + 600 * r();
        const len = samples(0.03 + 0.05 * r());
        const amp = 0.4 + 0.6 * r();
        for (let j = 0; j < len && i + j < out.length; j++) {
          const t = j / SR;
          out[i + j] += amp * Math.sin(2 * Math.PI * f0 * (1 + 6 * t) * t) * Math.sin((Math.PI * j) / len);
        }
      }
    }
    const bed = highpass(lowpass(pink(7, seed + 5), 700), 120).map((v) => v * 0.15);
    return fade(mix(lowpass(out, 2500), bed), 0.8, 1.2);
  };
  writeWav('aliran-freon.wav', normalize(aliran(51), -6), normalize(aliran(52), -6));
}

// Desis bocor (3s): sharp gas leak hiss.
{
  const desis = (seed) => fade(lowpass(highpass(white(3, seed), 4000), 10000), 0.08, 0.9);
  writeWav('desis-bocor.wav', normalize(desis(61), -6), normalize(desis(62), -6));
}

// Stempel (0.6s): heavy rubber-stamp thump.
{
  const thump = gen(0.6, (t) => Math.sin(2 * Math.PI * (110 - 60 * Math.min(1, t / 0.15)) * t) * Math.exp(-t / 0.09));
  const slap = shape(lowpass(white(0.6, 71), 2200), (t) => Math.exp(-t / 0.02));
  writeWav('stempel.wav', normalize(mix(thump, slap.map((v) => v * 0.7)), -3));
}
