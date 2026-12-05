// Shared DSP building blocks for the pure-Node SFX generators (no dependencies).
import {mkdirSync, writeFileSync} from 'node:fs';
import path from 'node:path';

export const SR = 44100;
export const OUT = path.join(import.meta.dirname, '..', '..', 'public', 'sfx');
mkdirSync(OUT, {recursive: true});
// ---------- building blocks ----------

export const mulberry32 = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const samples = (seconds) => Math.round(seconds * SR);
export const gen = (seconds, fn) => Float32Array.from({length: samples(seconds)}, (_, i) => fn(i / SR, i));

export const white = (seconds, seed) => {
  const r = mulberry32(seed);
  return gen(seconds, () => r() * 2 - 1);
};

// Paul Kellet's pink noise filter.
export const pink = (seconds, seed) => {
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

export const brown = (seconds, seed) => {
  const w = white(seconds, seed);
  let last = 0;
  return w.map((x) => {
    last = (last + 0.02 * x) / 1.02;
    return last * 3.5;
  });
};

// RBJ cookbook biquad.
export const biquad = (x, type, freq, q = 0.707) => {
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
export const lowpass = (x, f) => biquad(biquad(x, 'lowpass', f), 'lowpass', f); // 24 dB/oct
export const highpass = (x, f) => biquad(biquad(x, 'highpass', f), 'highpass', f);

export const shape = (x, fn) => x.map((v, i) => v * fn(i / SR));
export const mix = (...tracks) => {
  const out = new Float32Array(Math.max(...tracks.map((t) => t.length)));
  for (const t of tracks) t.forEach((v, i) => (out[i] += v));
  return out;
};

export const fade = (x, inSec, outSec) => {
  const total = x.length / SR;
  return shape(x, (t) => Math.min(1, t / inSec, (total - t) / outSec));
};

export const echo = (x, taps) => {
  const out = Float32Array.from(x);
  for (const [delaySec, gain] of taps) {
    const d = samples(delaySec);
    for (let i = d; i < out.length; i++) out[i] += x[i - d] * gain;
  }
  return out;
};

export const normalize = (x, peakDb) => {
  const peak = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1;
  const g = 10 ** (peakDb / 20) / peak;
  return x.map((v) => v * g);
};

export const writeWav = (name, left, right = left) => {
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
