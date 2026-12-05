// Synthesizes the sound effects for the banana video in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-pisang.mjs
import {echo, fade, gen, highpass, lowpass, mix, mulberry32, normalize, pink, shape, SR, white, writeWav} from './lib/dsp.mjs';

// A tone whose frequency follows `f(t)`, with a few harmonics.
const glide = (seconds, f, harmonics = [1, 0.3, 0.12]) => {
  let phase = 0;
  return gen(seconds, (t) => {
    phase += (2 * Math.PI * f(t)) / SR;
    return harmonics.reduce((s, a, k) => s + a * Math.sin(phase * (k + 1)), 0);
  });
};

// Tumbuh (1.4s): a soft rising "wooop" with a little vibrato, for fruit curling and growing.
{
  const x = shape(
    glide(1.4, (t) => 190 * 2 ** (1.4 * Math.min(1, t / 1.1)) * (1 + 0.012 * Math.sin(2 * Math.PI * 6 * t))),
    (t) => Math.min(1, t / 0.18) * Math.exp(-Math.max(0, t - 0.7) * 3.2),
  );
  writeWav('tumbuh.wav', normalize(fade(x, 0.02, 0.25), -6));
}

// Blub (0.3s): a small bubble pop, for the auxin dots.
{
  let phase = 0;
  const x = gen(0.3, (t) => {
    phase += (2 * Math.PI * (380 + 900 * Math.min(1, t / 0.07))) / SR;
    return Math.sin(phase) * Math.min(1, t / 0.004) * Math.exp(-t * 26);
  });
  writeWav('blub.wav', normalize(x, -6));
}

// Gemerisik (1.3s): a rustle of big leaves.
{
  const rnd = mulberry32(51);
  const grains = gen(1.3, () => (rnd() < 0.012 ? 1 : 0));
  let env = 0;
  const crackle = grains.map((g) => (env = Math.max(g, env * 0.995)));
  const make = (seed) =>
    fade(
      shape(
        lowpass(highpass(white(1.3, seed), 900), 5200).map((v, i) => v * (0.35 + 0.65 * crackle[i])),
        (t) => Math.sin(Math.PI * Math.min(1, t / 1.3)) ** 0.7,
      ),
      0.05,
      0.3,
    );
  writeWav('gemerisik.wav', normalize(make(52), -8), normalize(make(53), -8));
}

// Hutan (14s): a humid forest bed (soft leaf noise) with distant bird calls, panned around.
{
  const n = Math.round(14 * SR);
  const bed = (seed) => shape(lowpass(highpass(pink(14, seed), 250), 1800), (t) => 0.5 + 0.2 * Math.sin(2 * Math.PI * 0.17 * t + seed));
  const L = bed(61);
  const R = bed(62);
  const rnd = mulberry32(63);
  const calls = [];
  for (let at = 0.6; at < 13; at += 1.1 + rnd() * 1.6) calls.push(at);
  const birdL = new Float32Array(n);
  const birdR = new Float32Array(n);
  for (const at of calls) {
    const base = 2300 + rnd() * 1800;
    const notes = 2 + Math.floor(rnd() * 3);
    const up = rnd() < 0.5;
    const p = rnd();
    const gain = 0.25 + rnd() * 0.2;
    for (let k = 0; k < notes; k++) {
      const start = Math.round((at + k * 0.13) * SR);
      const len = Math.round(0.08 * SR);
      let phase = 0;
      for (let i = 0; i < len && start + i < n; i++) {
        const u = i / len;
        const f = base * (up ? 1 + 0.35 * u : 1.35 - 0.35 * u);
        phase += (2 * Math.PI * f) / SR;
        const v = Math.sin(phase) * Math.sin(Math.PI * u) * gain;
        birdL[start + i] += v * Math.cos((p * Math.PI) / 2);
        birdR[start + i] += v * Math.sin((p * Math.PI) / 2);
      }
    }
  }
  const wet = (x) => echo(x, [[0.11, 0.25], [0.23, 0.12]]);
  writeWav('hutan.wav', normalize(fade(mix(L, wet(birdL)), 1, 1.5), -9), normalize(fade(mix(R, wet(birdR)), 1, 1.5), -9));
}
